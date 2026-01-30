from typing import List, Dict, Optional
import statistics

from fastapi import FastAPI
from pydantic import BaseModel, Field

app = FastAPI(title="Behavior-Based Risk Engine", version="1.1")
from fastapi.middleware.cors import CORSMiddleware

# ======================================================
# CORS
# ======================================================
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ======================================================
# Models
# ======================================================
class EventData(BaseModel):
    user_id: str = "demo"
    window_sec: int = 10

    tap_timestamps: List[float] = Field(default_factory=list)
    backspace_count: int = 0
    misclick_count: int = 0

    amount: int = 0
    is_new_payee: bool = False


class BaselineData(BaseModel):
    mu_speed: float
    sigma_speed: float
    mu_backspace: float
    sigma_backspace: float
    mu_misclick: float
    sigma_misclick: float
    mu_amount: float = 0.0


class BaselineUpdateRequest(BaseModel):
    user_id: str
    speeds: List[float]
    backspaces: Optional[List[int]] = None
    misclicks: Optional[List[int]] = None
    amounts: Optional[List[int]] = None


# ======================================================
# Storage (MVP - In-Memory)
# ======================================================
BASELINES: Dict[str, BaselineData] = {}
LPF_STATE: Dict[str, Dict[str, float]] = {}

# ======================================================
# Tunables
# ======================================================
MIN_SIGMA = 0.3
LPF_ALPHA = 0.4  # EMA 계수 

# ======================================================
# Utility
# ======================================================
def taps_per_sec(taps: List[float], window: int) -> float:
    return len(taps) / window if window > 0 else 0.0


def z_score(x: float, mu: float, sigma: float) -> float:
    return (x - mu) / max(sigma, MIN_SIGMA)


def lpf_ema(user_id: str, key: str, value: float) -> float:
    """EMA 기반 Low Pass Filter (지수이동평균)"""
    if user_id not in LPF_STATE:
        LPF_STATE[user_id] = {}

    prev = LPF_STATE[user_id].get(key, value)
    filtered = LPF_ALPHA * value + (1 - LPF_ALPHA) * prev
    LPF_STATE[user_id][key] = filtered
    return filtered



# ======================================================
# Core Logic
# ======================================================
def compute_risk(event: EventData, base: BaselineData):
    score = 0.0
    reasons = []

    # ------------------------
    # Raw feature 계산
    # ------------------------
    raw_speed = taps_per_sec(event.tap_timestamps, event.window_sec)
    raw_backspace = float(event.backspace_count)
    raw_misclick = float(event.misclick_count)

    # ------------------------
    # LPF 적용 (EMA)
    # ------------------------
    speed = lpf_ema(event.user_id, "speed", raw_speed)
    backspace = lpf_ema(event.user_id, "backspace", raw_backspace)
    misclick = lpf_ema(event.user_id, "misclick", raw_misclick)

    # ------------------------
    # Z-score 계산
    # ------------------------
    z_speed = z_score(speed, base.mu_speed, base.sigma_speed)
    z_back  = z_score(backspace, base.mu_backspace, base.sigma_backspace)
    z_mis   = z_score(misclick, base.mu_misclick, base.sigma_misclick)

    # ------------------------
    # Risk Scoring (MATLAB weights + 0.5 구간)
    # ------------------------
    W = {
        "speed": 16.6,
        "back": 12.2,
        "mis": 12.9,
        "new": 29.2,
        "amt": 29.2,
    }

    def add_weight(z, key, mid_reason, hi_reason):
        nonlocal score
        if z >= 2.4:
            score += W[key]
            reasons.append(hi_reason)
        elif z >= 1.7:
            score += W[key] * 0.5
            reasons.append(mid_reason)

    # 3개 행동 지표
    add_weight(z_speed, "speed", "입력 속도 불안정", "입력 속도 급변")
    add_weight(z_back,  "back",  "수정 패턴 이상",   "수정 패턴 초과")
    add_weight(z_mis,   "mis",   "오입력 빈도 높음", "오입력 빈도 매우 높음")

    # 문맥(이진) 지표
    if event.is_new_payee:
        score += W["new"]
        reasons.append("새 수취인")

    HIGH_AMOUNT = 300000

    # (추천) 개인화 유지: 절대 고액 + 평소 대비 고액 둘 다 반영
    high_by_baseline = (base.mu_amount > 0 and event.amount >= 3 * base.mu_amount and event.amount >= 100000)
    high_by_absolute = (event.amount >= HIGH_AMOUNT)

    if high_by_baseline or high_by_absolute:
        score += W["amt"]
        reasons.append("고액 송금 리스크")

    # 점수 상한
    score = min(score, 100.0)

    # ------------------------
    # Mode 결정
    # ------------------------
    if score >= 75:
        mode = "BLOCK"
    elif score >= 60:
        mode = "CONFIRM"
    elif score >= 30:
        mode = "WARN"
    else:
        mode = "NORMAL"

    # (옵션) NORMAL이면 이유 숨김
    if score < 10:
        reasons = []

    return int(round(score)), mode, reasons[:3]

# ======================================================
# API
# ======================================================
@app.post("/baseline/update")
def update_baseline(req: BaselineUpdateRequest):
    backspaces = req.backspaces or []
    misclicks = req.misclicks or []
    amounts = req.amounts or []

    baseline = BaselineData(
        mu_speed=statistics.mean(req.speeds),
        sigma_speed=max(statistics.pstdev(req.speeds), MIN_SIGMA),
        mu_backspace=statistics.mean(backspaces) if backspaces else 0.0,
        sigma_backspace=max(statistics.pstdev(backspaces), MIN_SIGMA) if backspaces else MIN_SIGMA,
        mu_misclick=statistics.mean(misclicks) if misclicks else 0.0,
        sigma_misclick=max(statistics.pstdev(misclicks), MIN_SIGMA) if misclicks else MIN_SIGMA,
        mu_amount=statistics.mean(amounts) if amounts else 0.0,
    )

    BASELINES[req.user_id] = baseline

    # (선택) baseline 업데이트 시 EMA 상태를 초기화하고 싶으면 주석 해제
    # LPF_STATE.pop(req.user_id, None)

    return {"status": "ok", "baseline": baseline}


@app.post("/risk/evaluate")
def evaluate_risk(event: EventData):
    if event.user_id not in BASELINES:
        BASELINES[event.user_id] = BaselineData(
            mu_speed=0.5,
            sigma_speed=0.5,
            mu_backspace=1.0,
            sigma_backspace=1.0,
            mu_misclick=0.5,
            sigma_misclick=0.5,
            mu_amount=100000,
        )

    base = BASELINES[event.user_id]
    score, mode, reasons = compute_risk(event, base)
    return {"risk_score": score, "mode": mode, "reasons": reasons}

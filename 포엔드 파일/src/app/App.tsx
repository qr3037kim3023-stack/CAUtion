import React, { useEffect, useMemo, useRef, useState } from "react";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import { Home, FileText, PiggyBank, User, Bell, MessageCircle } from "lucide-react";

const SECURITY_DOG_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 220">
  <defs>
    <linearGradient id="hatG" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stop-color="#2f6da8"/>
      <stop offset="1" stop-color="#1f4f86"/>
    </linearGradient>
    <linearGradient id="furG" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stop-color="#f7c36a"/>
      <stop offset="1" stop-color="#e9a34b"/>
    </linearGradient>
    <linearGradient id="shirtG" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stop-color="#2f6da8"/>
      <stop offset="1" stop-color="#1f4f86"/>
    </linearGradient>
    <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#000" flood-opacity="0.12"/>
    </filter>
  </defs>

  <path d="M292 168c18 2 26 12 22 22-4 12-20 14-32 8"
        fill="none" stroke="#e9a34b" stroke-width="10" stroke-linecap="round"/>

  <g filter="url(#softShadow)">
    <path d="M150 138c0-22 18-40 40-40h18c22 0 40 18 40 40v42c0 10-8 18-18 18H168c-10 0-18-8-18-18z"
          fill="url(#shirtG)"/>
    <path d="M182 110h74c8 10 12 20 12 32v56h-110v-56c0-12 4-22 12-32z"
          fill="#eaf2ff" opacity="0.95"/>
    <path d="M206 112l-12 16 18 24 18-24-12-16z" fill="#1f4f86"/>
    <path d="M212 150l-10 16 10 26 10-26z" fill="#2f6da8"/>
    <path d="M255 132c14 4 22 12 22 22-12 6-26 4-34-4 1-8 5-14 12-18z"
          fill="#1f4f86" opacity="0.9"/>
    <circle cx="264" cy="150" r="6" fill="#f7c36a"/>
  </g>

  <g filter="url(#softShadow)">
    <path d="M150 140c-18 8-32 18-42 30 10 8 22 8 32 0 10-8 18-16 24-22z"
          fill="url(#shirtG)"/>
    <path d="M96 164c-10 0-18 6-18 12 0 8 14 10 24 6l22-8c4-2 6-6 4-10-2-4-6-6-10-4l-14 6c-2-2-4-2-8-2z"
          fill="url(#furG)"/>
    <path d="M124 160l18-8c5-2 10 2 10 7 0 4-2 7-6 8l-18 6"
          fill="none" stroke="#d98c35" stroke-width="4" stroke-linecap="round"/>
  </g>

  <g filter="url(#softShadow)">
    <path d="M244 146c18 10 30 24 36 42-12 10-28 10-40 0-6-16-10-30-12-40z"
          fill="url(#shirtG)"/>
    <path d="M238 172c8 6 12 14 10 20-2 6-10 10-18 8-10-2-16-10-18-18 6-6 14-10 26-10z"
          fill="url(#furG)"/>
    <g transform="translate(238 144) rotate(8)">
      <rect x="-10" y="0" width="44" height="62" rx="8" fill="#ffffff"/>
      <rect x="-6" y="6" width="36" height="42" rx="6" fill="#f2f6ff"/>
      <circle cx="12" cy="54" r="4" fill="#d7def0"/>
      <path d="M17 18c-10 0-18 8-18 18s8 18 18 18c6 0 12-3 15-8h-9c-2 2-4 3-6 3-6 0-10-5-10-11s4-11 10-11c2 0 4 1 6 3h9c-3-5-9-8-15-8z"
            fill="#2bb673"/>
    </g>
  </g>

  <g filter="url(#softShadow)">
    <path d="M152 78c-18 6-30 22-28 40 2 16 12 26 26 28"
          fill="#e9a34b"/>
    <path d="M272 78c18 6 30 22 28 40-2 16-12 26-26 28"
          fill="#e9a34b"/>
    <circle cx="212" cy="92" r="62" fill="url(#furG)"/>
    <ellipse cx="186" cy="62" rx="12" ry="8" fill="#fff" opacity="0.35"/>
    <ellipse cx="242" cy="62" rx="12" ry="8" fill="#fff" opacity="0.28"/>
    <circle cx="176" cy="102" r="10" fill="#f29aa0" opacity="0.45"/>
    <circle cx="248" cy="102" r="10" fill="#f29aa0" opacity="0.45"/>
    <ellipse cx="212" cy="110" rx="34" ry="28" fill="#f7ddaa" opacity="0.95"/>
    <circle cx="186" cy="90" r="12" fill="#3b2a1e"/>
    <circle cx="238" cy="90" r="12" fill="#3b2a1e"/>
    <circle cx="182" cy="86" r="4" fill="#fff" opacity="0.9"/>
    <circle cx="234" cy="86" r="4" fill="#fff" opacity="0.9"/>
    <path d="M212 100c6 0 10 4 10 9 0 6-5 9-10 9s-10-3-10-9c0-5 4-9 10-9z"
          fill="#3b2a1e"/>
    <path d="M212 118c0 10-10 16-20 10" fill="none" stroke="#3b2a1e" stroke-width="5" stroke-linecap="round"/>
    <path d="M212 118c0 10 10 16 20 10" fill="none" stroke="#3b2a1e" stroke-width="5" stroke-linecap="round"/>
  </g>

  <g filter="url(#softShadow)">
    <path d="M156 70c10-26 32-42 56-42s46 16 56 42c-18 10-40 14-56 14s-38-4-56-14z"
          fill="url(#hatG)"/>
    <path d="M144 74c22 18 48 22 68 22s46-4 68-22c6 12 6 20 0 26-16 14-46 18-68 18s-52-4-68-18c-6-6-6-14 0-26z"
          fill="url(#hatG)"/>
    <path d="M156 98c20 10 40 12 56 12s36-2 56-12"
          fill="none" stroke="#f0c34d" stroke-width="8" stroke-linecap="round"/>
    <path d="M212 60c8 0 14 6 14 14s-6 14-14 14-14-6-14-14 6-14 14-14z"
          fill="#f0c34d"/>
    <path d="M212 66c4 0 7 3 7 7s-3 7-7 7-7-3-7-7 3-7 7-7z"
          fill="#e64b4b"/>
    <path d="M212 48c8 12 20 10 26 4-4 18-16 20-26 12-10 8-22 6-26-12 6 6 18 8 26-4z"
          fill="#f0c34d"/>
  </g>
</svg>
`;

const securityDogImg = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(SECURITY_DOG_SVG)}`;

const API_BASE = "http://localhost:8000";
// const BASELINE_URL = `${API_BASE}/baseline/update`;
const RISK_URL = `${API_BASE}/risk/evaluate`;

type Phase = "account" | "amount" | "review" | "done";
type AppState = "normal" | "warning" | "confirm" | "block";
type Recipient = { name: string; bank: string; account: string; isFirst: boolean };

// ✅ 방어 로직이 추가된 한글 변환 함수
function numberToKorean(num: number): string {
    if (!num || num <= 0 || !Number.isFinite(num)) return "";
    if (num > 1000000000000) return "조 단위 이상은 생략합니다";

    const smallUnits = ["", "십", "백", "천"];
    const bigUnits = ["", "만", "억", "조"];
    const digits = ["", "일", "이", "삼", "사", "오", "육", "칠", "팔", "구"];

    const chunkToKor = (chunk: number) => {
        let out = "";
        const str = String(chunk).padStart(4, "0");
        for (let i = 0; i < 4; i++) {
            const d = Number(str[i]);
            const unit = smallUnits[3 - i];
            if (d === 0) continue;
            if (d === 1 && unit !== "") out += unit;
            else out += digits[d] + unit;
        }
        return out;
    };

    const parts: string[] = [];
    let remain = Math.floor(num);
    let bigIdx = 0;
    while (remain > 0 && bigIdx < bigUnits.length) {
        const chunk = remain % 10000;
        if (chunk !== 0) parts.unshift(chunkToKor(chunk) + bigUnits[bigIdx]);
        remain = Math.floor(remain / 10000);
        bigIdx += 1;
    }
    return parts.join(" ");
}

function formatKRW(n: number): string {
    if (!n || !Number.isFinite(n)) return "0";
    return new Intl.NumberFormat("ko-KR").format(n);
}

export default function App() {
    const [currentScreen, setCurrentScreen] = useState<"home" | "bankingHome" | "transfer">("home");
    const [transferMode, setTransferMode] = useState<"education" | "practice" | "real" | null>("real");

    if (currentScreen === "home") {
        return (
            <div className="w-full h-screen bg-gray-100 flex items-center justify-center">
                <div className="w-[360px] h-[800px] shadow-2xl overflow-hidden relative rounded-[2.5rem]">
                    <AndroidHomeScreen onAppClick={() => setCurrentScreen("bankingHome")} />
                </div>
            </div>
        );
    }

    if (currentScreen === "bankingHome") {
        return (
            <div className="w-full h-screen bg-gray-100 flex items-center justify-center">
                <div className="w-[360px] h-[800px] bg-white shadow-2xl overflow-hidden relative rounded-[2.5rem]">
                    <BankingHomeScreen
                        onTransfer={() => {
                            setTransferMode("real");
                            setCurrentScreen("transfer");
                        }}
                        onPractice={() => {
                            setTransferMode("practice");
                            setCurrentScreen("transfer");
                        }}
                        onBack={() => setCurrentScreen("home")}
                    />
                </div>
            </div>
        );
    }

    return (
        <div className="w-full h-screen bg-gray-100 flex items-center justify-center">
            <div className="w-[360px] h-[800px] bg-white shadow-2xl overflow-hidden relative rounded-[2.5rem]">
                <TransferFlow onBackToHome={() => setCurrentScreen("bankingHome")} transferMode={transferMode} />
            </div>
        </div>
    );
}

function BankingHomeScreen({
    onTransfer,
    onBack,
    onPractice,
}: {
    onTransfer: () => void;
    onBack: () => void;
    onPractice: () => void;
}) {
    return (
        <div className="flex-1 flex flex-col h-full bg-white relative">
            {/* 상단 로고 영역 */}
            <div className="px-6 pt-8 pb-2 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <button onClick={onBack} className="-ml-1">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M15 18l-6-6 6-6" />
                        </svg>
                    </button>
                    <div className="text-2xl font-black text-[#007AFF]">안심內손</div>
                </div>
                <div className="flex gap-4 text-gray-400">
                    <Bell className="w-6 h-6" />
                    <MessageCircle className="w-6 h-6" />
                </div>
            </div>

            <div className="flex-1 overflow-y-auto px-6 pt-4">
                {/* Top Section: A (Text) + B (Image) + C (Button) */}
                <div className="flex justify-between items-center mb-8 h-[220px]">
                    <div className="flex flex-col justify-center gap-4 flex-1 pr-4 h-full">
                        {/* A 영역: 상단 안내 텍스트 */}
                        <div className="flex-shrink-0">
                            <h1 className="text-2xl font-black text-gray-900 leading-snug whitespace-nowrap">
                                고객님,
                                <br />
                                송금 교육
                                <br />
                                받으러 가요.
                            </h1>
                        </div>

                        {/* C 영역: 메인 액션 버튼 */}
                        <button
                            onClick={onPractice}
                            className="w-full h-24 bg-[#007AFF] text-white rounded-2xl font-black text-xl shadow-lg active:scale-95 transition-transform flex flex-col items-center justify-center leading-tight flex-shrink-0"
                        >
                            <span>안심하고</span>
                            <span>시작하기!</span>
                        </button>
                    </div>

                    {/* B 영역: 캐릭터 이미지 */}
                    <div className="w-[170px] h-full flex-shrink-0 relative rounded-2xl overflow-hidden bg-transparent">
                        <ImageWithFallback src={securityDogImg} alt="Security Guard Dog" className="absolute top-6 left-0 w-full h-auto" />
                    </div>
                </div>

                {/* D 영역: 출금가능금액 카드 */}
                <div className="mb-6">
                    <div className="w-full h-[320px] bg-[#007AFF] text-white p-8 rounded-[2rem] shadow-blue-200 shadow-xl flex flex-col justify-between relative overflow-hidden">
                        <div className="relative z-10">
                            <span className="block text-blue-100 font-bold text-lg mb-2">출금가능금액</span>
                            <span className="block text-4xl font-black">3,000,000원</span>
                        </div>

                        <button
                            onClick={onTransfer}
                            className="w-full h-16 bg-white text-[#007AFF] rounded-2xl font-black text-xl shadow-md active:bg-gray-50 transition-colors flex items-center justify-center relative z-10"
                        >
                            이체
                        </button>

                        <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />
                        <div className="absolute bottom-0 left-0 w-32 h-32 bg-black/5 rounded-full blur-xl -ml-10 -mb-10 pointer-events-none" />
                    </div>
                </div>
            </div>

            {/* E 영역: 하단 탭 바 */}
            <div className="h-32 bg-white border-t border-gray-100 flex items-center justify-around px-6 pb-4 shadow-[0_-4px_20px_rgba(0,0,0,0.02)]">
                <button className="flex flex-col items-center gap-2 text-[#007AFF]">
                    <Home strokeWidth={2.5} size={28} />
                    <span className="text-sm font-bold">현재 화면</span>
                </button>

                <button className="flex flex-col items-center gap-2 text-gray-300">
                    <FileText strokeWidth={2.5} size={28} />
                    <span className="text-sm font-bold">기록</span>
                </button>

                <button className="flex flex-col items-center gap-2 text-gray-300">
                    <PiggyBank strokeWidth={2.5} size={28} />
                    <span className="text-sm font-bold">가계부</span>
                </button>

                <button className="flex flex-col items-center gap-2 text-gray-300">
                    <User strokeWidth={2.5} size={28} />
                    <span className="text-sm font-bold">나</span>
                </button>
            </div>
        </div>
    );
}

function TransferFlow({
    onBackToHome,
    transferMode,
}: {
    onBackToHome: () => void;
    transferMode: "education" | "practice" | "real" | null;
}) {
    const userId = "demo";

    // =========================
    // ✅ (위 코드 "실제 송금하기" 플로우 핵심) : real 모드에서만 백엔드 risk 연결
    // - appState(mode)로 warning/confirm/block UI & 진행 제어
    // - review -> done 흐름 유지
    // =========================
    const isReal = transferMode === "real";
    const isPractice = transferMode === "practice";

    const [showEducationNotice, setShowEducationNotice] = useState(transferMode === "education");
    useEffect(() => {
        if (transferMode === "education") {
            setShowEducationNotice(true);
            const timer = setTimeout(() => setShowEducationNotice(false), 3000);
            return () => clearTimeout(timer);
        }
    }, [transferMode]);

    const [phase, setPhase] = useState<Phase>("account");
    const [accountInput, setAccountInput] = useState("");
    const accountDigits = useMemo(() => accountInput.replace(/\D/g, ""), [accountInput]);

    const [recipient, setRecipient] = useState<Recipient>({ name: "", bank: "", account: "", isFirst: true });
    useEffect(() => {
        if (accountDigits.length < 6) return;
        setRecipient({
            name: "김중앙",
            bank: "우리은행",
            account: accountDigits,
            isFirst: accountDigits.endsWith("01"),
        });
    }, [accountDigits]);

    const [rawDigits, setRawDigits] = useState("");
    const amount = useMemo(() => {
        const n = parseInt(rawDigits, 10);
        return isNaN(n) ? 0 : n;
    }, [rawDigits]);
    const isHighAmount = amount >= 300000;

    const amountFontClass = useMemo(() => {
        const len = rawDigits.length;
        if (len >= 12) return "text-2xl";
        if (len >= 10) return "text-3xl";
        if (len >= 8) return "text-4xl";
        return "text-5xl";
    }, [rawDigits.length]);

    // ====== (연습) 계좌 미션 ======
    const [practiceAccount, setPracticeAccount] = useState("");
    const generatePracticeAccount = () => {
        let result = "";
        for (let i = 0; i < 12; i++) result += Math.floor(Math.random() * 10);
        return result;
    };
    useEffect(() => {
        if (transferMode === "practice") {
            setPracticeAccount(generatePracticeAccount());
        }
    }, [transferMode]);

    const practiceExpected = useMemo(() => (isPractice ? (practiceAccount || "").replace(/\D/g, "") : ""), [isPractice, practiceAccount]);
    const enteredDigits = useMemo(() => accountInput.replace(/\D/g, ""), [accountInput]);

    const nextRequiredDigit = useMemo(() => {
        if (!isPractice) return null;
        if (!practiceExpected) return null;
        if (enteredDigits.length >= practiceExpected.length) return null;
        return practiceExpected[enteredDigits.length];
    }, [isPractice, practiceExpected, enteredDigits.length]);

    const mismatchIndex = useMemo(() => {
        if (!isPractice) return null;
        if (!practiceExpected) return null;
        const len = Math.min(enteredDigits.length, practiceExpected.length);
        for (let i = 0; i < len; i++) {
            if (enteredDigits[i] !== practiceExpected[i]) return i;
        }
        return null;
    }, [isPractice, practiceExpected, enteredDigits]);

    const backspaceShouldHighlight = useMemo(() => {
        if (!isPractice) return false;
        if (mismatchIndex === null) return false;
        return enteredDigits.length > mismatchIndex;
    }, [isPractice, mismatchIndex, enteredDigits.length]);

    const practiceCanGoNext = useMemo(() => {
        if (!isPractice) return false;
        if (!practiceExpected) return false;
        return enteredDigits.length === practiceExpected.length && enteredDigits === practiceExpected;
    }, [isPractice, practiceExpected, enteredDigits]);

    const [hintDigit, setHintDigit] = useState<string | null>(null);
    const lastActionAtRef = useRef<number>(Date.now());
    const markAction = () => {
        lastActionAtRef.current = Date.now();
        setHintDigit(null);
    };

    useEffect(() => {
        if (!isPractice) return;
        if (!practiceExpected) return;
        const id = window.setInterval(() => {
            if (!nextRequiredDigit) return;
            const elapsed = Date.now() - lastActionAtRef.current;
            if (elapsed >= 10_000) setHintDigit((prev) => prev ?? nextRequiredDigit);
        }, 300);
        return () => window.clearInterval(id);
    }, [isPractice, practiceExpected, nextRequiredDigit]);

    // ====== (연습) 금액 미션 ======
    const [practiceTargetMan, setPracticeTargetMan] = useState<number | null>(null);
    const pickRandomMan = () => Math.floor(Math.random() * 6) + 5; // 5~10

    const practiceRequiredAmount = useMemo(() => {
        if (transferMode !== "practice") return 0;
        return (practiceTargetMan ?? 5) * 10_000;
    }, [transferMode, practiceTargetMan]);

    const practiceAmountExpected = useMemo(() => (transferMode === "practice" ? String(practiceRequiredAmount) : ""), [transferMode, practiceRequiredAmount]);
    const enteredAmountDigits = useMemo(() => rawDigits.replace(/\D/g, ""), [rawDigits]);

    const nextRequiredAmountDigit = useMemo(() => {
        if (transferMode !== "practice") return null;
        if (!practiceAmountExpected) return null;
        if (enteredAmountDigits.length >= practiceAmountExpected.length) return null;
        return practiceAmountExpected[enteredAmountDigits.length];
    }, [transferMode, practiceAmountExpected, enteredAmountDigits.length]);

    const amountMismatchIndex = useMemo(() => {
        if (transferMode !== "practice") return null;
        if (!practiceAmountExpected) return null;
        const len = Math.min(enteredAmountDigits.length, practiceAmountExpected.length);
        for (let i = 0; i < len; i++) {
            if (enteredAmountDigits[i] !== practiceAmountExpected[i]) return i;
        }
        return null;
    }, [transferMode, practiceAmountExpected, enteredAmountDigits]);

    const amountBackspaceShouldHighlight = useMemo(() => {
        if (transferMode !== "practice") return false;
        if (amountMismatchIndex === null) return false;
        return enteredAmountDigits.length > amountMismatchIndex;
    }, [transferMode, amountMismatchIndex, enteredAmountDigits.length]);

    const [amountHintDigit, setAmountHintDigit] = useState<string | null>(null);
    const amountLastActionAtRef = useRef<number>(Date.now());
    const markAmountAction = () => {
        amountLastActionAtRef.current = Date.now();
        setAmountHintDigit(null);
    };

    useEffect(() => {
        if (transferMode !== "practice") return;
        setAmountHintDigit(null);
        amountLastActionAtRef.current = Date.now();
    }, [transferMode, practiceTargetMan]);

    useEffect(() => {
        if (transferMode !== "practice") return;
        if (phase !== "amount") return;
        if (!practiceAmountExpected) return;

        const id = window.setInterval(() => {
            if (!nextRequiredAmountDigit) return;
            const elapsed = Date.now() - amountLastActionAtRef.current;
            if (elapsed >= 10_000) setAmountHintDigit((prev) => prev ?? nextRequiredAmountDigit);
        }, 300);

        return () => window.clearInterval(id);
    }, [transferMode, phase, practiceAmountExpected, nextRequiredAmountDigit]);

    const practiceCanProceedFromAmount = useMemo(() => {
        if (transferMode !== "practice") return false;
        return amount === practiceRequiredAmount;
    }, [transferMode, amount, practiceRequiredAmount]);

    // ====== (real) risk / state ======
    const tapTimesRef = useRef<number[]>([]);
    const [backspaceCount, setBackspaceCount] = useState(0);

    const [appState, setAppState] = useState<AppState>("normal");
    const [riskScore, setRiskScore] = useState<number>(0);
    const [reasons, setReasons] = useState<string[]>([]);

    const evalRisk = async () => {
        // ✅ real 모드에서만 평가 (practice/education은 여기서 건드리지 않음)
        if (!isReal) return null;

        if (!amount || amount <= 0) {
            setAppState("normal");
            setRiskScore(0);
            setReasons([]);
            return { mode: "OK", risk_score: 0, reasons: [] };
        }

        try {
            const payload = {
                user_id: userId,
                window_sec: 10,
                tap_timestamps: tapTimesRef.current,
                backspace_count: backspaceCount,
                misclick_count: 0,
                amount: Number(amount),
                is_new_payee: recipient.isFirst,
            };

            const res = await fetch(RISK_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            if (!res.ok) {
                const text = await res.text();
                console.error("risk/evaluate failed:", res.status, text);
                return null;
            }

            const data = await res.json();

            setRiskScore(data.risk_score ?? 0);
            setReasons(data.reasons ?? []);

            const nextState: AppState =
                data.mode === "BLOCK" ? "block" :
                    data.mode === "CONFIRM" ? "confirm" :
                        data.mode === "WARN" ? "warning" :
                            "normal";

            setAppState(nextState);
            return data;
        } catch (e) {
            console.error("risk/evaluate exception:", e);
            return null;
        }
    };

    // ✅ real 모드: amount 화면에서 입력 변화 시 자동 리스크 평가(위 코드 플로우)
    useEffect(() => {
        if (!isReal) return;
        if (phase !== "amount") return;

        const t = window.setTimeout(() => {
            evalRisk();
        }, 280);

        return () => window.clearTimeout(t);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isReal, phase, amount, backspaceCount, recipient.isFirst]);

    // ====== phase 이동/리셋 ======
    const resetAllToAccount = () => {
        setPhase("account");
        setRawDigits("");
        setBackspaceCount(0);
        tapTimesRef.current = [];

        // ✅ 상태 리셋
        setAppState("normal");
        setRiskScore(0);
        setReasons([]);

        // ✅ 연습 힌트 리셋(계좌)
        setHintDigit(null);
        lastActionAtRef.current = Date.now();

        // ✅ 연습 힌트 리셋(금액)
        setAmountHintDigit(null);
        amountLastActionAtRef.current = Date.now();
    };

    const goToAmount = () => {
        setPhase("amount");
        if (transferMode === "practice") setPracticeTargetMan(pickRandomMan());
    };

    // ====== UI 상태 파생값 ======
    // ✅ real은 appState 기준, practice는 "미션 게이트"만 사용
    const warningActive = phase === "amount" && isReal && amount > 0 && (appState === "warning" || appState === "confirm");
    const confirmActive = phase === "amount" && isReal && amount > 0 && appState === "confirm";
    const blockActive = phase === "amount" && isReal && appState === "block";

    const canProceedFromAmount =
        phase === "amount" &&
        (isReal ? amount > 0 && appState !== "block" : transferMode === "practice" ? practiceCanProceedFromAmount : amount > 0);

    const canSend = phase === "review" && (isReal ? appState !== "block" : true);

    return (
        <div className="flex-1 flex flex-col h-full bg-white relative">
            {showEducationNotice && (
                <div className="absolute top-0 left-0 right-0 z-50 mx-6 mt-20 p-4 bg-blue-600 text-white rounded-2xl shadow-lg flex items-center gap-3 animate-[slideDown_300ms_ease-out]">
                    <span className="text-2xl">🎓</span>
                    <span className="font-black text-base">교육이 시작되었습니다</span>
                </div>
            )}

            <div className="flex-1 flex flex-col h-full relative z-10">
                <div className="px-6 pt-8 pb-2 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        {(phase === "account" || phase === "amount") && (
                            <button onClick={onBackToHome} className="-ml-1">
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M15 18l-6-6 6-6" />
                                </svg>
                            </button>
                        )}
                        <div className="text-2xl font-black text-[#007AFF]">{transferMode === "practice" ? "송금연습" : "안심內손"}</div>
                    </div>

                    {phase !== "account" && phase !== "done" && (
                        <button onClick={resetAllToAccount} className="text-gray-400 text-2xl">
                            ✕
                        </button>
                    )}
                </div>

                <div className="w-full h-px bg-gray-100 mt-0" />

                {/* =========================
            ✅ ACCOUNT (연습 플로우 유지)
           ========================= */}
                {phase === "account" && (
                    <div className="flex-1 flex flex-col h-full overflow-hidden">
                        <div className="px-6 pt-2 overflow-y-auto">
                            <h2 className="text-2xl font-black mb-6 leading-tight">
                                누구에게
                                <br />
                                보낼까요?
                            </h2>

                            <input
                                className="w-full p-4 rounded-xl border-2 border-gray-100 text-xl font-bold focus:border-black outline-none bg-white"
                                value={accountInput}
                                readOnly
                                placeholder="계좌번호 입력"
                            />

                            {transferMode === "practice" && (
                                <div className="mt-3 rounded-2xl bg-gray-50 border border-gray-100 px-4 py-3">
                                    <div className="text-base font-black text-gray-600">연습용 계좌번호</div>
                                    <div className="mt-1 text-xl font-black text-gray-900 leading-snug break-all whitespace-normal">
                                        {practiceAccount || "생성 중..."}
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="flex-1" />

                        <div className="bg-gray-50 px-6 pt-6 pb-6 rounded-t-[2rem]">
                            <div className="grid grid-cols-3 gap-1.5">
                                {[1, 2, 3, 4, 5, 6, 7, 8, 9, "00", 0].map((v) => {
                                    const vStr = String(v);
                                    const isHintTarget = isPractice && hintDigit && vStr === hintDigit;

                                    return (
                                        <button
                                            key={v}
                                            onClick={() => {
                                                markAction();
                                                const maxLen = isPractice && practiceExpected ? practiceExpected.length : 20;
                                                if (enteredDigits.length >= maxLen) return;
                                                setAccountInput((prev) => prev + vStr);
                                            }}
                                            className={`h-16 rounded-xl font-black text-2xl active:bg-gray-200 ${isHintTarget ? "bg-red-500 text-white" : "bg-gray-100"
                                                }`}
                                        >
                                            {v}
                                        </button>
                                    );
                                })}

                                <button
                                    onClick={() => {
                                        markAction();
                                        setAccountInput((prev) => prev.slice(0, -1));
                                    }}
                                    className={`h-16 rounded-xl font-black text-2xl active:bg-gray-300 ${backspaceShouldHighlight ? "bg-red-500 text-white" : "bg-gray-200"
                                        }`}
                                >
                                    ⌫
                                </button>
                            </div>

                            <button
                                onClick={goToAmount}
                                disabled={isPractice ? !practiceCanGoNext : accountDigits.length < 6}
                                className={`w-full h-16 rounded-2xl font-black text-xl mt-3 transition-colors ${(isPractice ? practiceCanGoNext : accountDigits.length >= 6)
                                        ? "bg-black text-white shadow-lg"
                                        : "bg-gray-200 text-gray-400"
                                    }`}
                            >
                                다음
                            </button>
                        </div>
                    </div>
                )}

                {/* =========================
            ✅ AMOUNT (연습 플로우 유지 + real 플로우 연결)
           ========================= */}
                {phase === "amount" && (
                    <div className="flex-1 flex flex-col h-full relative">
                        {warningActive && (
                            <div className="absolute inset-x-0 top-0 z-20 bg-amber-50 px-6 py-3 flex items-center justify-center border-b-2 border-amber-200">
                                <span className="text-amber-600 mr-2">⚠️</span>
                                <span className="text-xl font-black text-amber-900">천천히 다시 보세요</span>
                            </div>
                        )}

                        {blockActive && (
                            <div className="absolute inset-0 z-30 bg-white flex flex-col items-center justify-center px-8">
                                <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center text-5xl mb-6">✕</div>
                                <h2 className="text-2xl font-black text-red-600 mb-3 text-center">위험 감지</h2>
                                <p className="text-lg font-bold text-gray-600 mb-12 text-center leading-relaxed">안전을 위해 송금을 중단합니다</p>
                                <button onClick={resetAllToAccount} className="w-full h-16 bg-black text-white font-black text-xl rounded-2xl shadow-lg">
                                    처음으로 돌아가기
                                </button>
                            </div>
                        )}

                        <div className={`flex-1 flex flex-col h-full ${blockActive ? "invisible" : ""}`}>
                            <div className="px-6 pt-2 flex flex-col gap-2">
                                {!warningActive && (
                                    <div>
                                        <div className="text-sm font-bold text-gray-400">받는 분</div>
                                        <div className="text-xl font-black">
                                            {recipient.name} | {recipient.bank}
                                        </div>
                                        <div className="text-sm font-medium text-gray-400 mt-1">{recipient.account}</div>
                                    </div>
                                )}

                                <div
                                    className={`p-5 rounded-3xl bg-white shadow-sm transition-all ${confirmActive ? "border-4 border-blue-600 scale-[1.02]" : "border-2 border-gray-50"
                                        }`}
                                >
                                    {confirmActive && (
                                        <div className="mb-4 text-center">
                                            <div className="text-sm font-bold text-gray-400 mb-1">받는 분</div>
                                            <div className="text-lg font-black">
                                                {recipient.name} | {recipient.bank}
                                            </div>
                                        </div>
                                    )}

                                    <div className="text-xl font-bold text-gray-400 mb-1">보낼 금액</div>

                                    <div className={`text-right font-black truncate ${amountFontClass} ${isHighAmount ? "text-orange-500" : "text-black"}`}>
                                        {formatKRW(amount)}원
                                    </div>

                                    <div className="text-right text-sm font-bold text-gray-400 mt-2 bg-gray-50 p-1 rounded break-words overflow-hidden [display:-webkit-box] [-webkit-line-clamp:2] [-webkit-box-orient:vertical]">
                                        {amount > 0 ? numberToKorean(amount) : "금액을 입력해 주세요"}
                                    </div>

                                    <div className="mt-2 text-[11px] font-bold text-gray-400 text-right">score {riskScore}</div>
                                </div>

                                {/* (선택) real 모드에서 reasons 디버그 보고 싶으면 여기서 쓸 수 있음
                {isReal && reasons?.length > 0 && (
                  <div className="text-xs text-gray-400 font-bold">reasons: {reasons.join(", ")}</div>
                )} */}
                            </div>

                            <div className="flex-1" />

                            <div className="flex flex-col justify-end">
                                {/* ✅ 연습: +만원 버튼 대신 랜덤 미션 박스 */}
                                {!confirmActive && transferMode === "practice" && (
                                    <div className="bg-white px-6 py-2 w-full">
                                        <div className="w-full rounded-xl border border-gray-200 bg-white py-2 text-center shadow-sm">
                                            <span className="text-lg font-black text-black">{(practiceTargetMan ?? 5)}만원 보내기</span>
                                        </div>
                                    </div>
                                )}

                                <div className="bg-gray-50 px-6 pt-6 pb-6 rounded-t-[2rem]">
                                    {/* ✅ real confirmActive일 때: "위 코드"의 '이대로 송금' 플로우 적용 */}
                                    {confirmActive ? (
                                        <div className="grid grid-cols-2 gap-3 mb-2">
                                            <button
                                                onClick={() => {
                                                    setRawDigits("");
                                                    if (isReal) setAppState("normal");
                                                }}
                                                className="h-14 rounded-xl bg-gray-200 font-black text-lg active:bg-gray-300"
                                            >
                                                다시 입력
                                            </button>

                                            <button
                                                onClick={async () => {
                                                    // ✅ real만 최종 평가 후 완료 이동 (위 코드 동일 동작)
                                                    if (isReal) {
                                                        const data = await evalRisk();
                                                        if (!data) return;
                                                        if (data.mode === "BLOCK") return;
                                                        setPhase("done");
                                                        return;
                                                    }
                                                    // practice/education은 confirmActive 자체가 안 뜨도록 되어있지만, 안전장치로 남김
                                                    setPhase("done");
                                                }}
                                                className="h-14 rounded-xl bg-black text-white font-black text-lg shadow-lg active:bg-gray-800"
                                            >
                                                이대로 송금
                                            </button>
                                        </div>
                                    ) : (
                                        <div className="flex flex-col justify-end">
                                            <div className="grid grid-cols-3 gap-1.5">
                                                {[1, 2, 3, 4, 5, 6, 7, 8, 9, "00", 0].map((v) => {
                                                    const vStr = String(v);

                                                    const isHintTarget = transferMode === "practice" && amountHintDigit && vStr === amountHintDigit;

                                                    return (
                                                        <button
                                                            key={v}
                                                            onClick={() => {
                                                                markAmountAction();
                                                                tapTimesRef.current.push(Date.now() / 1000);
                                                                if (rawDigits.length < 12) setRawDigits((prev) => prev + vStr);
                                                            }}
                                                            className={`h-16 rounded-xl font-black text-2xl active:bg-gray-200 ${isHintTarget ? "bg-red-500 text-white" : "bg-gray-100"
                                                                }`}
                                                        >
                                                            {v}
                                                        </button>
                                                    );
                                                })}

                                                <button
                                                    onClick={() => {
                                                        markAmountAction();

                                                        // ✅ real 모드에서는 backspaceCount를 리스크에 반영
                                                        if (isReal) setBackspaceCount((prev) => prev + 1);

                                                        setRawDigits((prev) => prev.slice(0, -1));
                                                    }}
                                                    className={`h-16 rounded-xl font-black text-2xl active:bg-gray-300 ${transferMode === "practice" && amountBackspaceShouldHighlight ? "bg-red-500 text-white" : "bg-gray-200"
                                                        }`}
                                                >
                                                    ⌫
                                                </button>
                                            </div>

                                            <button
                                                onClick={() => setPhase("review")}
                                                disabled={!canProceedFromAmount}
                                                className={`w-full h-16 rounded-2xl font-black text-xl mt-3 transition-colors ${canProceedFromAmount ? "bg-black text-white shadow-lg" : "bg-gray-200 text-gray-400"
                                                    }`}
                                            >
                                                송금 확인
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* =========================
            ✅ REVIEW (위 코드의 "실제 송금하기 플로우" 그대로)
           ========================= */}
                {phase === "review" && (
                    <div className="p-6 flex-1 flex flex-col justify-between h-full">
                        <div>
                            <h2 className="text-2xl font-black mb-8">마지막 확인</h2>
                            <div className="p-8 rounded-[2.5rem] bg-gray-50 border border-gray-100 shadow-inner text-center">
                                <div className="mb-6">
                                    <div className="text-gray-400 font-bold text-sm">받는 분</div>
                                    <div className="text-3xl font-black">{recipient.name}</div>
                                </div>
                                <div>
                                    <div className="text-gray-400 font-bold text-sm">보낼 금액</div>
                                    <div className="text-3xl font-black truncate">{formatKRW(amount)}원</div>
                                </div>
                                <div className="mt-4 text-[11px] font-bold text-gray-400">score {riskScore}</div>
                            </div>
                        </div>

                        {/* ✅ 여기: 위 코드처럼 "송금하기" 누르면 done으로(기존 완벽 플로우 유지) */}
                        <button
                            onClick={() => setPhase("done")}
                            disabled={!canSend}
                            className={`w-full h-18 font-black text-xl rounded-2xl mb-4 shadow-xl transition-colors ${canSend ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-400"
                                }`}
                        >
                            송금하기
                        </button>
                    </div>
                )}

                {/* =========================
            ✅ DONE (위 코드 플로우 그대로)
           ========================= */}
                {phase === "done" && (
                    <div className="p-6 flex-1 flex flex-col items-center justify-center text-center h-full">
                        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-4xl mb-6">✓</div>
                        <h2 className="text-3xl font-black mb-10">송금 완료</h2>
                        <button onClick={onBackToHome} className="w-full h-16 bg-black text-white font-black text-xl rounded-2xl shadow-lg">
                            확인
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

function AndroidHomeScreen({ onAppClick }: { onAppClick: () => void }) {
    const [currentTime, setCurrentTime] = useState("");

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            const hours = now.getHours().toString().padStart(2, "0");
            const minutes = now.getMinutes().toString().padStart(2, "0");
            setCurrentTime(`${hours}:${minutes}`);
        };

        updateTime();
        const interval = setInterval(updateTime, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="w-full h-full bg-gradient-to-br from-blue-900 via-purple-900 to-purple-800 relative overflow-hidden">
            <div className="px-6 pt-3 pb-2 flex items-center justify-between">
                <div className="text-white text-sm font-medium">{currentTime}</div>
                <div className="flex items-center gap-2">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                        <path d="M5 12.55C6.6 10.95 8.7 10 11 10C13.3 10 15.4 10.95 17 12.55" stroke="white" strokeWidth="2" strokeLinecap="round" />
                        <path d="M2 8.82C4.7 6.12 8.2 4.5 12 4.5C15.8 4.5 19.3 6.12 22 8.82" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
                        <circle cx="12" cy="17" r="1.5" fill="white" />
                    </svg>
                    <svg width="24" height="18" viewBox="0 0 24 18" fill="none">
                        <rect x="1" y="3" width="18" height="12" rx="2" stroke="white" strokeWidth="2" fill="none" />
                        <rect x="3" y="5" width="14" height="8" rx="1" fill="white" />
                        <rect x="20" y="7" width="3" height="4" rx="1" fill="white" />
                    </svg>
                </div>
            </div>

            <div className="absolute bottom-0 left-0 right-0 pb-6">
                <div className="flex items-center justify-center gap-2 mb-4">
                    <div className="w-1.5 h-1.5 bg-white/50 rounded-full" />
                    <div className="w-1.5 h-1.5 bg-white rounded-full" />
                    <div className="w-1.5 h-1.5 bg-white/50 rounded-full" />
                    <div className="w-1.5 h-1.5 bg-white/50 rounded-full" />
                </div>

                <div className="mx-4 bg-black/20 backdrop-blur-md rounded-3xl px-4 py-3">
                    <div className="flex items-center justify-between gap-1.5">
                        <div className="w-14 h-14 flex-shrink-0 aspect-square bg-green-500 rounded-lg flex items-center justify-center">
                            <svg width="40" height="40" viewBox="0 0 32 32" fill="none">
                                <path
                                    d="M10 7C10 7 12 6 14 8L15 11C15 11 14.5 13 13 13.5C13 13.5 13 16 16 19C19 22 21.5 22 21.5 22C22 20.5 24 20 24 20L27 22C29 23.5 28.5 26 28.5 26C28.5 26 27 30 19 30C11 30 2 21 2 13C2 5 6 3.5 6 3.5"
                                    stroke="white"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </div>

                        <div className="w-14 h-14 flex-shrink-0 aspect-square bg-blue-600 rounded-lg flex items-center justify-center">
                            <svg width="40" height="40" viewBox="0 0 32 32" fill="none">
                                <rect x="8" y="5" width="16" height="22" rx="1.5" stroke="white" strokeWidth="2" fill="none" />
                                <circle cx="16" cy="12" r="3" stroke="white" strokeWidth="1.5" fill="none" />
                                <path d="M11 22C11 20 13 18 16 18C19 18 21 20 21 22" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                            </svg>
                        </div>

                        <button onClick={onAppClick} className="w-14 h-14 flex-shrink-0 aspect-square bg-white rounded-lg flex items-center justify-center active:scale-95 transition-transform">
                            <svg width="40" height="40" viewBox="0 0 48 48" fill="none">
                                <circle cx="20" cy="20" r="12" stroke="#E8A87C" strokeWidth="3.5" fill="none" />
                                <text x="20" y="26" fontSize="14" fontWeight="bold" fill="#2C3E50" textAnchor="middle"></text>
                                <line x1="29" y1="29" x2="40" y2="40" stroke="#E8A87C" strokeWidth="3.5" strokeLinecap="round" />
                            </svg>
                        </button>

                        <div className="w-14 h-14 flex-shrink-0 aspect-square bg-yellow-500 rounded-lg flex items-center justify-center">
                            <svg width="40" height="40" viewBox="0 0 32 32" fill="none">
                                <path
                                    d="M5 8C5 6.9 5.9 6 7 6H25C26.1 6 27 6.9 27 8V20C27 21.1 26.1 22 25 22H11L5 27V8Z"
                                    stroke="white"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    fill="none"
                                />
                                <line x1="10" y1="12" x2="22" y2="12" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                                <line x1="10" y1="16" x2="18" y2="16" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                            </svg>
                        </div>

                        <div className="w-14 h-14 flex-shrink-0 aspect-square bg-gray-600 rounded-lg flex items-center justify-center">
                            <svg width="40" height="40" viewBox="0 0 32 32" fill="none">
                                <circle cx="16" cy="16" r="4" stroke="white" strokeWidth="2" fill="none" />
                                <path
                                    d="M16 6L17.5 9.5L21 8L21 11.5L24.5 13L23 16L24.5 19L21 20.5L21 24L17.5 22.5L16 26L14.5 22.5L11 24L11 20.5L7.5 19L9 16L7.5 13L11 11.5L11 8L14.5 9.5L16 6Z"
                                    stroke="white"
                                    strokeWidth="1.8"
                                    strokeLinejoin="round"
                                    fill="none"
                                />
                            </svg>
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-around px-8 pt-3">
                    <div className="flex flex-col gap-0.5">
                        <div className="w-1 h-1 bg-white rounded-full mx-auto" />
                        <div className="w-1 h-1 bg-white rounded-full mx-auto" />
                        <div className="w-1 h-1 bg-white rounded-full mx-auto" />
                    </div>
                    <div className="w-8 h-8 border-2 border-white rounded-lg" />
                    <div className="w-5 h-1 bg-white rounded-full" />
                </div>
            </div>
        </div>
    );
}

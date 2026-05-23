import React, { useState } from "react";
import { 
  Sparkles, 
  ShoppingBag, 
  HelpCircle, 
  AlertOctagon, 
  CheckCircle2, 
  ArrowRight, 
  Laptop, 
  FileText, 
  Activity, 
  Zap, 
  RefreshCw, 
  Bookmark, 
  ShieldAlert, 
  Copy, 
  Check, 
  Compass, 
  Flame, 
  Target,
  ArrowUpRight,
  TrendingUp,
  Award
} from "lucide-react";
import ProductForm from "./components/ProductForm";
import CoupangPreview from "./components/CoupangPreview";
import SmartstorePreview from "./components/SmartstorePreview";
import D2CPreview from "./components/D2CPreview";
import HelpGuides from "./components/HelpGuides";
import { ProductInput, CoupangOutput, SmartstoreOutput, D2COutput } from "./types";

const DEFAULT_LIP_TINT_INPUT: ProductInput = {
  category: "메이크업 립 틴트",
  features: [
    "넥클리스 별도 구매 후 키링 및 목걸이 착용 가능",
    "여러 번 덧발라도 맑은 발색과 유리알 광택",
    "착색제와 색소를 줄여 다크닝 최소화"
  ],
  targetAudience: "10~20대 트렌디한 감성의 대학생 헤비 코스메틱 유저",
  brandConcept: "트렌디하고 유니크한 프레스티지 패션 립 오브제 브랜드"
};

const LANDING_DEMO_DATA = {
  liptint: {
    title: "메이크업 립 틴트 💄",
    beforeName: "지속력 좋은 뷰티 립 틴트 화장품 선물 추천 데일리 발색",
    beforeRating: "평범하고 무난한 키워드 나열 • 유입 및 CTR 제로",
    coupang: {
      name: "[초밀착 유리알] 뮤즈 로즈 세럼 틴트 (각질부각 제로 고발색 선명지속)",
      len: 36,
      desc: "쿠팡 최적 검색 키워드인 [밀착] 및 [유리알] 가치를 전면에 배치하여 최상의 인덱싱 및 클릭률(CTR) 확보."
    },
    smartstore: {
      name: "뮤즈 로즈 세럼 틴트 4g",
      len: 13,
      desc: "네이버 검색 최적 가이드에 의거해 특수문자 없이 간결한 띄어쓰기를 활용, 스팸 필터 감점을 완벽히 우회."
    },
    d2c: {
      name: "Muse Rose Water Liptint Objet",
      desc: "단순 세일즈 키워드를 벗어나, 소유 욕구를 촉발하는 프레스티지 패션 화장품 오브제로서의 매력 고취."
    }
  },
  cleanser: {
    title: "약산성 클렌저 🌱",
    beforeName: "여드름 모공 세수 비누 약산성 클로렐라 저자극 클렌징폼 스킨코스",
    beforeRating: "투박하고 과도한 검색어 중복 도배 • 플랫폼 피드백 감점 대상",
    coupang: {
      name: "[민감성 진정] 병풀 cica 84% 약산성 클렌저 150ml (당김없는 안심세안)",
      len: 40,
      desc: "실제 함량 수치와 실용적 혜택 포인트([민감성], 당김없는 안심세안)를 긴밀히 기입하여 모바일 최적 영역 노출."
    },
    smartstore: {
      name: "시카 병풀 약산성 클렌징폼",
      len: 15,
      desc: "네이버 검색최적화 점검 알고리즘을 100% 만족하는 깔끔한 네이밍으로 카테고리 매칭 점수 최대 획득."
    },
    d2c: {
      name: "Pure Green Cica Gentle Cleanser",
      desc: "정직함과 환경 가치를 존중하며 피부 본연의 힘을 되찾아주는 클린 더마 코스메틱 인트로스토리 소구."
    }
  },
  tumbler: {
    title: "진공 텀블러 🥤",
    beforeName: "보온 보냉 잘되는 미니 텀블러 스테인리스 물통 락앤컵 일회용 방지",
    beforeRating: "브랜드가 느껴지지 않는 기성 도매 물통 느낌 • 낮은 구매전환율",
    coupang: {
      name: "[이중 오가닉] 미니멀리즘 진공 텀블러 (BPA Free 최고 12H 보냉)",
      len: 38,
      desc: "얼음 보존 시간 수치와 친환경 안심 등급 기호를 [이중 오가닉] 대괄호에 엮어 품질 신뢰성 상승."
    },
    smartstore: {
      name: "오가닉 미니멀 진공 텀블러",
      len: 14,
      desc: "자연스러움을 지향하는 라이프스타일 톤앤매너를 배치하고, 스파이더 감점 리스크가 없는 15자 내외 타겟 완성."
    },
    d2c: {
      name: "Silent Living Premium Tumbler",
      desc: "소장하는 것만으로 나의 에코 가치관이 멋스럽게 표현되는 감각적인 자사몰 시그니처 텀블러 연출."
    }
  }
};

export default function App() {
  const [viewMode, setViewModeRaw] = useState<"landing" | "workspace" | "compliance">("landing");

  const setViewMode = (mode: "landing" | "workspace" | "compliance") => {
    if (mode === "workspace" || mode === "compliance") {
      const activeKey = customApiKey || localStorage.getItem("user_gemini_api_key");
      if (!activeKey) {
        setKeyError("해당 웹 프로그램을 사용하시려면 먼저 Gemini API Key를 입력하고 [시작하기]를 눌러 연동해 주셔야 합니다.");
        setTimeout(() => {
          const el = document.getElementById("gemini-api-card");
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "center" });
            el.classList.add("ring-4", "ring-rose-200");
            setTimeout(() => el.classList.remove("ring-4", "ring-rose-200"), 2000);
          }
          const inputEl = document.getElementById("gemini-api-textbox") as HTMLInputElement;
          if (inputEl) inputEl.focus();
        }, 100);
        return;
      }
    }
    setViewModeRaw(mode);
  };
  const [productInput, setProductInput] = useState<ProductInput>(DEFAULT_LIP_TINT_INPUT);
  const [activeTab, setActiveTab] = useState<"coupang" | "smartstore" | "d2c" | "guides">("coupang");

  // Custom Gemini API Key States & Validation Handshake Helpers
  const [customApiKey, setCustomApiKey] = useState<string>(() => {
    return localStorage.getItem("user_gemini_api_key") || "";
  });
  const [apiKeyValue, setApiKeyValue] = useState<string>(() => {
    return localStorage.getItem("user_gemini_api_key") || "";
  });
  const [isVerifyingKey, setIsVerifyingKey] = useState(false);
  const [keyError, setKeyError] = useState<string | null>(null);
  const [isGuideOpen, setIsGuideOpen] = useState(false);

  const getFetchHeaders = () => {
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (customApiKey) {
      headers["X-Gemini-API-Key"] = customApiKey;
    }
    return headers;
  };

  const handleSaveAndVerifyApiKey = async () => {
    const trimmedKey = apiKeyValue.trim();
    if (!trimmedKey) {
      setKeyError("API Key를 입력해주세요.");
      return;
    }
    setIsVerifyingKey(true);
    setKeyError(null);
    try {
      const res = await fetch("/api/verify-key", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ apiKey: trimmedKey })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "올바르지 않은 API Key 구성이거나 네트워크 교신에 일시 오류가 있습니다.");
      }
      
      // Verification handshake passes: safe to secure configuration in client session
      localStorage.setItem("user_gemini_api_key", trimmedKey);
      setCustomApiKey(trimmedKey);
      setSuccessMessage("Gemini API Key가 안전하게 검증 및 캡슐화 연동을 개시하였습니다!");
      setTimeout(() => setSuccessMessage(null), 4000);
      setViewMode("workspace");
    } catch (err: any) {
      // Verification fails: Block save, reject input, clear configuration
      localStorage.removeItem("user_gemini_api_key");
      setKeyError(err.message || "연동에 치명 실패하였습니다. 발급받은 정규식 키값인지 검진해 주십시오.");
    } finally {
      setIsVerifyingKey(false);
    }
  };

  const handleClearApiKey = () => {
    localStorage.removeItem("user_gemini_api_key");
    setCustomApiKey("");
    setApiKeyValue("");
    setSuccessMessage("Gemini API Key가 안전하게 로컬 세션에서 소멸 제거되었습니다.");
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  // Output States
  const [coupangData, setCoupangData] = useState<CoupangOutput | null>(null);
  const [smartstoreData, setSmartstoreData] = useState<SmartstoreOutput | null>(null);
  const [d2cData, setD2cData] = useState<D2COutput | null>(null);

  // Status Loaders
  const [loadingMap, setLoadingMap] = useState({
    coupang: false,
    smartstore: false,
    d2c: false,
    all: false
  });

  const [refiningMap, setRefiningMap] = useState({
    coupang: false,
    smartstore: false,
    d2c: false
  });

  const [globalError, setGlobalError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Interactive Landing page showcase state
  const [selectedDemoPreset, setSelectedDemoPreset] = useState<"liptint" | "cleanser" | "tumbler">("liptint");

  // Compliance checker utility state for interactive live audit tool
  const [auditText, setAuditText] = useState("");
  const [audited, setAudited] = useState(false);

  const handleReset = () => {
    setProductInput(DEFAULT_LIP_TINT_INPUT);
    setCoupangData(null);
    setSmartstoreData(null);
    setD2cData(null);
    setGlobalError(null);
    setSuccessMessage("기본 상품 데이터 구조로 초기화가 수행되었습니다.");
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  // 1. Generate Coupang copy
  const generateCoupang = async () => {
    setLoadingMap(prev => ({ ...prev, coupang: true }));
    setGlobalError(null);
    try {
      const res = await fetch("/api/generate/coupang", {
        method: "POST",
        headers: getFetchHeaders(),
        body: JSON.stringify(productInput)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "쿠팡 전용 알고리즘 카피라이팅에 실패하였습니다.");
      setCoupangData(data);
    } catch (err: any) {
      setGlobalError(err.message || "서버 통신에 실패하였습니다.");
    } finally {
      setLoadingMap(prev => ({ ...prev, coupang: false }));
    }
  };

  // 2. Generate Smartstore copy
  const generateSmartstore = async () => {
    setLoadingMap(prev => ({ ...prev, smartstore: true }));
    setGlobalError(null);
    try {
      const res = await fetch("/api/generate/smartstore", {
        method: "POST",
        headers: getFetchHeaders(),
        body: JSON.stringify(productInput)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "네이버 스마트스토어 클린 SEO 카피 제안에 실패하였습니다.");
      setSmartstoreData(data);
    } catch (err: any) {
      setGlobalError(err.message || "서버 통신에 실패하였습니다.");
    } finally {
      setLoadingMap(prev => ({ ...prev, smartstore: false }));
    }
  };

  // 3. Generate D2C copy
  const generateD2C = async () => {
    setLoadingMap(prev => ({ ...prev, d2c: true }));
    setGlobalError(null);
    try {
      const res = await fetch("/api/generate/d2c", {
        method: "POST",
        headers: getFetchHeaders(),
        body: JSON.stringify(productInput)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "D2C 자사몰 프리미엄 스토리 구성에 실패하였습니다.");
      setD2cData(data);
    } catch (err: any) {
      setGlobalError(err.message || "서버 통신에 실패하였습니다.");
    } finally {
      setLoadingMap(prev => ({ ...prev, d2c: false }));
    }
  };

  // 4. Generate all channels in one click
  const generateAllChannels = async () => {
    if (productInput.features.length === 0) return;
    setLoadingMap(prev => ({ ...prev, all: true }));
    setGlobalError(null);
    setSuccessMessage(null);
    
    try {
      const [cpRes, ssRes, d2cRes] = await Promise.all([
        fetch("/api/generate/coupang", {
          method: "POST",
          headers: getFetchHeaders(),
          body: JSON.stringify(productInput)
        }),
        fetch("/api/generate/smartstore", {
          method: "POST",
          headers: getFetchHeaders(),
          body: JSON.stringify(productInput)
        }),
        fetch("/api/generate/d2c", {
          method: "POST",
          headers: getFetchHeaders(),
          body: JSON.stringify(productInput)
        })
      ]);

      const cpData = await cpRes.json();
      const ssData = await ssRes.json();
      const d2cDataParsed = await d2cRes.json();

      if (!cpRes.ok) throw new Error(cpData.error || "쿠팡 카피 구성 중 동시 연산 에러가 발생했습니다.");
      if (!ssRes.ok) throw new Error(ssData.error || "스마트스토어 카피 구성 중 동시 연산 에러가 발생했습니다.");
      if (!d2cRes.ok) throw new Error(d2cDataParsed.error || "D2C 자사몰 카피 구성 중 동시 연산 에러가 발생했습니다.");

      setCoupangData(cpData);
      setSmartstoreData(ssData);
      setD2cData(d2cDataParsed);

      setSuccessMessage("축하합니다! 쿠팡 최적화식, 네이버 클린식, D2C 감성 인트로가 동시에 일괄 산출되었습니다.");
      setTimeout(() => setSuccessMessage(null), 5000);
    } catch (err: any) {
      setGlobalError(err.message || "동시 일괄 생성 실패");
    } finally {
      setLoadingMap(prev => ({ ...prev, all: false }));
    }
  };

  // 5. Live Refinement Handlers
  const refineCoupang = async (feedback: string) => {
    setRefiningMap(prev => ({ ...prev, coupang: true }));
    setGlobalError(null);
    try {
      const res = await fetch("/api/generate/refine", {
        method: "POST",
        headers: getFetchHeaders(),
        body: JSON.stringify({
          platform: "coupang",
          originalInput: productInput,
          currentOutput: coupangData,
          feedback
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "쿠팡 카피 정밀 보정 연산에 에러가 존재합니다.");
      setCoupangData(data);
    } catch (err: any) {
      setGlobalError(err.message || "카피 실시간 미세 보정 실패");
    } finally {
      setRefiningMap(prev => ({ ...prev, coupang: false }));
    }
  };

  const refineSmartstore = async (feedback: string) => {
    setRefiningMap(prev => ({ ...prev, smartstore: true }));
    setGlobalError(null);
    try {
      const res = await fetch("/api/generate/refine", {
        method: "POST",
        headers: getFetchHeaders(),
        body: JSON.stringify({
          platform: "smartstore",
          originalInput: productInput,
          currentOutput: smartstoreData,
          feedback
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "스마트스토어 카피 정밀 보정 연산에 에러가 존재합니다.");
      setSmartstoreData(data);
    } catch (err: any) {
      setGlobalError(err.message || "카피 실시간 미세 보정 실패");
    } finally {
      setRefiningMap(prev => ({ ...prev, smartstore: false }));
    }
  };

  const refineD2C = async (feedback: string) => {
    setRefiningMap(prev => ({ ...prev, d2c: true }));
    setGlobalError(null);
    try {
      const res = await fetch("/api/generate/refine", {
        method: "POST",
        headers: getFetchHeaders(),
        body: JSON.stringify({
          platform: "d2c",
          originalInput: productInput,
          currentOutput: d2cData,
          feedback
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "자사몰 카피 정밀 보정 연산에 에러가 존재합니다.");
      setD2cData(data);
    } catch (err: any) {
      setGlobalError(err.message || "카피 실시간 미세 보정 실패");
    } finally {
      setRefiningMap(prev => ({ ...prev, d2c: false }));
    }
  };

  // Interactive SEO validation calculus for compliance check page
  const auditLen = auditText.length;
  const auditHasSpecialChar = /[!@#$%^&*()_+={}\[\]|\\:;"'<,>?]/g.test(auditText);
  const auditHasBracket = /\[.*?\]/g.test(auditText);

  return (
    <div className="min-h-screen bg-[#F8F7F4] font-sans text-[#1E1B4B] antialiased flex flex-col">
      
      {/* Premium Sleek SaaS Header */}
      <header className="sticky top-0 z-55 w-full bg-[#FAF9F6]/90 backdrop-blur-md border-b border-slate-200/60 px-4 sm:px-8 py-3.5 shadow-sm shadow-[#1E1B4B]/5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Brand Logo Identity */}
          <button 
            type="button"
            onClick={() => setViewMode("landing")} 
            className="flex items-center gap-3 hover:opacity-90 transition-all cursor-pointer text-left bg-transparent border-none p-0"
          >
            <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center text-white font-bold shadow-md shadow-[#8570E6]/25">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-sm font-extrabold text-[#1E1B4B] tracking-tight uppercase block font-display">
                CopyFlow AI
              </span>
              <span className="text-[9px] font-bold text-primary tracking-wider uppercase block">
                Commerce Copy Optimization Suite
              </span>
            </div>
          </button>

          {/* Navigation Router Tabs (Fills style as in reference practices menu) */}
          <nav className="hidden md:flex items-center gap-1.5 bg-[#F4F3F0] p-1.5 rounded-full border border-slate-200/50">
            <button
              onClick={() => setViewMode("landing")}
              className={`px-5 py-1.5 text-xs font-semibold rounded-full transition-all cursor-pointer ${
                viewMode === "landing"
                  ? "bg-primary text-white shadow-sm shadow-[#8570E6]/10"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              서비스 가치 소개
            </button>
            <button
              id="nav-workspace-trigger"
              onClick={() => setViewMode("workspace")}
              className={`px-5 py-1.5 text-xs font-semibold rounded-full transition-all cursor-pointer ${
                viewMode === "workspace"
                  ? "bg-primary text-white shadow-sm shadow-[#8570E6]/10"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              실시간 AI 스튜디오
            </button>
            <button
              onClick={() => setViewMode("compliance")}
              className={`px-5 py-1.5 text-xs font-semibold rounded-full transition-all cursor-pointer ${
                viewMode === "compliance"
                  ? "bg-primary text-white shadow-sm shadow-[#8570E6]/10"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              자가 SEO 진단기
            </button>
          </nav>

          {/* Header Action Button (Clean capsule shape as in "Start" label buttons) */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setViewMode("workspace");
                setTimeout(() => {
                  const element = document.getElementById("product-form");
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                  }
                }, 100);
              }}
              className="px-5 py-2 bg-primary hover:bg-[#725ED1] text-white text-xs font-bold rounded-full shadow-md shadow-[#8570E6]/20 hover:shadow-lg transition-all cursor-pointer flex items-center gap-1.5"
            >
              <span>스튜디오 입장하기</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      </header>

      {/* VIEWPORT 1: LANDING PAGE VIEW (Dynamic Explanations & Excited Features to grab user interest) */}
      {viewMode === "landing" && (
        <div id="landing-container" className="flex-1 flex flex-col">
          
          {/* Hero Fold / Visual Entry (With very soft gradients as in reference layouts) */}
          <section className="relative w-full py-20 sm:py-24 bg-gradient-to-b from-[#FAF9F6] to-[#F8F7F4] overflow-hidden border-b border-slate-200/50">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e2db_1px,transparent_1px),linear-gradient(to_bottom,#e5e2db_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-25" />
            
            <div className="max-w-4xl mx-auto px-6 text-center space-y-6 relative z-10">
              
              {/* Highlight Badge (highly rounded pill) */}
              <div className="inline-flex items-center gap-1.5 bg-[#8570E6]/10 border border-[#8570E6]/25 rounded-full px-4 py-1.5 text-xs text-primary font-bold tracking-tight animate-fade-in shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-primary animate-pulse" />
                <span>커머스 맞춤형 고성능 AI 복사 엔진 v2.1 론칭</span>
              </div>

              {/* Hooking Headline */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#1E1B4B] leading-tight font-display">
                쇼핑몰 유입과 매출을 바꾸는 <br />
                <span className="bg-gradient-to-r from-primary to-[#ECC440] bg-clip-text text-transparent">
                  과학적 카피라이팅 최적화 공식
                </span>
              </h1>

              {/* Subtitle explaining benefits */}
              <p className="text-sm sm:text-base text-slate-500 max-w-2xl mx-auto leading-relaxed font-semibold">
                쿠팡의 밀집 유입, 네이버 쇼핑 Clean SEO 제약, D2C 자사몰의 감성 설득 포뮬러까지 — <br className="hidden sm:inline" />
                각 쇼핑 채널의 복잡한 등록 알고리즘을 완벽 학습한 AI가 클릭을 유도하고 매출을 폭발시키는 상품 카피를 3초만에 작성합니다.
              </p>

              {/* GEMINI API KEY INPUT CONTAINER - Centered on Landing Page matching original mockup image */}
              <div id="gemini-api-card" className="max-w-xl mx-auto bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm space-y-4 my-8 text-left animate-fade-in relative z-20">
                
                {/* 1. Green check banner */}
                <div id="gemini-check-banner" className="flex items-center gap-2.5 bg-emerald-50 border border-emerald-150 rounded-2xl px-4 py-3 text-xs text-emerald-800 font-bold">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  <span>무료로 시작하세요. Gemini API 키만 있으면 됩니다.</span>
                </div>

                {/* 2. Key Input Row */}
                <div id="gemini-input-row" className="flex flex-col sm:flex-row gap-2">
                  <div className="relative flex-1">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-450">
                      <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M7 11V7a5 5 0 0 1 10 0v4" />
                      </svg>
                    </span>
                    <input
                      id="gemini-api-textbox"
                      type="password"
                      className="w-full text-xs font-semibold pl-10 pr-4 py-3.5 bg-slate-50/50 hover:bg-slate-50 border border-slate-200 rounded-2xl text-slate-800 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                      placeholder="Gemini API Key 입력"
                      value={apiKeyValue}
                      onChange={(e) => {
                        setApiKeyValue(e.target.value);
                        setKeyError(null);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          handleSaveAndVerifyApiKey();
                        }
                      }}
                    />
                  </div>

                  <button
                    id="btn-verify-key"
                    onClick={handleSaveAndVerifyApiKey}
                    disabled={isVerifyingKey}
                    className="px-6 py-3.5 bg-[#1E1B4B] hover:bg-[#2b276b] text-white font-extrabold text-xs rounded-2xl shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 shrink-0 sm:w-auto w-full"
                  >
                    {isVerifyingKey ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        <span>검증중...</span>
                      </>
                    ) : (
                      <span>시작하기</span>
                    )}
                  </button>
                </div>

                {/* Inline Error Message (Blocks saving process upon validation failure) */}
                {keyError && (
                  <div id="gemini-validation-error" className="text-[11.5px] text-rose-600 font-bold bg-rose-50 border border-rose-100 rounded-xl p-3.5 flex items-start gap-1.5 leading-relaxed">
                    <span className="shrink-0">⚠️</span>
                    <span>{keyError}</span>
                  </div>
                )}

                {/* 3. Accordion Dropdown 발급 가이드 */}
                <div id="guide-accordion" className="border border-slate-200/80 rounded-2xl overflow-hidden bg-white">
                  <button
                    id="accordion-trigger-button"
                    type="button"
                    onClick={() => setIsGuideOpen(!isGuideOpen)}
                    className="w-full flex items-center justify-between p-4 text-left font-bold text-[#1E1B4B] text-xs hover:bg-slate-50/50 transition-all cursor-pointer"
                  >
                    <div className="flex items-center gap-2">
                      <HelpCircle className="w-4 h-4 text-primary shrink-0" />
                      <span>Gemini API Key 발급 가이드</span>
                    </div>
                    <svg
                      className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${isGuideOpen ? "rotate-180" : ""}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {isGuideOpen && (
                    <div id="guide-panel-content" className="p-4 bg-slate-50/50 border-t border-slate-100 text-[11px] text-slate-600 space-y-2.5 leading-relaxed font-semibold">
                      <p className="font-bold text-primary">⚡ 1분 만에 무료 API Key 발급받기:</p>
                      <ol className="list-decimal list-inside space-y-1.5 text-slate-500">
                        <li><a href="https://aistudio.google.com/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-bold">Google AI Studio 공식 사이트</a>에 로그인합니다.</li>
                        <li>좌측 상단의 <strong className="text-slate-700">"Get API key"</strong>을 차례로 클릭합니다.</li>
                        <li><strong className="text-slate-700">"Create API key"</strong>를 누르고 생성된 키 코드를 복제합니다.</li>
                        <li>생성 복사된 키(<code className="bg-slate-200/70 text-rose-600 px-1 py-0.5 rounded font-mono font-bold text-[10px]">AIzaSy...</code>)를 입력해주세요.</li>
                      </ol>
                      <p className="text-[10px] text-slate-450 font-semibold pt-1 border-t border-slate-150">
                        ※ 무료 한도만으로도 매일 풍족하게 최상위 성능의 AI 복사 작업이 가능합니다.
                      </p>
                    </div>
                  )}
                </div>

                {/* 4. Small Footnote text */}
                <p id="gemini-api-footnote" className="text-[10px] text-slate-400 text-center font-semibold">
                  가입 시 이용약관 및 개인정보처리방침에 동의하게 됩니다
                </p>

                {/* If already has a key saved state indicator */}
                {customApiKey && (
                  <div id="gemini-active-indicator" className="flex items-center justify-between bg-indigo-50 border border-indigo-100 rounded-xl px-4 py-2 text-[10.5px]">
                    <span className="text-primary font-bold">✓ 현재 브라우저에 인증된 API 키가 저장 및 활성화되어 있습니다.</span>
                    <button
                      type="button"
                      onClick={handleClearApiKey}
                      className="text-rose-500 hover:text-rose-600 font-extrabold hover:underline transition-all bg-transparent border-none cursor-pointer"
                    >
                      해제하기
                    </button>
                  </div>
                )}
              </div>

              {/* Live Workspace CTAs (highly rounded capsules) */}
              <div className="flex flex-col sm:flex-row justify-center items-center gap-3 pt-4">
                <button
                  onClick={() => setViewMode("workspace")}
                  className="w-full sm:w-auto px-8 py-3.5 bg-[#1E1B4B] hover:bg-[#2b276b] text-white font-bold text-xs rounded-full shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Zap className="w-4 h-4 text-[#ECC440]" />
                  <span>실시간 카피 스튜디오 입장하기</span>
                </button>
                <button
                  onClick={() => {
                    const el = document.getElementById("showcase-widget");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="w-full sm:w-auto px-6 py-3.5 bg-white hover:bg-[#F4F3F0] text-slate-700 font-bold text-xs border border-slate-200 rounded-full transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>최적화 Before & After 비교</span>
                  <ArrowRight className="w-4 h-4 text-slate-400" />
                </button>
              </div>

              {/* Highlight Metrics (Styled like practices card grid from image) */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto pt-12 text-[#1E1B4B]">
                <div className="p-5 bg-white border border-slate-200/70 rounded-[1.8rem] hover:scale-[1.02] transition-all shadow-sm">
                  <div className="flex items-center gap-1.5 justify-center mb-1">
                    <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                    <span className="text-xl font-black font-display text-blue-600">30~50자</span>
                  </div>
                  <div className="text-[10px] font-bold text-slate-450 uppercase tracking-widest mt-1">쿠팡 상위 인덱싱</div>
                </div>
                <div className="p-5 bg-white border border-slate-200/70 rounded-[1.8rem] hover:scale-[1.02] transition-all shadow-sm">
                  <div className="flex items-center gap-1.5 justify-center mb-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                    <span className="text-xl font-black font-display text-emerald-600">20~30자</span>
                  </div>
                  <div className="text-[10px] font-bold text-slate-450 uppercase tracking-widest mt-1">네이버 Clean SEO</div>
                </div>
                <div className="p-5 bg-white border border-slate-200/70 rounded-[1.8rem] hover:scale-[1.02] transition-all shadow-sm">
                  <div className="flex items-center gap-1.5 justify-center mb-1">
                    <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                    <span className="text-xl font-black font-display text-rose-500">4-Phase</span>
                  </div>
                  <div className="text-[10px] font-bold text-slate-450 uppercase tracking-widest mt-1">D2C 감성 스토리</div>
                </div>
                <div className="p-5 bg-white border border-slate-200/70 rounded-[1.8rem] hover:scale-[1.02] transition-all shadow-sm">
                  <div className="flex items-center gap-1.5 justify-center mb-1">
                    <span className="w-2 h-2 rounded-full bg-[#ECC440]"></span>
                    <span className="text-xl font-black font-display text-[#C99C0E]">100%</span>
                  </div>
                  <div className="text-[10px] font-bold text-slate-450 uppercase tracking-widest mt-1">광고 심의 자가수진</div>
                </div>
              </div>

            </div>
          </section>

          {/* Interactive Showcase Widget (Styled like emotional practices and self-care cards) */}
          <section id="showcase-widget" className="w-full py-16 px-6 max-w-5xl mx-auto space-y-8">
            <div className="text-center space-y-2">
              <span className="text-xs font-bold text-primary uppercase tracking-widest block font-display">Optimization Matrix</span>
              <h2 className="text-xl sm:text-2xl font-bold text-[#1E1B4B] tracking-tight font-display">
                일반 제목과 AI 최적화 알고리즘 적용 카피의 입체 비교
              </h2>
              <p className="text-xs text-slate-450 max-w-lg mx-auto font-medium">
                아래 품목 탭을 클릭하여, Raw 데이터가 채널 맞춤 공식으로 승격 최적화되는 과정과 근거를 실시간 검수해보세요.
              </p>
            </div>

            {/* Showcase selector tabs (highly-rounded capsules in reference style) */}
            <div className="flex justify-center gap-1.5 bg-[#F4F3F0] p-1.5 rounded-full max-w-md mx-auto border border-slate-200/50">
              {(Object.keys(LANDING_DEMO_DATA) as Array<keyof typeof LANDING_DEMO_DATA>).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelectedDemoPreset(key)}
                  className={`flex-1 py-2 px-4 text-xs font-bold rounded-full transition-all cursor-pointer ${
                    selectedDemoPreset === key
                      ? "bg-primary text-white shadow-sm shadow-[#8570E6]/20"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  {LANDING_DEMO_DATA[key].title}
                </button>
              ))}
            </div>

            {/* Comparison Cards Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              
              {/* Left Column: Before Flat style (Span 5) */}
              <div className="lg:col-span-5 bg-white border border-slate-200/60 rounded-[2.2rem] p-6 flex flex-col justify-between shadow-sm">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-400"></span>
                    <span className="text-[10px] font-bold text-slate-450 uppercase tracking-wider">Before (인덱싱 미반영 기본 등록명)</span>
                  </div>
                  
                  <div className="bg-[#FAF9F6] border border-slate-200/60 p-4 rounded-2xl">
                    <p className="text-xs text-slate-400 line-through select-none font-bold leading-relaxed font-sans">
                      {LANDING_DEMO_DATA[selectedDemoPreset].beforeName}
                    </p>
                  </div>
                </div>

                <div className="bg-rose-50 border border-rose-100 p-4 rounded-2xl text-[11px] text-rose-700 font-semibold mt-6">
                  ⚠️ <strong className="font-bold text-rose-800">분석 피드백:</strong> {LANDING_DEMO_DATA[selectedDemoPreset].beforeRating}
                </div>
              </div>

              {/* Center Connect Symbol (Hidden on mobile) */}
              <div className="hidden lg:flex lg:col-span-1 items-center justify-center text-primary">
                <ArrowRight className="w-6 h-6 animate-pulse" />
              </div>

              {/* Right Column: Beautiful white mockup phone screen featuring self-care style cards instead of raw dark grids (Span 6) */}
              <div className="lg:col-span-6 bg-[#FAF9F6] border-2 border-primary/20 rounded-[2.5rem] p-6 flex flex-col justify-between shadow-md">
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#8570E6] animate-pulse"></span>
                      <span className="text-[10px] font-extrabold text-[#1E1B4B] uppercase tracking-wider font-display">After (CopyFlow AI 원클릭 치환)</span>
                    </div>
                    <span className="text-[8.5px] bg-[#8570E6]/10 text-primary border border-primary/20 px-2 py-0.5 rounded-full font-extrabold tracking-wide uppercase font-mono">Clean Optimized</span>
                  </div>

                  <div className="space-y-4 text-xs font-medium">
                    {/* 쿠팡 변환형 (Soft lavender practice-card look) */}
                    <div className="space-y-1.5 p-3.5 bg-white border border-[#8570E6]/10 rounded-[1.4rem] shadow-sm">
                      <div className="flex items-center justify-between text-[10px] text-blue-600 font-bold uppercase tracking-wider">
                        <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>Coupang Formula</span>
                        <span className="text-[9px] bg-blue-50 text-blue-600 border border-blue-200/40 px-1.5 py-0.5 rounded font-mono">{LANDING_DEMO_DATA[selectedDemoPreset].coupang.len}자</span>
                      </div>
                      <p className="text-xs text-[#1E1B4B] font-bold font-sans">
                        {LANDING_DEMO_DATA[selectedDemoPreset].coupang.name}
                      </p>
                      <p className="text-[10px] text-slate-400 leading-snug font-medium">
                        {LANDING_DEMO_DATA[selectedDemoPreset].coupang.desc}
                      </p>
                    </div>

                    {/* 스마트스토어 변환형 (Soft emerald card look) */}
                    <div className="space-y-1.5 p-3.5 bg-white border border-[#10B981]/10 rounded-[1.4rem] shadow-sm">
                      <div className="flex items-center justify-between text-[10px] text-emerald-600 font-bold uppercase tracking-wider">
                        <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>SmartStore clean SEO</span>
                        <span className="text-[9px] bg-emerald-50 text-emerald-600 border border-emerald-200/40 px-1.5 py-0.5 rounded font-mono">{LANDING_DEMO_DATA[selectedDemoPreset].smartstore.len}자</span>
                      </div>
                      <p className="text-xs text-[#1E1B4B] font-bold font-sans">
                        {LANDING_DEMO_DATA[selectedDemoPreset].smartstore.name}
                      </p>
                      <p className="text-[10px] text-slate-400 leading-snug font-medium">
                        {LANDING_DEMO_DATA[selectedDemoPreset].smartstore.desc}
                      </p>
                    </div>

                    {/* D2C 브랜드스토리 변환형 (The glowing Yellow practices highlight card!) */}
                    <div className="space-y-1.5 p-4 bg-[#ECC440] text-[#1E1B4B] rounded-[1.4rem] shadow-sm">
                      <div className="flex items-center text-[10px] font-bold uppercase tracking-wider text-[#1E1B4B]/70">
                        <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-[#1E1B4B]"></span>D2C signature name</span>
                      </div>
                      <p className="text-xs font-black font-sans">
                        {LANDING_DEMO_DATA[selectedDemoPreset].d2c.name}
                      </p>
                      <p className="text-[10px] text-[#1E1B4B]/80 font-semibold leading-relaxed">
                        {LANDING_DEMO_DATA[selectedDemoPreset].d2c.desc}
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setViewMode("workspace")}
                  className="mt-6 w-full py-2.5 bg-primary hover:bg-[#725ED1] text-white font-bold text-xs rounded-full shadow-md transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <span>이 공식으로 실제 상품 카피 생성하기</span>
                  <Zap className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          </section>

          {/* Three Channel Bento / AI Strategy Breakdown */}
          <section className="w-full py-16 bg-[#FAF9F6] px-6 sm:px-8 border-t border-b border-slate-200/50">
            <div className="max-w-5xl mx-auto space-y-10">
              
              <div className="text-center space-y-2">
                <span className="text-xs font-bold text-primary uppercase tracking-widest block font-display">Deep Engine Capabilities</span>
                <h2 className="text-xl sm:text-2xl font-bold text-[#1E1B4B] tracking-tight font-display">
                  오직 이커머스를 위해 훈련된 3대 맞춤식 알고리즘
                </h2>
                <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed font-semibold">
                  범용 멀티 챗봇과 비교를 불허하는 쇼핑 플랫폼 랭킹 메커니즘 전용 소스코드 로직 설계
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Coupang Block */}
                <div className="bg-white border border-slate-200/60 p-6 rounded-[2rem] shadow-sm space-y-4 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="w-10 h-10 bg-[#8570E6]/10 text-primary rounded-full flex items-center justify-center font-black text-sm">C</div>
                    <h3 className="text-sm font-bold text-[#1E1B4B] tracking-tight">쿠팡 인덱싱 부스트 공식</h3>
                    <p className="text-[11.5px] text-slate-500 leading-relaxed font-semibold">
                      쿠팡 유입 점수의 비밀인 모바일 영역 시인성 확보. [대괄호 키워드] 혜택 포맷팅과 최적 가치 수치 및 용량을 30~55글자 사이에 완벽 정렬해 노출 스코어를 극대화합니다.
                    </p>
                  </div>
                  <div className="text-[10px] text-primary bg-[#8570E6]/5 font-bold px-3 py-1 rounded-full w-fit uppercase font-mono">
                    30-50 Chars Strict Logic
                  </div>
                </div>

                {/* Smartstore Block */}
                <div className="bg-white border border-slate-200/60 p-6 rounded-[2rem] shadow-sm space-y-4 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="w-10 h-10 bg-[#10B981]/10 text-[#10B981] rounded-full flex items-center justify-center font-black text-sm">N</div>
                    <h3 className="text-sm font-bold text-[#1E1B4B] tracking-tight">네이버 Clean SEO 세이프가드</h3>
                    <p className="text-[11.5px] text-slate-500 leading-relaxed font-semibold">
                      네이버 스파이더 로봇은 남발되는 불필요 특수문자나 브랜드를 중복 기입하는 행위를 즉각 제재합니다. 20~30자 이내의 청정 제명 규칙을 강제 적용해 랭킹 감점 걱정을 원천 제거합니다.
                    </p>
                  </div>
                  <div className="text-[10px] text-emerald-600 bg-emerald-500/5 font-bold px-3 py-1 rounded-full w-fit uppercase font-mono">
                    No Special Char / SEO Clean Max
                  </div>
                </div>

                {/* D2C Block */}
                <div className="bg-white border border-slate-200/60 p-6 rounded-[2rem] shadow-sm space-y-4 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="w-10 h-10 bg-[#F25C7E]/10 text-[#F25C7E] rounded-full flex items-center justify-center font-black text-sm">D</div>
                    <h3 className="text-sm font-bold text-[#1E1B4B] tracking-tight">D2C 브랜드 가치 제고 포뮬러</h3>
                    <p className="text-[11.5px] text-slate-500 leading-relaxed font-semibold">
                      자사 쇼핑몰 전용 에디토리얼 브랜드 스토리. 타겟 고객의 일상적 고찰(공감)-의정(문제제시)-핵심원료(해결책)-CTA로 연결되는 4단계 명징 구조화를 구현해 객단가를 상승시킵니다.
                    </p>
                  </div>
                  <div className="text-[10px] text-rose-500 bg-rose-500/5 font-bold px-3 py-1 rounded-full w-fit uppercase font-mono">
                    4-Phase Narrative Grid
                  </div>
                </div>

              </div>

            </div>
          </section>

          {/* Interactive Compliance FAQ Accordion */}
          <section className="w-full py-16 px-6 max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-2">
              <span className="text-xs font-bold text-primary uppercase tracking-widest block font-display">Compliance and safety</span>
              <h2 className="text-xl font-bold text-[#1E1B4B] tracking-tight font-display">자주 묻는 질문 및 카피 안전성(심의) 안내</h2>
            </div>

            <div className="space-y-3 text-xs font-semibold text-slate-800 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 bg-white border border-slate-200/60 rounded-[1.8rem] space-y-2 shadow-sm">
                <h4 className="flex items-center gap-1.5 font-bold text-[#1E1B4B] text-[13px] border-b border-slate-100 pb-2">
                  <HelpCircle className="w-4 h-4 text-primary shrink-0" />
                  Q. 화장품 과대광고 법적 기준을 준수하나요?
                </h4>
                <p className="text-[11px] text-slate-500 leading-relaxed font-medium">
                  예. 본 AI 엔진은 효능의 절대적 표현("여드름 100% 영구 완치")을 필터링하도록 설계되었으며, 성분과 근거 수치를 중심으로 사실 소구할 수 있게 어조를 정밀 제어합니다. 또한 자가 진단 가이드라인을 동시 제공하므로 안전하게 카피를 유용하실 수 있습니다.
                </p>
              </div>

              <div className="p-5 bg-white border border-slate-200/60 rounded-[1.8rem] space-y-2 shadow-sm">
                <h4 className="flex items-center gap-1.5 font-bold text-[#1E1B4B] text-[13px] border-b border-slate-100 pb-2">
                  <HelpCircle className="w-4 h-4 text-primary shrink-0" />
                  Q. 생성된 카피가 마음에 안 들면 보정되나요?
                </h4>
                <p className="text-[11px] text-slate-500 leading-relaxed font-medium">
                  당연합니다. 생성 후 각 플랫폼 스튜디오 내부의 'AI 실시간 피드백 창'에 수정을 요청(예: "영어로 바꿔줘", "성분을 더 전문적으로 표현해줘")하시면 AI 엔진이 컨텍스트의 기존 흐름을 그대로 유지한 채 즉시 정량 튜닝을 실행합니다.
                </p>
              </div>
            </div>
            
            {/* CTA Final Call on Landing (Becomes a very soft glowing banner) */}
            <div className="pt-10 flex justify-center">
              <div className="bg-[#8570E6]/10 border border-[#8570E6]/25 rounded-[2.5rem] p-8 text-center space-y-4 max-w-lg w-full shadow-sm">
                <Sparkles className="w-7 h-7 text-primary mx-auto animate-bounce animate-duration-1000" />
                <h3 className="text-base font-bold text-[#1E1B4B] tracking-tight">마케터의 업무 시간을 90% 단축할 준비가 되셨나요?</h3>
                <p className="text-[11px] text-slate-500 max-w-sm mx-auto leading-relaxed font-semibold">
                  지금 입점 제품의 카테고리와 특장점만 가볍게 주입해 주세요. 채널별 최고 실적 복합 카피가 즉시 탄생합니다.
                </p>
                <button
                  type="button"
                  onClick={() => setViewMode("workspace")}
                  className="px-7 py-3 bg-primary hover:bg-[#725ED1] text-white font-bold text-xs rounded-full shadow-md cursor-pointer transition-all inline-flex items-center gap-1.5"
                >
                  <span>지금 무료로 카피 생성 시작하기 ⚡</span>
                </button>
              </div>
            </div>

          </section>

        </div>
      )}

      {/* VIEWPORT 2: THE LIVE ACTIVE INTERACTIVE WORKSPACE (HIGH TYPOGRAPHY SAAS DESIGNS) */}
      {viewMode === "workspace" && (
        <main className="flex-1 w-full max-w-7xl mx-auto p-4 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fade-in">
          
          {/* Left Area (Product Context Inputs - Span 5) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* SaaS Banner Alerts */}
            {globalError && (
              <div id="global-error-card" className="bg-rose-50 border border-rose-200 p-4 flex items-start gap-3 rounded-2xl shadow-sm">
                <AlertOctagon className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                <div className="text-xs text-rose-900 space-y-1 font-medium">
                  <p className="font-bold tracking-wide uppercase text-rose-700">시스템 연산 에러 경고</p>
                  <p className="break-all whitespace-pre-wrap">{globalError}</p>
                  <p className="text-[10px] text-rose-450 mt-1">프로젝트 AI Studio Secrets 탭에서 GEMINI_API_KEY 환경변수 주입을 최종 점검해 주세요.</p>
                </div>
              </div>
            )}

            {/* Success Banner */}
            {successMessage && (
              <div id="global-success-card" className="bg-emerald-50 border border-emerald-100 p-4 flex items-center gap-2.5 rounded-2xl shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 animate-bounce" />
                <span className="text-xs font-bold text-emerald-900 tracking-tight">{successMessage}</span>
              </div>
            )}

            {/* 1-Click Multi Platform Master trigger bar (Styled as the glowing highlight yellow practices card) */}
            <div className="bg-[#ECC440] text-[#1E1B4B] p-5 rounded-[2rem] shadow-sm space-y-3.5 border border-[#ECC440]/30">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-primary shrink-0 animate-pulse" />
                  <span className="text-xs font-bold uppercase tracking-wider font-display">Multi-channel All in one click</span>
                </div>
                <span className="text-[9px] bg-white/40 text-[#1E1B4B] border border-white/40 px-2.5 py-0.5 rounded-full font-extrabold uppercase font-mono">Stream Parallel</span>
              </div>
              <p className="text-[11px] text-[#1E1B4B]/80 leading-relaxed font-semibold">
                특장점을 가득 작성한 뒤 아래 버튼을 클릭하면 쿠팡, 스마트스토어, D2C 자사몰 카피 세 탭을 동시에 한 번에 일괄 생성합니다.
              </p>
              
              <button
                id="btn-generate-all-workspace"
                onClick={generateAllChannels}
                disabled={loadingMap.all || productInput.features.length === 0}
                className="w-full bg-white hover:bg-slate-50 text-[#1E1B4B] py-3 px-4 text-xs font-black rounded-full shadow-md transition-all active:translate-y-0.5 disabled:opacity-40 flex items-center justify-center gap-1.5 cursor-pointer border border-slate-200/30"
              >
                {loadingMap.all ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-primary border-t-transparent rounded-full animate-spin"></span>
                    <span>동시 병렬 크롤링 연산 중 (최대 6초소요)...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5 text-primary" />
                    <span>3개 쇼핑 채널 카피 일괄 자동 생성하기</span>
                  </>
                )}
              </button>
            </div>

            {/* Core input form */}
            <ProductForm
              input={productInput}
              onChange={(updated) => setProductInput(updated)}
              onReset={handleReset}
            />

            {/* Subtle floating link to SEO Tool */}
            <div className="p-4.5 bg-indigo-50/45 border border-indigo-100 rounded-2xl flex items-center justify-between text-xs text-slate-700">
              <div className="space-y-0.5">
                <p className="font-bold text-slate-800">혹시 기작성된 상품명이 있으신가요?</p>
                <p className="text-[10.5px] text-slate-450 font-medium">네이버 및 쿠팡 SEO 기준에 적합한지 자진 진단해보세요.</p>
              </div>
              <button
                onClick={() => setViewMode("compliance")}
                className="p-1 px-3 bg-white hover:bg-slate-50 border border-slate-200 rounded-full text-[10px] font-bold text-indigo-700 transition"
              >
                진단기 ⚡
              </button>
            </div>

          </div>

          {/* Right Area (SaaS Interactive Preview Tab Panels - Span 7 - Styled as premium smartphone structure) */}
          <div className="lg:col-span-7 bg-white border border-slate-200/60 rounded-[2.2rem] shadow-sm flex flex-col min-h-[560px] overflow-hidden">
            
            {/* Visual Interactive Studio Header Tab selector (clean off-white banner as in reference guides page) */}
            <div className="bg-[#FAF9F6] border-b border-slate-200/65 px-4 py-3 flex flex-wrap gap-1.5 items-center justify-start">
              <button
                id="tab-coupang-select"
                onClick={() => setActiveTab("coupang")}
                className={`px-4 py-2 text-xs font-bold transition-all flex items-center gap-1.5 rounded-full cursor-pointer ${
                  activeTab === "coupang"
                    ? "bg-primary text-white shadow-md shadow-[#8570E6]/15"
                    : "text-slate-500 hover:text-slate-800 hover:bg-slate-100"
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${activeTab === "coupang" ? "bg-white animate-pulse" : "bg-blue-500"}`}></span>
                <span>쿠팡 최적화식</span>
              </button>
              <button
                id="tab-smartstore-select"
                onClick={() => setActiveTab("smartstore")}
                className={`px-4 py-2 text-xs font-bold transition-all flex items-center gap-1.5 rounded-full cursor-pointer ${
                  activeTab === "smartstore"
                    ? "bg-primary text-white shadow-md shadow-[#8570E6]/15"
                    : "text-slate-500 hover:text-slate-800 hover:bg-slate-100"
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${activeTab === "smartstore" ? "bg-white animate-pulse" : "bg-emerald-500"}`}></span>
                <span>네이버 Clean SEO</span>
              </button>
              <button
                id="tab-d2c-select"
                onClick={() => setActiveTab("d2c")}
                className={`px-4 py-2 text-xs font-bold transition-all flex items-center gap-1.5 rounded-full cursor-pointer ${
                  activeTab === "d2c"
                    ? "bg-primary text-white shadow-md shadow-[#8570E6]/15"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${activeTab === "d2c" ? "bg-white animate-pulse" : "bg-rose-500"}`}></span>
                <span>D2C 감성 스토리</span>
              </button>
              <button
                id="tab-guides-select"
                onClick={() => setActiveTab("guides")}
                className={`px-4 py-2 text-[10.5px] font-extrabold tracking-wider transition-all ml-auto rounded-full cursor-pointer ${
                  activeTab === "guides"
                    ? "bg-[#F25C7E] text-white shadow-md shadow-[#F25C7E]/15"
                    : "text-[#F25C7E]"
                }`}
              >
                SEO RULES 💡
              </button>
            </div>

            {/* Active Output Studio Viewport */}
            <div className="p-6 flex-1 bg-[#F8F7F4]/35">
              {activeTab === "coupang" && (
                <CoupangPreview
                  data={coupangData}
                  loading={loadingMap.coupang}
                  onGenerate={generateCoupang}
                  onRefine={refineCoupang}
                  refining={refiningMap.coupang}
                  productInput={productInput}
                />
              )}

              {activeTab === "smartstore" && (
                <SmartstorePreview
                  data={smartstoreData}
                  loading={loadingMap.smartstore}
                  onGenerate={generateSmartstore}
                  onRefine={refineSmartstore}
                  refining={refiningMap.smartstore}
                  productInput={productInput}
                />
              )}

              {activeTab === "d2c" && (
                <D2CPreview
                  data={d2cData}
                  loading={loadingMap.d2c}
                  onGenerate={generateD2C}
                  onRefine={refineD2C}
                  refining={refiningMap.d2c}
                  productInput={productInput}
                />
              )}

              {activeTab === "guides" && (
                <div id="guides-tab" className="bg-white border border-slate-200/60 p-5 rounded-2xl space-y-4 shadow-sm">
                  <h4 className="text-xs font-bold tracking-wider text-slate-800 border-b border-slate-100 pb-2">정식 이커머스 입점 요령 & SEO 가중치 가이드</h4>
                  
                  <div className="text-xs text-slate-600 space-y-3.5 leading-relaxed font-semibold">
                    <div className="bg-[#FAF9F6] p-3.5 border-l-4 border-blue-500 rounded-r-xl">
                      <span className="font-bold text-[#1E1B4B] block mb-1">01. 쿠팡 최적 검색 노출 조건:</span>
                      <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
                        쿠팡은 유입 검색 토큰 가중치 알고리즘을 사용하므로, 상품명에 실제 소비자의 연상 단어들을 중첩 기입하되 중복 단어가 없어야 검색 품질지수 최고값을 보유합니다. (권장 범위 30~50글자)
                      </p>
                    </div>

                    <div className="bg-[#FAF9F6] p-3.5 border-l-4 border-emerald-500 rounded-r-xl">
                      <span className="font-bold text-[#1E1B4B] block mb-1">02. 네이버 스마트스토어 패널티 감점 방지:</span>
                      <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
                        미사여구 나열이나 의미 없는 기호(특수 문자), 동일 브랜드 단어 3회 이상 주입 시, 스파이더 필터 등급에서 자동으로 '스팸성 나열'로 강제 분류되어 뷰포트 하위로 밀려납니다. 20~30자의 정갈한 띄어쓰기가 최고의 상단 유치 지표입니다.
                      </p>
                    </div>

                    <div className="bg-[#FAF9F6] p-3.5 border-l-4 border-rose-500 rounded-r-xl">
                      <span className="font-bold text-[#1E1B4B] block mb-1">03. D2C 자사몰 4단계 심리 연쇄 소구점:</span>
                      <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
                        유통사 플랫폼과 틀리게 자사몰은 오직 스토리 감성의 흐름이 구매 전도를 좌우합니다. (1) 타겟 고민 공감 → (2) 근본 의혹/문제 제시 → (3) 성분 기반 차별 솔루션 제시 → (4) 소망 촉구를 통한 긴밀 수식 연출이 매출을 리드합니다.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Footer Credits */}
            <div className="p-5 bg-[#FAF9F6] mt-auto text-[10px] text-slate-450 font-mono tracking-wider flex flex-col sm:flex-row justify-between items-center px-6 border-t border-slate-200/50">
              <span>ⓒ COPYFLOW COMMERCE AI SUITE V2.1</span>
              <span>DYNAMIC MULTI-GRID SYSTEM ACTIVE</span>
            </div>

          </div>
        </main>
      )}

      {/* VIEWPORT 3: THE COMPLIANCE AUDITOR (VALUABLE INTERACTIVE SaaS UTILITY FOR CONVERT EXCITEMENT) */}
      {viewMode === "compliance" && (
        <div className="flex-1 w-full max-w-4xl mx-auto p-4 sm:p-8 space-y-6 animate-fade-in">
          
          <div className="bg-white border border-slate-200/60 rounded-[2rem] p-6 shadow-sm space-y-3">
            <div className="flex items-center gap-2 text-primary">
              <Laptop className="w-5 h-5 text-primary" />
              <span className="text-xs font-bold tracking-widest uppercase text-slate-450">Self Compliance Diagnostic Engine</span>
            </div>
            <h2 className="text-xl font-bold text-[#1E1B4B] tracking-tight font-display">
              네이버 및 쿠팡 SEO 상품명 실시간 클린 자가 검진기
            </h2>
            <p className="text-xs text-slate-500 leading-relaxed font-semibold">
              본인이 작성했거나 기제출한 상품명을 아래 검색 가동 진단 영역에 입력하면, AI 알고리즘 스파이더 검수 등급과 감전 요인 위험성을 즉시 자동 판명합니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            
            {/* Control Left Paste Side (Span 7) */}
            <div className="md:col-span-12 lg:col-span-7 bg-white border border-slate-200/60 rounded-[2rem] p-6 shadow-sm space-y-4">
              <label className="block text-xs font-bold text-[#1E1B4B] tracking-tight">검사할 상품명을 입력(또는 붙여넣기) 해주세요</label>
              
              <div className="space-y-2">
                <input
                   id="compliance-test-input"
                   type="text"
                   className="w-full text-xs font-bold border border-slate-200 focus:border-primary focus:ring-2 focus:ring-[#8570E6]/10 rounded-full p-4.5 focus:outline-none transition-all placeholder:text-slate-400 bg-[#FAF9F6]/80 text-[#1E1B4B] font-sans"
                   value={auditText}
                   onChange={(e) => {
                     setAuditText(e.target.value);
                     setAudited(true);
                   }}
                   placeholder="예: [초특가 대박 할인!!] 저자극 약산성 시카 진정 폼클렌저 대용량 2SET"
                />
                
                <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono px-2">
                  <span>실시간 유효 감지 수: <strong className="text-primary">{auditLen}자</strong></span>
                  <span>{auditHasSpecialChar ? "🚨 특수문자 전면 탐지됨" : "✓ 특수문자 청정 구역"}</span>
                </div>
              </div>

              {!audited && (
                <div className="p-10 border border-dashed border-slate-200 rounded-[1.8rem] text-center text-xs text-slate-400 font-semibold bg-slate-50/20">
                  글자나 수식을 채워넣으시면 실시간 플랫폼별 스파이더 매칭 시뮬레이터가 기동합니다.
                </div>
              )}

              {audited && (
                <div className="space-y-4 animate-fade-in pt-2">
                  
                  {/* Naver SmartStore Metric Assessment */}
                  <div className="p-5 bg-[#FAF9F6] border border-slate-200/60 rounded-[1.8rem] space-y-3.5 shadow-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-[10.5px] font-extrabold text-[#10B981] uppercase tracking-wide flex items-center gap-1.5 font-display">
                        <span className="w-1.5 h-1.5 bg-[#10B981] rounded-full"></span>
                        NAVER CLEAN SEO ASSESSMENT
                      </span>
                      <span className={`text-[9px] px-2.5 py-1 rounded-full font-bold ${
                        (auditLen >= 20 && auditLen <= 30) && !auditHasSpecialChar
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "bg-rose-50 text-rose-600 border border-rose-100"
                      }`}>
                        {(auditLen >= 20 && auditLen <= 30) && !auditHasSpecialChar ? "이상없음 (최우수)" : "검토 권장 (SEO 벌점 누적 우려)"}
                      </span>
                    </div>

                    <div className="text-[11px] space-y-1 text-[#1E1B4B] font-semibold">
                      
                      {/* Criteria 1: Length */}
                      <div className="flex items-center justify-between py-1.5 border-b border-slate-200/50">
                        <span>공백 포함 자릿수 (20~30자 권장):</span>
                        <span className={`font-black font-mono ${auditLen >= 20 && auditLen <= 30 ? "text-emerald-600" : "text-[#F25C7E]"}`}>
                          {auditLen}자 ({auditLen >= 20 && auditLen <= 30 ? "적합" : (auditLen > 30 ? "글자수 과도 초과" : "글자수 소폭 부족")})
                        </span>
                      </div>

                      {/* Criteria 2: Special Chars */}
                      <div className="flex items-center justify-between py-1.5 border-b border-slate-200/50">
                        <span>특수문자 및 유해 기호 미검출 가이드:</span>
                        <span className={`font-black ${!auditHasSpecialChar ? "text-emerald-600" : "text-[#F25C7E]"}`}>
                          {auditHasSpecialChar ? "검출 경보 (유해)" : "이상 무 (깨끗함)"}
                        </span>
                      </div>
                    </div>

                    <p className="text-[10.5px] text-slate-450 leading-relaxed font-semibold">
                      ※ 네이버 SEO 가이드라인에 의거해 상품명 뒤에 감탄사나 무질서한 특수기호를 적재 시 검색 수집 스파이더에서 누적 피드백 점수 차감 대상으로 전락합니다.
                    </p>
                  </div>

                  {/* Coupang Metric Assessment */}
                  <div className="p-5 bg-[#FAF9F6] border border-slate-200/60 rounded-[1.8rem] space-y-3.5 shadow-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-[10.5px] font-extrabold text-[#007AFF] uppercase tracking-wide flex items-center gap-1.5 font-display">
                        <span className="w-1.5 h-1.5 bg-[#007AFF] rounded-full"></span>
                        COUPANG ALGORITHM ASSESSMENT
                      </span>
                      <span className={`text-[9px] px-2.5 py-1 rounded-full font-bold ${
                        (auditLen >= 30 && auditLen <= 50)
                          ? "bg-blue-50 text-blue-700 border border-blue-200"
                          : "bg-amber-50 text-amber-700 border border-amber-200"
                      }`}>
                        {(auditLen >= 30 && auditLen <= 50) ? "인덱스 적율 최고조" : "노출 밀도 수정 가망성"}
                      </span>
                    </div>

                    <div className="text-[11px] space-y-1 text-[#1E1B4B] font-semibold">
                      
                      {/* Criteria 1: Length */}
                      <div className="flex items-center justify-between py-1.5 border-b border-slate-200/50">
                        <span>유사어 인덱스 밀집 자릿수 (30~50자 권장):</span>
                        <span className={`font-black font-mono ${auditLen >= 30 && auditLen <= 50 ? "text-blue-600" : "text-[#ECC440]"}`}>
                          {auditLen}자 ({auditLen >= 30 && auditLen <= 50 ? "인덱싱 고효율" : (auditLen > 50 ? "글자수 무제한 나열형 우려" : "풍성함 부족")})
                        </span>
                      </div>

                      {/* Criteria 2: Bracket brackets */}
                      <div className="flex items-center justify-between py-1.5 border-b border-slate-200/50">
                        <span>직관 이점용 대괄호 [키워드] 배치 여부:</span>
                        <span className={`font-black ${auditHasBracket ? "text-blue-600" : "text-amber-600"}`}>
                          {auditHasBracket ? "검출 성공 (유저 전달 최적)" : "미배치 (대괄호 삽입 권장)"}
                        </span>
                      </div>
                    </div>

                    <p className="text-[10.5px] text-slate-450 leading-relaxed font-semibold">
                      ※ 쿠팡은 단순 간결성보다 소비자의 모바일 화면 속 상품 리스트 가시성에 더 우선 순위를 둡니다. 중복은 없되 제품 핵심 강점을 대괄호에 엮어 표현하십시오.
                    </p>
                  </div>

                </div>
              )}

            </div>

            {/* Explaining Sidebar Right (Span 5) */}
            <div className="md:col-span-12 lg:col-span-5 space-y-6">
              <HelpGuides />
            </div>

          </div>

        </div>
      )}

      {/* Dynamic Cosmetic compliance notice sticky banner */}
      <div className="w-full bg-[#1E1B4B] border-t border-indigo-950 py-3.5 px-4 text-center text-slate-300 text-xs flex flex-col sm:flex-row items-center justify-center gap-3">
        <ShieldAlert className="w-4 h-4 text-rose-400 animate-pulse shrink-0" />
        <span className="font-bold">
          대한민국 식품의약품안전처 화장품 광고 심의 제약 완벽 호환 시스템 장착
        </span>
        <button
          onClick={() => {
            setViewMode("compliance");
            setAuditText("여드름 모공 피부 트러블 100% 영구 해결 여신 폼클렌저");
            setAudited(true);
          }}
          className="px-4 py-1.5 bg-white hover:bg-slate-150 text-[#1E1B4B] font-black text-[10px] rounded-full shadow-md transition cursor-pointer"
        >
          가이드 예외 사례 분석하기 ➔
        </button>
      </div>

    </div>
  );
}

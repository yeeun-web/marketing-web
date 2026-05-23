import React, { useState } from "react";
import { Copy, Check, MessageSquare, Sparkles, AlertTriangle, Activity } from "lucide-react";
import { SmartstoreOutput, ProductInput } from "../types";

interface SmartstorePreviewProps {
  data: SmartstoreOutput | null;
  loading: boolean;
  onGenerate: () => void;
  onRefine: (feedback: string) => Promise<void>;
  refining: boolean;
  productInput: ProductInput;
}

export default function SmartstorePreview({
  data,
  loading,
  onGenerate,
  onRefine,
  refining,
  productInput,
}: SmartstorePreviewProps) {
  const [feedbackText, setFeedbackText] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const triggerCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const handleRefineSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = feedbackText.trim();
    if (!clean) return;
    onRefine(clean);
    setFeedbackText("");
  };

  const selectSuggestedFeedback = (txt: string) => {
    setFeedbackText(txt);
  };

  const copyAll = () => {
    if (!data) return;
    const nameSection = "=== [추천 상품명] ===\n" + data.names.map((n, i) => `${i + 1}. ${n}`).join("\n");
    const spSection = "=== [라이프스타일 셀링포인트] ===\n" + data.sellingPoints.map((sp, idx) => `${idx + 1}. ${sp}`).join("\n");
    triggerCopy(`${nameSection}\n\n${spSection}`, "all_smartstore");
  };

  // Helper function to test if there are special characters forbidden in standard SEO
  const hasForbiddenElements = (name: string): boolean => {
    const forbiddenPattern = /[!@#$%^&*()_+={}\[\]|\\:;"'<,>?]/g;
    return forbiddenPattern.test(name);
  };

  return (
    <div id="smartstore-panel" className="space-y-6">
      {/* Platform Meta Info */}
      <div className="bg-gradient-to-r from-emerald-50/50 to-teal-50/10 border border-emerald-100 rounded-2xl p-4 flex gap-3.5 shadow-sm">
        <div className="p-2 bg-emerald-100 text-emerald-600 rounded-xl shrink-0 h-fit">
          <Activity className="w-4.5 h-4.5" />
        </div>
        <div className="text-xs text-slate-700 space-y-1.5 leading-relaxed">
          <p className="font-bold uppercase tracking-wider text-emerald-600 font-sans">Naver SmartStore Clean SEO 최적 설계</p>
          <p className="font-medium text-slate-500 text-[11px]">
            네이버 쇼핑 알고리즘은 불필요하거나 반복되는 키워드 나열을 엄격히 규제하며 감점 점수를 매깁니다. <strong className="text-slate-800 font-semibold">[공백 포함 20자 ~ 30자 이내]</strong>의 명확하고 군더더기 없는 수식이 최적 노출을 유도합니다.
          </p>
          <p className="font-medium text-slate-500 text-[11px]">
            정부 및 플랫폼 정책상 특수기호, 번잡한 단어 반복, 영명 중첩은 피하고 <strong className="text-slate-800 font-semibold">정화되고 가독성 높은 감성 라이프스타일 톤</strong>을 유지하십시오.
          </p>
        </div>
      </div>

      {!data && !loading && (
        <div id="smartstore-empty-state" className="border border-dashed border-slate-200 rounded-2xl p-10 text-center space-y-5 bg-white/50 backdrop-blur-sm shadow-sm transition-all duration-300">
          <div className="inline-flex items-center justify-center p-3.5 bg-emerald-50 text-emerald-600 rounded-full">
            <Sparkles className="w-5.5 h-5.5 animate-pulse" />
          </div>
          <div className="space-y-1.5">
            <h3 className="font-bold text-slate-800 text-xs uppercase tracking-widest">SmartStore SEO Engine Ready</h3>
            <p className="text-xs text-slate-450 max-w-sm mx-auto leading-relaxed">
              네이버 AI 필터 및 중복 감점 방지 검사 기능이 내장된 클린 최적화 카피라이팅 데이터를 산출합니다.
            </p>
          </div>
          <button
            id="btn-generate-smartstore"
            onClick={onGenerate}
            disabled={productInput.features.length === 0}
            className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-xl shadow-md cursor-pointer transition-all disabled:opacity-40"
          >
            스마트스토어 클린 SEO 생성하기
          </button>
        </div>
      )}

      {loading && (
        <div id="smartstore-loading" className="border border-slate-100 rounded-2xl p-12 text-center space-y-4 bg-white shadow-sm">
          <div className="flex justify-center">
            <div className="w-9 h-9 border-3 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
          <p className="text-xs font-bold text-slate-800">네이버 검색 알고리즘 노출 토큰 마이닝 중...</p>
          <p className="text-[10px] text-slate-400 font-mono tracking-wider">STRIPING FORBIDDEN TOKENS & CALCULATING 20-30 CHAR LIMITS</p>
        </div>
      )}

      {data && !loading && (
        <div id="smartstore-result-card" className="space-y-5 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
          {/* Header Action */}
          <div className="flex justify-between items-center border-b border-slate-100 pb-3">
            <span className="text-xs font-bold text-emerald-600 flex items-center gap-1.5 tracking-wide">
              <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
              SMARTSTORE SEO AI COPY
            </span>
            <button
              id="btn-copy-all-smartstore"
              onClick={copyAll}
              className="flex items-center gap-1.5 text-[11px] font-bold text-slate-600 bg-slate-50 hover:bg-slate-100 border border-slate-200 py-1.5 px-3 rounded-lg transition-all cursor-pointer"
            >
              {copiedId === "all_smartstore" ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700 font-semibold">복사 완료!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>전체 복사</span>
                </>
              )}
            </button>
          </div>

          {/* 1. 상품명 리스트 */}
          <div id="smartstore-names-section" className="space-y-3">
            <div className="flex justify-between items-end">
              <h4 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">네이버 클린 SEO 적합 상품명 (20~30자 최적 타겟)</h4>
              <span className="text-[10px] text-slate-400 font-mono">SEO Audit Sensor</span>
            </div>

            <div className="space-y-2.5">
              {data.names.map((name, i) => {
                const charLen = name.length;
                const isAcceptable = charLen >= 20 && charLen <= 30;
                const hasForbidden = hasForbiddenElements(name);

                return (
                  <div
                    key={i}
                    className={`flex items-start gap-3 p-3.5 border rounded-xl transition-all bg-slate-50/40 hover:bg-slate-50 ${
                      isAcceptable && !hasForbidden ? "border-slate-150" : "border-rose-200 bg-rose-50/5"
                    }`}
                  >
                    <span className="text-xs font-black text-slate-400 shrink-0 mt-0.5">{i + 1}</span>
                    
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-slate-800 break-all select-all leading-relaxed font-sans">{name}</p>
                      
                      <div className="flex flex-wrap items-center gap-2 mt-2">
                        <span className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded-lg ${
                          isAcceptable 
                            ? "bg-emerald-50 text-emerald-600 border border-emerald-100" 
                            : "bg-amber-50 text-amber-700 border border-amber-100"
                        }`}>
                          {charLen}자 {isAcceptable ? "검증 완료 (안전)" : "범위 불일치 (20~30자 최적)"}
                        </span>

                        {hasForbidden && (
                          <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 bg-rose-50 text-rose-600 border border-rose-100 rounded-lg flex items-center gap-1">
                            <AlertTriangle className="w-3 h-3 text-rose-500" /> 특수문자 위험요소 감지 (네이버 노출 제재 유의)
                          </span>
                        )}
                      </div>
                    </div>

                    <button
                      id={`btn-copy-smartstore-name-${i}`}
                      onClick={() => triggerCopy(name, `ssname_${i}`)}
                      className="p-2 border border-slate-200 bg-white hover:bg-slate-50 text-slate-500 hover:text-indigo-600 rounded-lg transition-colors shrink-0 cursor-pointer shadow-sm"
                      title="Name Copy"
                    >
                      {copiedId === `ssname_${i}` ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 2. 라이프스타일 셀링포인트 */}
          <div id="smartstore-sellingpoints-section" className="space-y-3 pt-4 border-t border-slate-100">
            <h4 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">라이프스타일 공감 극대화 문구</h4>
            
            <div className="grid grid-cols-1 gap-2.5">
              {data.sellingPoints.map((sp, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-3.5 bg-emerald-50/10 border border-emerald-100/60 rounded-xl">
                  <div className="flex-1">
                    <span className="text-[9px] bg-emerald-500 text-white font-extrabold px-1.5 py-0.5 rounded-md font-mono block w-fit mb-1.5">
                      LIFESTYLE 0{idx + 1}
                    </span>
                    <p className="text-xs text-slate-600 leading-relaxed font-semibold">"{sp}"</p>
                  </div>

                  <button
                    id={`btn-copy-smartstore-sp-${idx}`}
                    onClick={() => triggerCopy(sp, `sssp_${idx}`)}
                    className="p-1.5 border border-emerald-100 bg-white hover:bg-emerald-50/50 text-emerald-600 rounded-lg transition-colors shrink-0 mt-0.5 cursor-pointer shadow-sm"
                    title="Copy Point"
                  >
                    {copiedId === `sssp_${idx}` ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* 3. AI 카피 미세 튜닝 */}
          <div id="smartstore-refine-box" className="pt-4 border-t border-slate-100 space-y-3">
            <div className="flex items-center gap-1.5">
              <MessageSquare className="w-4 h-4 text-emerald-600" />
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">AI 카피 실시간 커스텀 피드백 보정</label>
            </div>

            {/* Quick Presets */}
            <div className="flex flex-wrap gap-1.5">
              {["저자극 안심 테스트 강조 추가", "솔직하고 진정성 넘치는 어휘로", "선물용 무드 패키징 부각", "직관적 체감 기능 위주로 보정"].map((tag, tIdx) => (
                <button
                  key={tIdx}
                  type="button"
                  onClick={() => selectSuggestedFeedback(tag)}
                  className="text-[10px] font-semibold border border-slate-200/80 text-slate-600 bg-slate-50 hover:bg-slate-100 hover:text-slate-800 rounded-lg py-1 px-2.5 transition-all cursor-pointer"
                >
                  #{tag}
                </button>
              ))}
            </div>

            <form onSubmit={handleRefineSubmit} className="flex gap-2Text-xs">
              <input
                id="smartstore-feedback-input"
                type="text"
                className="flex-1 text-xs border border-slate-200 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100 rounded-xl p-2.5 focus:outline-none transition-all placeholder:text-slate-450 bg-slate-50/50 text-slate-800"
                value={feedbackText}
                onChange={(e) => setFeedbackText(e.target.value)}
                placeholder="예: '임상 수치나 함량을 조금 더 가시적으로 상품명과 매칭해줘'"
                disabled={refining}
              />
              <button
                id="btn-refine-smartstore"
                type="submit"
                disabled={refining || !feedbackText.trim()}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl text-xs transition-all cursor-pointer disabled:opacity-45 shrink-0"
              >
                {refining ? (
                  <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin block"></span>
                ) : (
                  <span>REFINE</span>
                )}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

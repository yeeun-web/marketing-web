import React, { useState } from "react";
import { Copy, Check, MessageSquare, Sparkles, HelpCircle, Activity, BookmarkCheck } from "lucide-react";
import { CoupangOutput, ProductInput } from "../types";

interface CoupangPreviewProps {
  data: CoupangOutput | null;
  loading: boolean;
  onGenerate: () => void;
  onRefine: (feedback: string) => Promise<void>;
  refining: boolean;
  productInput: ProductInput;
}

export default function CoupangPreview({
  data,
  loading,
  onGenerate,
  onRefine,
  refining,
  productInput,
}: CoupangPreviewProps) {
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
    const spSection = "=== [핵심 셀링포인트] ===\n" + data.sellingPoints.map((sp) => `[${sp.keyword}] ${sp.text}`).join("\n");
    triggerCopy(`${nameSection}\n\n${spSection}`, "all_coupang");
  };

  return (
    <div id="coupang-panel" className="space-y-6">
      {/* Platform Meta Info */}
      <div className="bg-gradient-to-r from-blue-50/50 to-indigo-50/20 border border-blue-100 rounded-2xl p-4 flex gap-3.5 shadow-sm">
        <div className="p-2 bg-blue-100 text-blue-600 rounded-xl shrink-0 h-fit">
          <Activity className="w-4.5 h-4.5" />
        </div>
        <div className="text-xs text-slate-700 space-y-1.5 leading-relaxed">
          <p className="font-bold uppercase tracking-wider text-blue-600 font-sans">쿠팡 검색알고리즘 매칭 극대화</p>
          <p className="font-medium text-slate-500 text-[11px]">
            쿠팡 상단 노출은 검색 유입에 필수적인 연계 유사 단어 및 상세 혜택 중첩 배치가 결정합니다. <strong className="text-slate-800 font-semibold">[30자 ~ 50자 범위]</strong>의 고밀도 상품명이 가장 경쟁력이 강합니다.
          </p>
          <p className="font-medium text-slate-500 text-[11px]">
            추상적인 미사여구보다 즉각 인지할 수 있는 핵심 이점과 용량을 대괄호 <strong className="text-slate-800 font-semibold">[키워드] 수식어</strong> 구조로 전달하는 것이 유입 전환의 핵심입니다.
          </p>
        </div>
      </div>

      {!data && !loading && (
        <div id="coupang-empty-state" className="border border-dashed border-slate-200 rounded-2xl p-10 text-center space-y-5 bg-white/50 backdrop-blur-sm shadow-sm transition-all duration-300">
          <div className="inline-flex items-center justify-center p-3.5 bg-blue-50 text-blue-600 rounded-full">
            <Sparkles className="w-5.5 h-5.5 animate-pulse" />
          </div>
          <div className="space-y-1.5">
            <h3 className="font-bold text-slate-800 text-xs uppercase tracking-widest">Coupang Engine Ready</h3>
            <p className="text-xs text-slate-450 max-w-sm mx-auto leading-relaxed">
              쿠팡 전용 키워드 배치 로직과 글자수 실시간 검증 센서가 장착된 고유 수식을 연산합니다.
            </p>
          </div>
          <button
            id="btn-generate-coupang"
            onClick={onGenerate}
            disabled={productInput.features.length === 0}
            className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl shadow-md cursor-pointer transition-all disabled:opacity-40"
          >
            쿠팡 최적화 카피 생성하기
          </button>
        </div>
      )}

      {loading && (
        <div id="coupang-loading" className="border border-slate-100 rounded-2xl p-12 text-center space-y-4 bg-white shadow-sm">
          <div className="flex justify-center">
            <div className="w-9 h-9 border-3 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
          <p className="text-xs font-bold text-slate-800">쿠팡 알고리즘 크롤러 및 토큰 빈도수 연산 중...</p>
          <p className="text-[10px] text-slate-400 font-mono tracking-wider">CALCULATING KEYWORD FREQUENCY & LENGTH BOUNDRIES</p>
        </div>
      )}

      {data && !loading && (
        <div id="coupang-result-card" className="space-y-5 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
          {/* Header Action */}
          <div className="flex justify-between items-center border-b border-slate-100 pb-3">
            <span className="text-xs font-bold text-blue-600 flex items-center gap-1.5 tracking-wide">
              <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
              COUPANG OPTIMIZED AI COPY
            </span>
            <button
              id="btn-copy-all-coupang"
              onClick={copyAll}
              className="flex items-center gap-1.5 text-[11px] font-bold text-slate-600 bg-slate-50 hover:bg-slate-100 border border-slate-200 py-1.5 px-3 rounded-lg transition-all cursor-pointer"
            >
              {copiedId === "all_coupang" ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">복사 완료!</span>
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
          <div id="coupang-names-section" className="space-y-3">
            <div className="flex justify-between items-end">
              <h4 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">추천 쿠팡 매칭용 상품명 (30~50자 수치 타겟)</h4>
              <span className="text-[10px] text-slate-400 font-mono">Character Check Sensor</span>
            </div>

            <div className="space-y-2.5">
              {data.names.map((name, i) => {
                const charLen = name.length;
                const isAcceptable = charLen >= 30 && charLen <= 50;
                return (
                  <div
                    key={i}
                    className={`flex items-start gap-3 p-3.5 border rounded-xl transition-all bg-slate-50/40 hover:bg-slate-50 ${
                      isAcceptable ? "border-slate-150" : "border-amber-200/80 bg-amber-50/10"
                    }`}
                  >
                    <span className="text-xs font-black text-slate-400 shrink-0 mt-0.5">{i + 1}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-slate-800 break-all select-all leading-relaxed font-sans">{name}</p>
                      
                      {/* Character Count Validation Gauge */}
                      <div className="flex items-center gap-3 mt-2">
                        <span className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded-lg ${
                          isAcceptable 
                            ? "bg-emerald-50 text-emerald-600 border border-emerald-100" 
                            : "bg-amber-50 text-amber-700 border border-amber-100"
                        }`}>
                          {charLen}자 {isAcceptable ? "검증 완료" : "초과/우려 (30~50자 권장)"}
                        </span>
                        
                        <div className="flex-1 h-1.5 bg-slate-150 rounded-full overflow-hidden max-w-[120px]">
                          <div 
                            className={`h-full rounded-full transition-all duration-500 ${isAcceptable ? "bg-emerald-500" : "bg-amber-500"}`}
                            style={{ width: `${Math.min((charLen / 50) * 100, 100)}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>

                    <button
                      id={`btn-copy-coupang-name-${i}`}
                      onClick={() => triggerCopy(name, `cpname_${i}`)}
                      className="p-2 border border-slate-200 bg-white hover:bg-slate-50 text-slate-500 hover:text-indigo-600 rounded-lg transition-colors shrink-0 cursor-pointer shadow-sm"
                      title="Name Copy"
                    >
                      {copiedId === `cpname_${i}` ? (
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

          {/* 2. 직관적 셀링포인트 */}
          <div id="coupang-sellingpoints-section" className="space-y-3 pt-4 border-t border-slate-100">
            <h4 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">대괄호 수식 키워드 기반 셀링 혜택 포인트</h4>
            
            <div className="grid grid-cols-1 gap-2.5">
              {data.sellingPoints.map((sp, idx) => {
                const combinedSp = `[${sp.keyword}] ${sp.text}`;
                return (
                  <div key={idx} className="flex items-start gap-2.5 p-3.5 bg-blue-50/15 border border-blue-100/60 rounded-xl">
                    <div className="flex-1">
                      <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                        <span className="text-[9px] bg-blue-500 text-white font-extrabold px-1.5 py-0.5 rounded-md font-mono">
                          POINT 0{idx + 1}
                        </span>
                        <span className="text-xs font-bold text-blue-900">
                          [{sp.keyword}]
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed font-semibold">{sp.text}</p>
                    </div>

                    <button
                      id={`btn-copy-coupang-sp-${idx}`}
                      onClick={() => triggerCopy(combinedSp, `cpsp_${idx}`)}
                      className="p-1.5 border border-blue-100 bg-white hover:bg-blue-50/50 text-blue-600 rounded-lg transition-colors shrink-0 mt-0.5 cursor-pointer shadow-sm"
                      title="Copy Point"
                    >
                      {copiedId === `cpsp_${idx}` ? (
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

          {/* 3. AI 카피 미세 튜닝 */}
          <div id="coupang-refine-box" className="pt-4 border-t border-slate-100 space-y-3">
            <div className="flex items-center gap-1.5">
              <MessageSquare className="w-4 h-4 text-indigo-600" />
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">AI 카피 실시간 커스텀 피드백 보정</label>
            </div>

            {/* Quick Presets */}
            <div className="flex flex-wrap gap-1.5">
              {["더 친근한 반말 톤으로", "영문 고유 명사 혼합 적용", "선물하기 키워드로 기재", "핵심 성분 임상 증명 삽입"].map((tag, tIdx) => (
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

            <form onSubmit={handleRefineSubmit} className="flex gap-2">
              <input
                id="coupang-feedback-input"
                type="text"
                className="flex-1 text-xs border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 rounded-xl p-2.5 focus:outline-none transition-all placeholder:text-slate-450 bg-slate-50/50 text-slate-800"
                value={feedbackText}
                onChange={(e) => setFeedbackText(e.target.value)}
                placeholder="예: '목걸이 키링 호환 기능을 좀 더 도드라지게 상품명을 하나 더 추가해줘'"
                disabled={refining}
              />
              <button
                id="btn-refine-coupang"
                type="submit"
                disabled={refining || !feedbackText.trim()}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl text-xs transition-all cursor-pointer disabled:opacity-45 shrink-0"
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

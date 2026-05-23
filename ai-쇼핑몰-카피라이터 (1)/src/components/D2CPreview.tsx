import React, { useState } from "react";
import { Copy, Check, MessageSquare, Sparkles, Flame, Target, Compass, Award } from "lucide-react";
import { D2COutput, ProductInput } from "../types";

interface D2CPreviewProps {
  data: D2COutput | null;
  loading: boolean;
  onGenerate: () => void;
  onRefine: (feedback: string) => Promise<void>;
  refining: boolean;
  productInput: ProductInput;
}

export default function D2CPreview({
  data,
  loading,
  onGenerate,
  onRefine,
  refining,
  productInput,
}: D2CPreviewProps) {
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
    const nameSection = "=== [추천 브랜드명] ===\n" + data.names.map((n, i) => `${i + 1}. ${n}`).join("\n");
    const introSection = "=== [D2C 4단계 브랜드 스토리] ===\n" + data.intro;
    const spSection = "=== [프리미엄 셀링포인트] ===\n" + data.sellingPoints.map((sp, idx) => `${idx + 1}. ${sp}`).join("\n");
    triggerCopy(`${nameSection}\n\n${introSection}\n\n${spSection}`, "all_d2c");
  };

  return (
    <div id="d2c-panel" className="space-y-6">
      {/* Platform Meta Info */}
      <div className="bg-gradient-to-r from-rose-50/50 to-amber-50/10 border border-rose-100 rounded-2xl p-4 flex gap-3.5 shadow-sm">
        <div className="p-2 bg-rose-100 text-rose-600 rounded-xl shrink-0 h-fit">
          <Award className="w-4.5 h-4.5" />
        </div>
        <div className="text-xs text-slate-700 space-y-1.5 leading-relaxed">
          <p className="font-bold uppercase tracking-wider text-rose-600 font-sans">D2C Premium BrandStory 구조화 공식</p>
          <p className="font-medium text-slate-500 text-[11px]">
            자사몰 유입 고객은 단순 검색어 나열 상품명보다, <strong className="text-slate-800 font-semibold">브랜드의 무드와 오브제의 정체성</strong>이 스며든 독창적인 시그니처 네이밍에 움직입니다.
          </p>
          <p className="font-medium text-slate-500 text-[11px]">
            스펙 나열식 상세 페이지를 지양하고, 타겟의 강력한 실생활 위기감을 자극하는 <strong className="text-slate-800 font-semibold">4단계 유기적 스토리라인(공감 → 문제 제시 → 혁신 제안 → 행동 개시/CTA)</strong>을 250~350자 내외로 주입해 심리 점유율을 잡는 법을 제안합니다.
          </p>
        </div>
      </div>

      {!data && !loading && (
        <div id="d2c-empty-state" className="border border-dashed border-slate-200 rounded-2xl p-10 text-center space-y-5 bg-white/50 backdrop-blur-sm shadow-sm transition-all duration-300">
          <div className="inline-flex items-center justify-center p-3.5 bg-rose-50 text-rose-600 rounded-full">
            <Sparkles className="w-5.5 h-5.5 animate-pulse" />
          </div>
          <div className="space-y-1.5">
            <h3 className="font-bold text-slate-800 text-xs uppercase tracking-widest">D2C BrandStory Creator Ready</h3>
            <p className="text-xs text-slate-450 max-w-sm mx-auto leading-relaxed">
              자사 브랜드 가치관을 에디토리얼 칼럼 수준의 아름다운 문체와 감성 키워드로 스토리 빌드업합니다.
            </p>
          </div>
          <button
            id="btn-generate-d2c"
            onClick={onGenerate}
            disabled={productInput.features.length === 0}
            className="px-6 py-2.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold rounded-xl shadow-md cursor-pointer transition-all disabled:opacity-40"
          >
            D2C 라이팅 엔진 가동하기
          </button>
        </div>
      )}

      {loading && (
        <div id="d2c-loading" className="border border-slate-100 rounded-2xl p-12 text-center space-y-4 bg-white shadow-sm">
          <div className="flex justify-center">
            <div className="w-9 h-9 border-3 border-rose-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
          <p className="text-xs font-bold text-slate-800">프리미엄 감성 사서 및 브랜딩 수식어 빌딩 중...</p>
          <p className="text-[10px] text-slate-400 font-mono tracking-wider">FORMULATING 4-PHASE PERSUASION STORIES & ELEVATING VISUALS</p>
        </div>
      )}

      {data && !loading && (
        <div id="d2c-result-card" className="space-y-5 bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm">
          {/* Header Action */}
          <div className="flex justify-between items-center border-b border-slate-100 pb-3">
            <span className="text-xs font-bold text-rose-600 flex items-center gap-1.5 tracking-wide">
              <span className="w-2 h-2 bg-rose-500 rounded-full"></span>
              D2C SIGNATURE STORIES
            </span>
            <button
              id="btn-copy-all-d2c"
              onClick={copyAll}
              className="flex items-center gap-1.5 text-[11px] font-bold text-slate-600 bg-slate-50 hover:bg-slate-100 border border-slate-200 py-1.5 px-3 rounded-lg transition-all cursor-pointer"
            >
              {copiedId === "all_d2c" ? (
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

          {/* 1. 브랜드 감성이 담긴 상품명 3종 */}
          <div id="d2c-names-section" className="space-y-3">
            <h4 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">오브제형 시그니처 제품명 (감성 명사 중점)</h4>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
              {data.names.map((name, i) => (
                <div
                  key={i}
                  className="flex flex-col justify-between p-3.5 bg-slate-50 border border-slate-150 rounded-xl hover:border-rose-450 transition-all group"
                >
                  <div className="mb-2">
                    <span className="text-[8px] font-mono font-black text-rose-500 bg-rose-50 px-1.5 py-0.5 rounded uppercase tracking-wider block w-fit mb-1">Concept Option 0{i + 1}</span>
                    <span className="text-xs font-bold text-slate-800 break-all select-all font-mono leading-relaxed">{name}</span>
                  </div>
                  
                  <button
                    id={`btn-copy-d2c-name-${i}`}
                    onClick={() => triggerCopy(name, `d2cname_${i}`)}
                    className="self-end p-1.5 border border-slate-200 bg-white hover:bg-slate-50 text-slate-400 group-hover:text-rose-500 rounded-lg transition-colors cursor-pointer shadow-sm"
                    title="Copy Name"
                  >
                    {copiedId === `d2cname_${i}` ? (
                      <Check className="w-3.5 h-3.5 text-emerald-650" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* 2. 4단계 브랜드 스토리 인트로 카피 */}
          <div id="d2c-intro-section" className="space-y-3 pt-4 border-t border-slate-100">
            <div className="flex justify-between items-center flex-wrap gap-2">
              <div className="flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-rose-500" />
                <h4 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">에디토리얼 4단계 빌드업 칼럼 스토리</h4>
              </div>

              {/* Dynamic character limit counter */}
              <div className="flex items-center gap-1.5">
                <span className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded-lg border ${
                  data.intro.length >= 250 && data.intro.length <= 350
                    ? "bg-emerald-50 text-emerald-600 border-emerald-100" 
                    : "bg-amber-50 text-amber-700 border-amber-100"
                }`}>
                  {data.intro.length}자 {data.intro.length >= 250 && data.intro.length <= 350 ? "(권학 최적 사이즈)" : "(250자~350자 권장)"}
                </span>
              </div>
            </div>

            <div className="bg-slate-50 hover:bg-slate-100/60 border border-slate-200/80 p-4.5 text-xs relative whitespace-pre-wrap rounded-xl leading-relaxed text-slate-600 font-medium transition-all duration-300">
              <p className="font-sans font-medium">{data.intro}</p>

              {/* Character analysis tag indicator */}
              <div className="flex flex-wrap gap-1 mt-4 text-[8px] font-mono tracking-wider font-semibold">
                <span className="bg-rose-50 text-rose-600 px-1.5 py-0.5 rounded">공감대 형성 (Sympathy)</span>
                <span className="bg-amber-50 text-amber-700 px-1.5 py-0.5 rounded">위기의식 촉구 (Problem)</span>
                <span className="bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded">솔루션 제시 (Solution)</span>
                <span className="bg-emerald-50 text-emerald-600 px-1.5 py-0.5 rounded">행동 전환 촉구 (CTA)</span>
              </div>

              <button
                id="btn-copy-d2c-intro"
                onClick={() => triggerCopy(data.intro, "d2c_intro")}
                className="absolute top-3.5 right-3.5 p-1.5 border border-slate-200 bg-white hover:bg-slate-50 text-slate-450 hover:text-rose-500 rounded-lg transition-colors cursor-pointer shadow-sm"
                title="Copy Story"
              >
                {copiedId === "d2c_intro" ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </div>

          {/* 3. 독점적/프리미엄 셀링포인트 */}
          <div id="d2c-sellingpoints" className="space-y-3 pt-4 border-t border-slate-100">
            <h4 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">브랜드 독점적 가치관 융합 필라</h4>
            
            <div className="grid grid-cols-1 gap-2.5">
              {data.sellingPoints.map((sp, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-3.5 bg-rose-50/10 border border-rose-100/40 rounded-xl">
                  <div className="flex-1">
                    <div className="flex items-center gap-1.5 mb-1">
                      <Target className="w-3.5 h-3.5 text-rose-550" />
                      <span className="text-[9px] bg-rose-500 text-white px-2 py-0.5 rounded font-mono font-bold tracking-wider">
                        PILLAR 0{idx + 1}
                      </span>
                    </div>
                    <p className="text-xs text-rose-950 font-bold leading-relaxed">{sp}</p>
                  </div>

                  <button
                    id={`btn-copy-d2c-sp-${idx}`}
                    onClick={() => triggerCopy(sp, `d2csp_${idx}`)}
                    className="p-1.5 border border-rose-100 bg-white hover:bg-rose-50/50 text-rose-600 rounded-lg transition-colors shrink-0 mt-0.5 cursor-pointer shadow-sm"
                    title="Copy Pillar"
                  >
                    {copiedId === `d2csp_${idx}` ? (
                      <Check className="w-3.5 h-3.5 text-emerald-650" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* 4. AI 카피 미세 튜닝 */}
          <div id="d2c-refine-box" className="pt-4 border-t border-slate-100 space-y-3">
            <div className="flex items-center gap-1.5">
              <MessageSquare className="w-4 h-4 text-rose-600" />
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">AI 카피 실시간 커스텀 피드백 보정</label>
            </div>

            {/* Quick Presets */}
            <div className="flex flex-wrap gap-1.5">
              {["더 도발적이고 감성적인 어휘로", "성분의 기술적 원천 사실 보강", "미니멀하고 담백한 잡지 인터뷰식", "선물용 무드 터치 가미"].map((tag, tIdx) => (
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
                id="d2c-feedback-input"
                type="text"
                className="flex-1 text-xs border border-slate-200 focus:border-rose-500 focus:ring-2 focus:ring-rose-100 rounded-xl p-2.5 focus:outline-none transition-all placeholder:text-slate-450 bg-slate-50/50 text-slate-800"
                value={feedbackText}
                onChange={(e) => setFeedbackText(e.target.value)}
                placeholder="예: '착색력을 더 도드라지게 인트로 스토리에 감도 높여 표현해줘'"
                disabled={refining}
              />
              <button
                id="btn-refine-d2c"
                type="submit"
                disabled={refining || !feedbackText.trim()}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-semibold rounded-xl text-xs transition-all cursor-pointer disabled:opacity-45 shrink-0"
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

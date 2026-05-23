import React from "react";
import { BookOpen, AlertTriangle, Info, CheckCircle2 } from "lucide-react";

export default function HelpGuides() {
  return (
    <div id="help-guides-container" className="bg-white border border-slate-200 shadow-md shadow-slate-100/50 p-6 space-y-5 rounded-2xl">
      <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
        <div className="p-1.5 bg-blue-50 text-blue-600 rounded-lg">
          <BookOpen className="w-4 h-4" />
        </div>
        <div>
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">채널별 노출 최적화(SEO) 수칙 가이드</h3>
          <p className="text-[10px] text-slate-400 font-medium">검색 상단 노출과 감점 방지를 위한 채널별 정량 기준</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3.5 text-xs">
        {/* 쿠팡 가이드 */}
        <div id="guide-coupang" className="p-4 bg-slate-50/60 hover:bg-slate-50 border border-slate-150 rounded-xl transition-all">
          <div className="font-extrabold text-[#007AFF] flex items-center gap-1.5 uppercase font-sans tracking-wide text-[11px] pb-2 border-b border-slate-100 mb-2">
            <span className="w-2 h-2 rounded-full bg-[#007AFF]"></span>
            COUPANG SEO BOOST
          </div>
          <ul className="space-y-1.5 text-slate-600 font-medium text-[11px]">
            <li className="flex items-start gap-1.5">
              <span className="text-[#007AFF] font-bold mt-0.5">•</span>
              <span><strong className="text-slate-800 font-semibold">상품명 [30~50자] 권장</strong>: 중복 단어 없는 유사 동의어의 입체적 나열 설계</span>
            </li>
            <li className="flex items-start gap-1.5">
              <span className="text-[#007AFF] font-bold mt-0.5">•</span>
              <span><strong className="text-slate-800 font-semibold">[대괄호 키워드] 혜택 포맷</strong>: 기호나 미사여구보다 실제 효용을 강조</span>
            </li>
          </ul>
        </div>

        {/* 스마트스토어 가이드 */}
        <div id="guide-smartstore" className="p-4 bg-slate-50/60 hover:bg-slate-50 border border-slate-150 rounded-xl transition-all">
          <div className="font-extrabold text-[#10B981] flex items-center gap-1.5 uppercase font-sans tracking-wide text-[11px] pb-2 border-b border-slate-100 mb-2">
            <span className="w-2 h-2 rounded-full bg-[#10B981]"></span>
            NAVER CLEAN SEO
          </div>
          <ul className="space-y-1.5 text-slate-600 font-medium text-[11px]">
            <li className="flex items-start gap-1.5">
              <span className="text-[#10B981] font-bold mt-0.5">•</span>
              <span><strong className="text-slate-800 font-semibold">상품명 [20~30자] 최적화</strong>: 30자를 초과하는 키워드 도배 시 수치 패널티 부과</span>
            </li>
            <li className="flex items-start gap-1.5">
              <span className="text-[#10B981] font-bold mt-0.5">•</span>
              <span><strong className="text-slate-800 font-semibold">특수 기호 사용 엄격 금지</strong>: 무단 특수문자, 번화한 미사여구는 클린가이드에 의해 감점</span>
            </li>
          </ul>
        </div>

        {/* D2C BRAND 가이드 */}
        <div id="guide-d2c" className="p-4 bg-slate-50/60 hover:bg-slate-50 border border-slate-150 rounded-xl transition-all">
          <div className="font-extrabold text-[#E11D48] flex items-center gap-1.5 uppercase font-sans tracking-wide text-[11px] pb-2 border-b border-slate-100 mb-2">
            <span className="w-2 h-2 rounded-full bg-[#E11D48]"></span>
            D2C PREMIUM STORIES
          </div>
          <ul className="space-y-1.5 text-slate-600 font-medium text-[11px]">
            <li className="flex items-start gap-1.5">
              <span className="text-[#E11D48] font-bold mt-0.5">•</span>
              <span><strong className="text-slate-800 font-semibold">감성적 독창 명사형 제명</strong>: 검색어 나열이 아닌 명작 패션 오브제 톤 명칭</span>
            </li>
            <li className="flex items-start gap-1.5">
              <span className="text-[#E11D48] font-bold mt-0.5">•</span>
              <span><strong className="text-slate-800 font-semibold">4단계 논리 인트로 [250~350자]</strong>: 타겟 공감 → 의혹/문제 제기 → 혁신 솔루션 제시 → 행동 유도 최적화</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Compliance / Caution banner in softer yellow theme */}
      <div className="bg-amber-50/75 border border-amber-100 rounded-xl p-4 flex gap-3 text-xs">
        <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <div className="leading-relaxed text-slate-600 font-medium text-[11px]">
          <strong className="text-amber-900 font-semibold block mb-1">⚠️ 주의 (화장품 및 리빙 광고 심의 가이드라인) :</strong> 
          AI 가 제안한 카피 중 의학적 치료 효과로 오인될 수 있는 표현("모공 영구 치료", "여드름 전용 해결") 또는 증명되지 않은 극단적 표현("국내 최고", "100% 보장")이 포함될 경우, 보정 피드백창을 통해 카피를 유연하게 최종 조율해 사용하십시오.
        </div>
      </div>
    </div>
  );
}

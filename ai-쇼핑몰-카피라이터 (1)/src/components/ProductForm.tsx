import React, { useState } from "react";
import { Plus, X, RotateCcw, AlertCircle, ShoppingBag, Sparkles, Check, Compass, Layers } from "lucide-react";
import { ProductInput } from "../types";

interface ProductFormProps {
  input: ProductInput;
  onChange: (updated: ProductInput) => void;
  onReset: () => void;
}

export default function ProductForm({ input, onChange, onReset }: ProductFormProps) {
  const [newFeature, setNewFeature] = useState("");
  const [resetConfirm, setResetConfirm] = useState(false);

  const handleAddField = (key: keyof ProductInput, value: string) => {
    onChange({
      ...input,
      [key]: value
    });
  };

  const handleAddFeature = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newFeature.trim();
    if (!clean) return;
    if (input.features.includes(clean)) {
      setNewFeature("");
      return;
    }
    onChange({
      ...input,
      features: [...input.features, clean]
    });
    setNewFeature("");
  };

  const handleRemoveFeature = (indexToRemove: number) => {
    onChange({
      ...input,
      features: input.features.filter((_, idx) => idx !== indexToRemove)
    });
  };

  // Popular Presets triggers
  const loadPreset = (presetType: "liptint" | "cleanser" | "tumbler") => {
    if (presetType === "liptint") {
      onChange({
        category: "메이크업 립 틴트",
        features: [
          "넥클리스 별도 구매 후 키링 및 목걸이 착용 가능",
          "여러 번 덧발라도 맑은 발색과 유리알 광택",
          "착색제와 색소를 줄여 다크닝 최소화"
        ],
        targetAudience: "10~20대 메이크업 관여도가 높은 여성",
        brandConcept: "트렌디하고 유니크한 프레스티지 패션 립 오브제 브랜드"
      });
    } else if (presetType === "cleanser") {
      onChange({
        category: "저자극 약산성 클렌저",
        features: [
          "pH 5.5 약산성 포뮬러로 세안 후에도 당김 없이 촉촉함 유지",
          "병풀추출물(Cica) 84% 고함량 함유로 붉은기 일시 진정",
          "모공 속 미세먼지 99.8% 세정력 임상 테스트 완료"
        ],
        targetAudience: "민감성 피부로 고민하는 20~30대 실용주의 남녀",
        brandConcept: "피부 본연의 건강한 숨결을 되찾아주는 친환경 클린 더마 코스메틱"
      });
    } else if (presetType === "tumbler") {
      onChange({
        category: "미니멀 이중진공 텀블러",
        features: [
          "최대 12시간 얼음 보존 가능한 오가닉 이중 진공 벽 기술",
          "어디든 조화롭게 어울리는 미니멀리즘 스테인리스 오가닉 디자인",
          "환경 호르몬 걱정 없는 BPA FREE 안심 안전 소재 인증"
        ],
        targetAudience: "친환경과 에코 리빙 트렌드에 민감한 직장인 및 대학생",
        brandConcept: "일상에 숨은 사소하고 따스한 가치를 채우는 서스테이너블 라이프스타일 웨어"
      });
    }
  };

  return (
    <div id="product-form" className="bg-white rounded-[2rem] border border-slate-200/60 shadow-sm p-6 space-y-6 transition-all duration-300">
      
      {/* Form Header */}
      <div className="flex items-center justify-between border-b border-slate-150 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2.5 bg-indigo-50 text-primary rounded-2xl">
            <ShoppingBag className="w-4.5 h-4.5" />
          </div>
          <div>
            <h2 className="text-sm font-black text-[#1E1B4B] tracking-tight">상품 고유 컨텍스트 입력</h2>
            <p className="text-[11px] text-slate-450 font-semibold">AI 카피의 재료가 될 고유 가치 요소를 기재하세요</p>
          </div>
        </div>
        
        <button
          id="btn-reset-preset"
          type="button"
          onClick={() => {
            if (resetConfirm) {
              onReset();
              setResetConfirm(false);
            } else {
              setResetConfirm(true);
              setTimeout(() => setResetConfirm(false), 3000);
            }
          }}
          className={`flex items-center gap-1.5 text-[10px] font-bold px-3 py-1.5 rounded-full transition-all border ${
            resetConfirm 
              ? "bg-amber-50 text-amber-700 border-amber-300"
              : "bg-[#FAF9F6] text-slate-500 hover:text-primary hover:bg-slate-100 border-slate-200/80"
          }`}
          title="기본 립틴트 값으로 초기화"
        >
          <RotateCcw className="w-3 h-3" />
          <span>{resetConfirm ? "한 번 더 클릭시 초기화" : "RESET"}</span>
        </button>
      </div>

      {/* Preset Suggestions with Modern Pill design */}
      <div id="preset-buttons" className="space-y-2.5">
        <div className="flex items-center gap-1.5 text-[11px] font-black text-slate-400 uppercase tracking-wider">
          <Compass className="w-3.5 h-3.5 text-primary" />
          <span>빠른 데모 용 템플릿 채우기</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[
            { id: "liptint", label: "립틴트 💄", title: "메이크업 립 틴트" },
            { id: "cleanser", label: "시카 클렌저 🌱", title: "저자극 약산성 클렌저" },
            { id: "tumbler", label: "텀블러 🥤", title: "미니멀 이중진공 텀블러" }
          ].map((preset) => {
            const isActive = input.category === preset.title;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => loadPreset(preset.id as any)}
                className={`py-2.5 px-1 text-xs font-bold rounded-full border text-center transition-all cursor-pointer ${
                  isActive
                    ? "bg-primary text-white border-primary shadow-md shadow-[#8570E6]/25"
                    : "bg-[#FAF9F6] text-slate-600 border-slate-200/60 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-5">
        {/* 상품 카테고리 */}
        <div id="category-input-group" className="space-y-1.5">
          <label className="block text-xs font-bold text-[#1E1B4B] tracking-tight">
            상품 카테고리 <span className="text-rose-500">*</span>
          </label>
          <input
            id="input-category"
            type="text"
            className="w-full text-xs font-bold border border-slate-200 rounded-full p-3.5 bg-[#FAF9F6]/80 text-[#1E1B4B] placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#8570E6]/10 focus:border-primary transition-all"
            value={input.category}
            onChange={(e) => handleAddField("category", e.target.value)}
            placeholder="예: 메이크업 립 틴트, 유기농 펫사료, 마스크팩"
          />
        </div>

        {/* 핵심 특징 리스트 */}
        <div id="features-input-group" className="space-y-2">
          <div className="flex justify-between items-center">
            <label className="block text-xs font-bold text-[#1E1B4B] tracking-tight">
              핵심 특장점 및 성분 근거 <span className="text-slate-450 font-medium">(수치나 사실 등 기치 증명)</span>
            </label>
            <span className="text-[10px] font-extrabold text-primary bg-[#FAF9F6] border border-slate-200/60 px-3 py-1 rounded-full">
              {input.features.length}개 등록됨
            </span>
          </div>
          
          <div className="space-y-1.5 max-h-[160px] overflow-y-auto pr-1">
            {input.features.length === 0 ? (
              <div className="flex items-center gap-1.5 p-3.5 rounded-[1.2rem] border border-dashed border-slate-200 bg-[#FAF9F6]/60 text-slate-400">
                <AlertCircle className="w-4 h-4 text-slate-400 shrink-0" />
                <span className="text-xs font-semibold">등록된 특장점이 비어있습니다. 추가가 필요합니다.</span>
              </div>
            ) : (
              input.features.map((feat, idx) => (
                <div key={idx} className="flex items-center justify-between gap-2.5 bg-[#FAF9F6] hover:bg-slate-50 border border-slate-200/60 rounded-full py-2 px-4.5 text-xs text-[#1E1B4B] group transition-all duration-200 font-bold">
                  <span className="truncate max-w-[280px]">{feat}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveFeature(idx)}
                    className="text-slate-400 hover:text-[#F25C7E] transition-colors p-1 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))
            )}
          </div>

          <form onSubmit={handleAddFeature} className="flex gap-2">
            <input
              id="input-new-feature"
              type="text"
              className="flex-1 text-xs border border-slate-200 rounded-full p-3 bg-[#FAF9F6]/80 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#8570E6]/10 focus:border-primary transition-all text-[#1E1B4B] font-bold placeholder:text-slate-400"
              value={newFeature}
              onChange={(e) => setNewFeature(e.target.value)}
              placeholder="구체적인 수치나 특징 (예: 24시간 수분 잠금 보존 테스트 완료)"
            />
            <button
              id="btn-add-feature"
              type="submit"
              className="px-5 py-3 bg-primary hover:bg-[#725ec4] text-white text-xs font-black rounded-full shadow-md shadow-[#8570E6]/10 transition-all flex items-center gap-1 shrink-0 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>추가</span>
            </button>
          </form>
        </div>

        {/* 타겟 고객층 */}
        <div id="target-input-group" className="space-y-1.5">
          <label className="block text-xs font-bold text-[#1E1B4B] tracking-tight">주 타겟 고객군</label>
          <input
            id="input-target"
            type="text"
            className="w-full text-xs font-bold border border-slate-200 rounded-full p-3.5 bg-[#FAF9F6]/80 text-[#1E1B4B] placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#8570E6]/10 focus:border-primary transition-all"
            value={input.targetAudience}
            onChange={(e) => handleAddField("targetAudience", e.target.value)}
            placeholder="예: 20~30대 수분 광채를 갈망하는 오피스 우먼"
          />
        </div>

        {/* 브랜드 컨셉 */}
        <div id="brand-concept-input-group" className="space-y-1.5">
          <div className="flex justify-between items-center">
            <label className="block text-xs font-bold text-[#1E1B4B] tracking-tight">
              D2C 자사몰 브랜드 컨셉 및 가치관
            </label>
            <span className="text-[10px] text-[#F25C7E] font-black bg-rose-50 border border-rose-100 px-3 py-1 rounded-full">자사몰 스토리 전용</span>
          </div>
          <textarea
            id="input-brand-concept"
            rows={2.5}
            className="w-full text-xs font-bold border border-slate-200 rounded-[1.2rem] p-3.5 bg-[#FAF9F6]/80 text-[#1E1B4B] placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#8570E6]/10 focus:border-primary transition-all resize-none"
            value={input.brandConcept}
            onChange={(e) => handleAddField("brandConcept", e.target.value)}
            placeholder="자사몰의 추구 분위기 (예: 일상을 감각적으로 조명하는 프리미엄 비건 뷰티 오브제 브랜드)"
          />
        </div>
      </div>
    </div>
  );
}

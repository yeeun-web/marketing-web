export interface ProductInput {
  category: string;
  features: string[];
  targetAudience: string;
  brandConcept: string;
}

export interface CoupangOutput {
  names: string[]; // 5 item names with lengths we can check
  sellingPoints: { keyword: string; text: string }[]; // 3 points: [핵심 키워드] text style
}

export interface SmartstoreOutput {
  names: string[]; // 5 item names with length check
  sellingPoints: string[]; // 3 lifestyle selling points
}

export interface D2COutput {
  names: string[]; // 3 names
  intro: string; // 250~350 char intro (Empathy -> Problem -> Solution -> CTA)
  sellingPoints: string[]; // Premium selling points
}

export interface CopyGeneratorResponse {
  coupang?: CoupangOutput;
  smartstore?: SmartstoreOutput;
  d2c?: D2COutput;
  error?: string;
}

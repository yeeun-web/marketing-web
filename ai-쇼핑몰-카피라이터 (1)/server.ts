import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-loaded GenAI Client per request or fallback to ENV
function getAiClient(req?: express.Request) {
  const customKey = req?.headers["x-gemini-api-key"] as string;
  const key = customKey || process.env.GEMINI_API_KEY;
  if (!key) {
    throw new Error("GEMINI_API_KEY is missing. Please enter your Gemini API Key on the landing page or configure the GEMINI_API_KEY environment variable.");
  }
  return new GoogleGenAI({
    apiKey: key,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
}

// Verification Endpoint for API Key Validation Handshake
app.post("/api/verify-key", async (req, res) => {
  try {
    const { apiKey } = req.body;
    if (!apiKey) {
      res.status(400).json({ error: "API Key is required." });
      return;
    }

    // Handshake check using provider SDK
    const ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': "aistudio-build",
        }
      }
    });

    // Make a lightweight call to check validity
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: "API connection check. Reply 'OK'.",
    });

    if (response && response.text) {
      res.json({ valid: true });
    } else {
      res.status(401).json({ error: "Failed to verify API Key. Empty response." });
    }
  } catch (error: any) {
    console.error("API validation hand-shake failure:", error);
    res.status(401).json({ error: error.message || "Invalid API key. Please check and try again." });
  }
});

// 1. Coupang Generation Endpoint
app.post("/api/generate/coupang", async (req, res) => {
  try {
    const { category, features, targetAudience } = req.body;
    if (!category || !features || !targetAudience) {
      res.status(400).json({ error: "Missing required parameters (category, features, targetAudience)." });
      return;
    }

    const ai = getAiClient(req);
    const listFeatures = Array.isArray(features) ? features.join(", ") : features;

    const systemPrompt = `당신은 쿠팡 매출 상위권 셀러 전문 카피라이트 마스터입니다.
아래 상품 정보를 바탕으로 쿠팡 검색 알고리즘 노출 정책과 타겟 고객의 즉각적인 혜택 심리를 자극하는 고전환율 상품명과 셀링포인트를 작성하세요.

[출력 요구사항 및 제약조건]:
1. 상품명 5개 생성:
   - 각 상품명은 **공백 포함 최소 30자에서 최대 50자** 이내여야 합니다. (이 조건은 아주 엄격히 준수되어야 합니다!).
   - 상품에 대한 다양한 키워드가 밀집되어 쿠팡 검색 엔진에 상위 노출되도록 밀도 높게 구성하세요.
2. 직관적인 [핵심 키워드] 및 셀링포인트 3개 생성:
   - "[핵심 키워드] 구체적인 혜택 설명" 포맷으로 출력해야 합니다.
3. 광고 심의 및 법률 준수:
   - "최고", "1위", "즉각 효능", "치료", "세계 유일", "피부 복원" 등 광고법 위반 소지가 있거나 근거 없는 과장 표현은 절대 금지합니다.
   - 추상적이거나 모호한 미사여구는 제외하십시오.
4. 구체적 근거 기반:
   - 제공된 상품 특징 및 성분, 기능성 내용(예: 맑은 유리알 광택, 다크닝 최소화 등)을 구체적인 기반으로 작성하세요.`;

    const userPrompt = `[상품 정보]
- 상품 카테고리: ${category}
- 핵심 특징: ${listFeatures}
- 타겟 고객층: ${targetAudience}

지시사항에 맞추어 완벽한 JSON 포맷으로 생성해주세요.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            names: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "공백 포함 30~50자 이내의 쿠팡 노출 최적화 상품명 5개"
            },
            sellingPoints: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  keyword: { type: Type.STRING, description: "[대괄호] 내부의 핵심 키워드 이름 (예: 유리알광택)" },
                  text: { type: Type.STRING, description: "[핵심 키워드] 뒤에 올 구체적인 근거 기반의 혜택 및 효능 설명 문구" }
                },
                required: ["keyword", "text"]
              },
              description: "[핵심 키워드] 형식의 직관적인 셀링포인트 3개"
            }
          },
          required: ["names", "sellingPoints"]
        }
      }
    });

    const result = JSON.parse(response.text || "{}");
    res.json(result);
  } catch (error: any) {
    console.error("Coupang generation error:", error);
    res.status(500).json({ error: error.message || "Failed to generate Coupang copy." });
  }
});

// 2. Naver Smartstore Generation Endpoint
app.post("/api/generate/smartstore", async (req, res) => {
  try {
    const { category, features, targetAudience } = req.body;
    if (!category || !features || !targetAudience) {
      res.status(400).json({ error: "Missing required parameters (category, features, targetAudience)." });
      return;
    }

    const ai = getAiClient(req);
    const listFeatures = Array.isArray(features) ? features.join(", ") : features;

    const systemPrompt = `당신은 네이버 쇼핑 SEO 상위 노출 및 구매전환 전문가입니다.
아래 상품 정보를 바탕으로 네이버 공식 상품명 등록 가이드라인을 준수하면서도 감성을 자극하는 카피를 생성하세요.

[출력 요구사항 및 제약조건]:
1. 상품명 5개 생성:
   - 각 상품명은 정자체 표현으로 **공백 포함 최소 20자에서 최대 30자** 이내여야 합니다. (네이버 권장 가이드라인 준수 필수)
   - 특수문자, 브랜드명 중복 노출, 카테고리 단독 중복 나열은 일체 금해 주십시오. (예: 립틴트 틴트 립틴트 - 금지)
2. 라이프스타일 셀링포인트 3개 생성:
   - 구매자의 이성적 정보 탐색(성분, 실용성)과 감성적 행동 유도(착용감/분위기)가 조화를 이루는 라이프스타일형 설명 3문장을 만들어 주세요.
3. 광고법 위반 표현 및 지나친 추상적 미사여구는 모두 금지합니다. 실질적인 정보 위주로 깔끔하게 작성하세요.`;

    const userPrompt = `[상품 정보]
- 상품 카테고리: ${category}
- 핵심 특징: ${listFeatures}
- 타겟 고객층: ${targetAudience}

지시사항에 맞추어 정확하게 JSON 포맷으로 생성해주세요.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            names: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "공백 포함 20~30자의 순수 한글/영문 최적화 클린 SEO형 상품명 5개"
            },
            sellingPoints: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "이성+감성 균형의 직관적 라이프스타일 셀링포인트 3개"
            }
          },
          required: ["names", "sellingPoints"]
        }
      }
    });

    const result = JSON.parse(response.text || "{}");
    res.json(result);
  } catch (error: any) {
    console.error("Smartstore generation error:", error);
    res.status(500).json({ error: error.message || "Failed to generate Smartstore copy." });
  }
});

// 3. D2C Brand Generation Endpoint
app.post("/api/generate/d2c", async (req, res) => {
  try {
    const { category, features, targetAudience, brandConcept } = req.body;
    if (!category || !features || !targetAudience || !brandConcept) {
      res.status(400).json({ error: "Missing required parameters (category, features, targetAudience, brandConcept)." });
      return;
    }

    const ai = getAiClient(req);
    const listFeatures = Array.isArray(features) ? features.join(", ") : features;

    const systemPrompt = `당신은 D2C 프리미엄 브랜드 전문 크리에이티브 카피라이터입니다.
상품 정보와 감각적인 브랜드 컨셉을 연계하여 브랜드 정체성이 녹아 있는 프리미엄 감성 스토리 카피를 구성하세요.

[출력 요구사항 및 제약조건]:
1. 감각적이고 유니크한 상품명 3종 생성:
   - 단순 나열이 아닌 패션 아이템이나 오브제처럼 느껴지는 트렌디하고 세련된 브랜드 전용 제품명을 개발하십시오.
2. 브랜드 스토리 인트로 카피 (250자 ~ 350자 범위 필수!):
   - 스토리라인은 반드시 아래의 4단계 구조를 엄격하게 만족해야 합니다.
     - **공감**: 타겟 고객(예: 10~20대 학생)이 겪는 일상 속 순간이나 고민에 눈높이를 맞추어 공감합니다.
     - **문제 제기**: 기존 제품을 쓰면서 느꼈던 충족되지 못한 아쉬움(예: 건조함, 다크닝, 귀찮음)을 예리하게 콕 짚어냅니다.
     - **솔루션**: 본 제품의 독보적인 매력(목걸이 결합 패션 오브제, 맑은 발색, 유리알 광택, 다크닝 없는 성분 안전성 등)을 매혹적으로 대안 제시합니다.
     - **CTA(Call to Action)**: 소유를 자극하고 가볍고 세련되게 행동을 촉구(예: '나만의 오브제로 메이크업을 완성하세요')하는 멘트로 마칩니다.
3. 독점적이고 프리미엄한 셀링포인트 3개 구성:
   - 남다른 독창성과 유니크한 가치를 부각하여 정성껏 세 줄로 작성하세요. 광고법은 반드시 준수합니다.`;

    const userPrompt = `[상품 및 브랜드 정보]
- 브랜드 컨셉: ${brandConcept}
- 상품 카테고리: ${category}
- 핵심 특징: ${listFeatures}
- 타겟 고객층: ${targetAudience}

지시사항에 맞추어 완벽한 JSON 포맷으로 생성해주세요.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            names: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "감성이 가득한 트렌디한 자사몰용 상품명 3종"
            },
            intro: {
              type: Type.STRING,
              description: "250자~350자 사이의 공감-문제-솔루션-CTA 구조가 짜임새 있는 프리미엄 인트로 카피"
            },
            sellingPoints: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "브랜드만의 차별화 및 가치를 부각하는 프리미엄 셀링포인트 3종"
            }
          },
          required: ["names", "intro", "sellingPoints"]
        }
      }
    });

    const result = JSON.parse(response.text || "{}");
    res.json(result);
  } catch (error: any) {
    console.error("D2C generation error:", error);
    res.status(500).json({ error: error.message || "Failed to generate D2C copy." });
  }
});

// 4. Refinement / Tweak Endpoint (Interactive dialogue modifier)
app.post("/api/generate/refine", async (req, res) => {
  try {
    const { platform, originalInput, currentOutput, feedback } = req.body;
    if (!platform || !originalInput || currentOutput === undefined || !feedback) {
      res.status(400).json({ error: "Missing parameters for refinement." });
      return;
    }

    const ai = getAiClient(req);
    const listFeatures = Array.isArray(originalInput.features) ? originalInput.features.join(", ") : originalInput.features;

    let responseSchema: any = {};
    let platformContext = "";

    if (platform === "coupang") {
      platformContext = "쿠팡 매출 상위권 셀러들을 타겟으로 하는 키워드 밀집형 문구와 셀링포인트입니다. 상품명 5개(공백 포함 30~50자), [핵심 키워드] 혜택식 문항 3개입니다.";
      responseSchema = {
        type: Type.OBJECT,
        properties: {
          names: { type: Type.ARRAY, items: { type: Type.STRING } },
          sellingPoints: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                keyword: { type: Type.STRING },
                text: { type: Type.STRING }
              },
              required: ["keyword", "text"]
            }
          }
        },
        required: ["names", "sellingPoints"]
      };
    } else if (platform === "smartstore") {
      platformContext = "네이버 쇼핑 SEO용의 클린형 상품명 5개(공백 포함 20~30자, 특수문자 금지)와 이성+감성 균형 라이프스타일 셀링포인트 3개입니다.";
      responseSchema = {
        type: Type.OBJECT,
        properties: {
          names: { type: Type.ARRAY, items: { type: Type.STRING } },
          sellingPoints: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["names", "sellingPoints"]
      };
    } else {
      platformContext = "D2C 브랜드 전용 패션 오브제 감성 카피입니다. 상품명 3종, 250~350자의 공감-문제-솔루션-CTA 인트로, 프리미엄 셀링포인트 3개입니다.";
      responseSchema = {
        type: Type.OBJECT,
        properties: {
          names: { type: Type.ARRAY, items: { type: Type.STRING } },
          intro: { type: Type.STRING },
          sellingPoints: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["names", "intro", "sellingPoints"]
      };
    }

    const systemPrompt = `당신은 최상급 쇼핑몰 전문 카피라이트 튜닝 엔진입니다.
사용자 피드백을 수용하여, 현재 생성된 카피를 정교하게 튜닝해 주는 역할을 합니다.
기존 상품의 고유 속성(카테고리: ${originalInput.category}, 특징: ${listFeatures}, 타겟: ${originalInput.targetAudience})을 온전히 유지하면서, 다음 피드백 요구 조건을 철저하게 반영하세요.

[수정 세부 피드백]:
"${feedback}"

[업력 및 원칙]:
1. 글자수 한계를 절대로 뛰어넘지 않도록 다시 엄밀히 계산해주세요 (쿠팡 상품명 : 공백 포함 30~50자, 스마트스토어 상품명 : 공백 포함 20~30자, D2C 인트로 : 250~350자).
2. 광고법 위반 키워드를 튜닝 과정에서도 절대 노출시키지 마세요.
3. 톤앤매너만 피드백에 알맞게 변화시킵니다. (예: '영어 단어를 조금 더 섞어줘', '더 귀엽게 친근한 반말로 해줘', '성분 중심 실용적 어조로 해줘' 등)`;

    const userPrompt = `[기존 카피 데이터]
${JSON.stringify(currentOutput, null, 2)}

위 기존 데이터를 바탕으로 피드백 [ "${feedback}" ]을 완벽하게 수렴하여 튜닝된 포맷을 아래 JSON 구조에 알맞게 즉시 생성하세요.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: responseSchema
      }
    });

    const result = JSON.parse(response.text || "{}");
    res.json(result);
  } catch (error: any) {
    console.error("Refinement error:", error);
    res.status(500).json({ error: error.message || "Failed to refine copy." });
  }
});

// API health endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// Setup Vite Dev Server / Static files handler
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in development mode with Vite middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in production mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server fully running on http://localhost:${PORT}`);
  });
}

startServer();

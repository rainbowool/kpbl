import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateProductDescription = async (productName: string): Promise<string> => {
  if (!process.env.API_KEY) {
    console.warn("API Key is missing. Returning default description.");
    return `这是 ${productName} 的精选好物，强烈推荐！✨`;
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `请为一款名为“${productName}”的商品写一段简短、吸引人的微信朋友圈营销文案。
      要求：
      1. 语气亲切、热情，像朋友推荐。
      2. 字数在 50 字以内。
      3. 包含 1-2 个emoji表情。
      4. 直接输出文案内容，不要加引号或解释。`,
    });

    return response.text || `这是 ${productName} 的精选好物，强烈推荐！✨`;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return `这是 ${productName} 的精选好物，强烈推荐！✨ (AI 生成失败)`;
  }
};
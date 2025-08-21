
import { GoogleGenAI } from "@google/genai";
import type { Tone } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function generateReview(title: string, tone: Tone): Promise<string> {
  const systemInstruction = "あなたは、音楽や映画の魅力を伝えるプロのレビューライターです。読者の心を掴む、魅力的で洞察に満ちた文章を作成してください。";

  const userPrompt = `
以下の指示に従って、レビューを書いてください。

### 指示
1. 作品「${title}」について、読者の興味を引くレビューを生成してください。
2. レビューは、必ず「${tone}」のトーンに合わせてください。
3. 出力は以下のフォーマットを厳密に守ってください。他の文章は一切含めないでください。

作品名：${title}
レビュー：
（ここにレビュー本文を生成）
---
トーン：${tone}
`;
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.8,
        topP: 0.95,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Error generating review:", error);
    if (error instanceof Error) {
        return `レビューの生成中にエラーが発生しました: ${error.message}`;
    }
    return "レビューの生成中に不明なエラーが発生しました。";
  }
}



import { GoogleGenAI } from "@google/genai";
import type { GenerateContentResponse } from "@google/genai";

// Accept API key as an argument for browser compatibility
export const summarizeDocument = async (content: string, apiKey?: string): Promise<string> => {
  if (!apiKey) {
    return new Promise(resolve => setTimeout(() => resolve("This is a placeholder summary because the API key is not configured. The full document content is available, but AI summarization is disabled."), 1000));
  }

  const ai = new GoogleGenAI({ apiKey });

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Please provide a concise, professional summary of the following document:\n\n---\n\n${content}`,
      config: {
        temperature: 0.5,
        topP: 0.95,
        topK: 64,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Error summarizing document:", error);
    return "Error: Could not generate summary.";
  }
};

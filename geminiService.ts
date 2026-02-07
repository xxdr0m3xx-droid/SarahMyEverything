
import { GoogleGenAI } from "@google/genai";

export const enhancePoem = async (baseText: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a world-class romantic poet. Take this basic thought or poem and make it deeply romantic, elegant, and beautiful. Keep the core meaning but enhance the vocabulary and imagery. Output only the enhanced poem text.\n\nInput: ${baseText}`,
      config: {
        temperature: 0.8,
        topP: 0.95,
      }
    });
    return response.text || baseText;
  } catch (error) {
    console.error("Gemini Error:", error);
    return baseText;
  }
};

export const generateAcrosticPoem = async (word: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Write a romantic acrostic poem for the word "${word}". Each line must start with the corresponding letter of the word. Make it beautiful, emotional, and evocative. Output only the poem text.`,
      config: {
        temperature: 0.9,
      }
    });
    return response.text || "Love is eternal...";
  } catch (error) {
    console.error("Gemini Error:", error);
    return `Love\nOnly you\nVery much\nEvery day`;
  }
};

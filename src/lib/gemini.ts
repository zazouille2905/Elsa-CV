import { GoogleGenAI } from "@google/genai";
import { SYSTEM_INSTRUCTION } from "./constants";

export const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const chat = ai.chats.create({
  model: "gemini-3-flash-preview",
  config: {
    systemInstruction: SYSTEM_INSTRUCTION,
  },
});


import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

const SYSTEM_INSTRUCTION = `
You are 'Hebat AI', the official AI assistant for 'Sekolah Hebat' (The Great School), a modern Indonesian educational institution. 
Your tone should be professional, encouraging, and helpful. 
You provide information about the school, answer general study questions for students, and help parents with enrollment info.
School context:
- Located in Jakarta.
- Curriculum: National and Cambridge.
- Features: Smart classrooms, robotic labs, olympic swimming pool.
- Slogan: "Membentuk Generasi Unggul dengan Teknologi dan Akhlak."
Always answer in Indonesian unless asked otherwise.
`;

export const askAssistant = async (message: string, history: ChatMessage[]) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    
    // We transform the history into the expected contents format
    const contents = history.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.content }]
    }));

    // Add the current message
    contents.push({ role: 'user', parts: [{ text: message }] });

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    return response.text || "Maaf, saya sedang mengalami kendala teknis. Silakan coba lagi nanti.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Terjadi kesalahan saat menghubungi Hebat AI.";
  }
};

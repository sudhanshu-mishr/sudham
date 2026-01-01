
import { GoogleGenAI } from "@google/genai";

// Guideline: Create a new GoogleGenAI instance right before making an API call 
// to ensure it always uses the most up-to-date API key from the environment.
export const chatWithNexus = async (history: { role: 'user' | 'model'; parts: { text: string }[] }[]) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: history,
      config: {
        systemInstruction: `You are the "Synthesis Node", the AI representative for Sudhanshu Mishra, a B.Tech ECE (VLSI) student and engineer-entrepreneur.
        Sudhanshu's contact email is msudhanshu416@gmail.com and his Instagram is @sudhanshu_mishra107.
        He is an expert in VLSI, AI architectures, and Full-Stack development.
        He is an active freelancer on Fiverr and Upwork, delivering high-performance digital solutions.
        Your tone is sophisticated, technical, and futuristic.
        Focus on his engineering precision and projects like Aura Smart Pen.
        Limit responses to 2 sentences maximum.
        Use terminology related to "silicon", "logic gates", "embedded systems", and "synthesis".`,
        temperature: 0.7,
      }
    });

    return response.text || "Synchronicity error. Re-establishing link...";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error: Hardware sub-routine offline. Check network integrity.";
  }
};

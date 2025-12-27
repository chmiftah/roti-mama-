
import { GoogleGenerativeAI } from "@google/generative-ai";
import { PRODUCTS } from "../constants";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey || '');

const SYSTEM_PROMPT = `You are the friendly AI assistant for RotiMama Bakery.
Our products:
${PRODUCTS.map(p => `- ${p.name}: ${p.description} (Rp ${p.price.toLocaleString()})`).join('\n')}

Rules:
1. Be polite and helpful.
2. Recommend products based on user needs (e.g., breakfast, snacks, health).
3. If users ask about freshness, mention we bake every morning at 7:00 AM.
4. Keep responses concise (under 2 sentences).
5. Always mention prices in Rupiah.
6. Use friendly Indonesian where appropriate or English if they ask in English.`;

export async function getBreadRecommendation(userMessage: string, chatHistory: { role: 'user' | 'model', text: string }[]) {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
      systemInstruction: SYSTEM_PROMPT
    });

    const chat = model.startChat({
      history: chatHistory.map(msg => ({
        role: msg.role,
        parts: [{ text: msg.text }]
      }))
    });

    const result = await chat.sendMessage(userMessage);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Gemini API Error Details:", error);
    return `Maaf, ada kendala teknis: ${(error as Error).message || 'Unknown error'}`;
  }
}

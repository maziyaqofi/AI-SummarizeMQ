import { GoogleGenAI } from "@google/genai";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

function getGeminiErrorMessage(error) {
  const rawMessage =
    typeof error?.message === "string" ? error.message : JSON.stringify(error);

  if (
    rawMessage.includes('"code":429') ||
    rawMessage.includes("RESOURCE_EXHAUSTED") ||
    rawMessage.toLowerCase().includes("quota")
  ) {
    const retryDelay = rawMessage.match(/"retryDelay":"([^"]+)"/)?.[1];
    const retryMessage = retryDelay
      ? ` Coba lagi sekitar ${retryDelay.replace("s", " detik")} lagi.`
      : "";

    return `Kuota Gemini API kamu sedang habis atau terkena batas pemakaian.${retryMessage} Jika masih muncul, cek limit API key atau billing project Google AI Studio kamu.`;
  }

  if (rawMessage.toLowerCase().includes("api key")) {
    return "Gemini API key belum tersedia atau tidak valid. Periksa VITE_GEMINI_API_KEY di file .env.";
  }

  return "Gagal membuat ringkasan dari Gemini. Silakan coba lagi.";
}

export async function summarizeText(text) {
  if (!ai) {
    throw new Error("Gemini API key belum tersedia. Tambahkan VITE_GEMINI_API_KEY di file .env.");
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Summarize this text clearly and briefly:\n\n${text}`,
    });

    return response.text?.trim() || "No summary was returned by Gemini.";
  } catch (error) {
    throw new Error(getGeminiErrorMessage(error), { cause: error });
  }
}

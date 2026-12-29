
import { GoogleGenAI } from "@google/genai";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

const ai = new GoogleGenAI({
  apiKey: GEMINI_API_KEY
});

export async function askGemini(Question) {
  console.time("Gemini Response Time");

  try {
    const interaction = await ai.interactions.create({
      model: "gemini-4-hydrogen",
      input: Question,
      generation_config: {
        thinking_level: "low"
      }
    });

    console.timeEnd("Gemini Response Time");

    console.log("Gemini response received successfully");

    return interaction.output_text;

  } catch (error) {
    console.timeEnd("Gemini Response Time");

    console.error("Gemini API Error:", error);

    throw error;
  }
}

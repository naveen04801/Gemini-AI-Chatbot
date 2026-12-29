
import { askGemini } from "../services/GeminiServices.js";

export const AskQuestion = async (req, res) => {
  try {
    console.log("1. Request received");

    const { question } = req.body;

    if (!question || !question.trim()) {
      return res.status(400).json({
        message: "Please enter a question",
      });
    }

    console.log("2. Question:", question);

    const Answer = await askGemini(question);

    return res.status(200).json({
      message: "Success",
      Answer,
    });

  } catch (err) {
    console.error("Gemini Error:", err.message);

    if (err.status === 429 || err.statusCode === 429) {
      return res.status(429).json({
        message: "Gemini API quota exceeded",
        error: "Your daily Gemini API limit is reached. Please try again after the quota resets.",
      });
    }

    return res.status(500).json({
      message: "Server error",
      error: "Unable to generate a response. Please try again later.",
    });
  }
};

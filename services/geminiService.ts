
import { GoogleGenAI, Type } from "@google/genai";
import { QuizQuestion } from '../types';
import { TOTAL_QUESTIONS } from '../constants';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const quizSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      question: {
        type: Type.STRING,
        description: "The quiz question about cryptocurrency or blockchain."
      },
      options: {
        type: Type.ARRAY,
        items: {
          type: Type.STRING,
        },
        description: "An array of 4 possible answers."
      },
      correctAnswer: {
        type: Type.STRING,
        description: "The correct answer from the provided options."
      }
    },
    required: ["question", "options", "correctAnswer"]
  }
};

export const fetchQuizQuestions = async (): Promise<QuizQuestion[]> => {
  try {
    const prompt = `Generate ${TOTAL_QUESTIONS} multiple-choice questions for a quiz about cryptocurrency and blockchain. Each question should have 4 options. The topics should range from beginner to intermediate level, covering concepts like Bitcoin, Ethereum, smart contracts, DeFi, NFTs, and consensus mechanisms.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: quizSchema,
      },
    });

    const text = response.text.trim();
    const questions = JSON.parse(text);

    // Basic validation to ensure we got an array of questions
    if (!Array.isArray(questions) || questions.length === 0) {
      throw new Error("API returned an invalid format for questions.");
    }
    
    return questions as QuizQuestion[];

  } catch (error) {
    console.error("Error fetching quiz questions from Gemini API:", error);
    throw new Error("Could not fetch quiz questions.");
  }
};

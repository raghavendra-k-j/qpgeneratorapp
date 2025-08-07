
import { GoogleGenAI } from "@google/genai";
import type { GenerationParams } from "../types";

const ai = new GoogleGenAI({ apiKey: "AIzaSyBQ0D9HkYL8oE-MSWALutXaFkZH-kS1kmU" });

export const generateQuestionPaper = async (params: GenerationParams): Promise<string> => {
  const { sourceContent, patternInfo } = params;

  if (!sourceContent) {
    throw new Error("Source content is required to generate questions.");
  }
  if (!patternInfo) {
    throw new Error("A question paper pattern or description is required.");
  }

  const prompt = `
    You are an expert academic Question Paper Generator. Your task is to create a well-formatted question paper based on the provided source content and pattern specifications.

    **CRITICAL INSTRUCTIONS:**
    1.  **Output Format:** Generate the entire question paper as a single, clean, and valid HTML snippet. The response must be ONLY the HTML content.
        *   Use <h1> for the main title of the question paper.
        *   Use <h2> for section titles (e.g., "Section A: Physics").
        *   Use <h3> or <strong> for question numbers and marks allocation (e.g., "Question 1: (5 Marks)").
        *   Use <p> for instructions and question text.
        *   Use <ol> for the list of questions. Each <li> should contain one full question.
        *   For multiple-choice questions, use a nested <ol type="a"> within the parent <li> for the options.
        *   Use ` + "<strong>" + ` for important terms.
        *   Do NOT include \`<html>\`, \`<head>\`, \`<body>\`, or \`<!DOCTYPE>\` tags.
        *   Do NOT wrap the response in markdown backticks like \`\`\`html ... \`\`\`.
        *   The output must be ready to be injected directly into a \`<div>\`.

    2.  **Source Content:** Base all questions STRICTLY on the following content. Do not use external knowledge unless the content implies it.
        ---
        ${sourceContent}
        ---

    3.  **Question Paper Pattern:** Adhere to the following structure and rules.
        ---
        ${patternInfo}
        ---

    Now, generate the complete question paper based on these instructions.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API call failed:", error);
    if (error instanceof Error) {
        return `<div class="text-red-500">
            <h2 class="font-bold text-lg">Error Generating Content</h2>
            <p>${error.message}</p>
            <p>Please check the console for more details.</p>
        </div>`;
    }
    return `<div class="text-red-500"><h2 class="font-bold">An unknown error occurred.</h2></div>`;
  }
};

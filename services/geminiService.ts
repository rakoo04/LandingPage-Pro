import { GoogleGenAI } from "@google/genai";
import { GeneratedCopy, UserInput } from "../types";
import { SYSTEM_PROMPT_TEMPLATE } from "../constants";

// Initialize Gemini
// NOTE: Process.env.API_KEY is handled by the build environment or the runtime injection.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const MODEL_NAME = 'gemini-3-flash-preview';

/**
 * Replaces placeholders in the system prompt with user input.
 */
function constructPrompt(input: UserInput): string {
  let prompt = SYSTEM_PROMPT_TEMPLATE;
  prompt = prompt.replace('{{TARGET_AUDIENCE}}', input.targetAudience);
  prompt = prompt.replace('{{PRODUCT_NAME}}', input.productName);
  prompt = prompt.replace('{{DESCRIPTION}}', input.description);
  prompt = prompt.replace('{{DIFFERENTIATOR}}', input.differentiator);
  prompt = prompt.replace('{{CONVERSION_GOAL}}', input.conversionGoal);
  prompt = prompt.replace('{{PROOF_ELEMENTS}}', input.proofElements);
  prompt = prompt.replace('{{TONE}}', input.tone);
  return prompt;
}

/**
 * Parses the raw text response from Gemini into a structured object.
 */
function parseResponse(text: string): GeneratedCopy {
  const sections: GeneratedCopy = {
    headline: "",
    subheadline: "",
    problem: "",
    agitate: "",
    solution: "",
    benefits: "",
    socialProof: "",
    cta: "",
    notes: ""
  };

  // Helper to extract content between headers
  const extractSection = (header: string, nextHeaders: string[]): string => {
    const headerPattern = `\\*\\*${header}\\*\\*`;
    const regex = new RegExp(`${headerPattern}([\\s\\S]*?)(?=(\\*\\*${nextHeaders.join('\\*\\*|\\*\\*')}\\*\\*|$))`, 'i');
    const match = text.match(regex);
    return match ? match[1].trim() : "";
  };

  sections.headline = extractSection("HEADLINE", ["SUBHEADLINE"]);
  sections.subheadline = extractSection("SUBHEADLINE", ["PROBLEM"]);
  sections.problem = extractSection("PROBLEM", ["AGITATE"]);
  sections.agitate = extractSection("AGITATE", ["SOLUTION"]);
  sections.solution = extractSection("SOLUTION", ["BENEFITS"]);
  sections.benefits = extractSection("BENEFITS", ["SOCIAL PROOF"]);
  sections.socialProof = extractSection("SOCIAL PROOF", ["CTA"]);
  sections.cta = extractSection("CTA", ["COPYWRITER'S NOTES", "NOTES"]);
  
  // Try both common variations for the notes header
  let notes = extractSection("COPYWRITER'S NOTES", []);
  if (!notes) {
     notes = extractSection("NOTES", []);
  }
  sections.notes = notes;

  return sections;
}

export async function generateLandingPageCopy(input: UserInput): Promise<GeneratedCopy> {
  const prompt = constructPrompt(input);

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        temperature: 0.8, // Slightly creative but grounded
        candidateCount: 1,
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No text returned from Gemini.");
    }

    return parseResponse(text);

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
}
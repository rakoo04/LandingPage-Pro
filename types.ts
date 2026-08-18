export interface UserInput {
  targetAudience: string;
  productName: string;
  description: string;
  differentiator: string;
  conversionGoal: string;
  proofElements: string;
  tone: 'Conversational' | 'Direct' | 'Bold';
}

export interface GeneratedCopy {
  headline: string;
  subheadline: string;
  problem: string;
  agitate: string;
  solution: string;
  benefits: string; // Kept as string to preserve bullet formatting from LLM
  socialProof: string;
  cta: string;
  notes: string;
}

export interface HistoryItem {
  id: string;
  timestamp: number;
  input: UserInput;
  output: GeneratedCopy;
}

export enum SectionType {
  HEADLINE = 'HEADLINE',
  SUBHEADLINE = 'SUBHEADLINE',
  PROBLEM = 'PROBLEM',
  AGITATE = 'AGITATE',
  SOLUTION = 'SOLUTION',
  BENEFITS = 'BENEFITS',
  SOCIAL_PROOF = 'SOCIAL PROOF',
  CTA = 'CTA',
  NOTES = "COPYWRITER'S NOTES"
}
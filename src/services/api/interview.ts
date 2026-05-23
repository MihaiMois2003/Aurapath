import { apiJson } from "./client";

export type SpeakingMetrics = {
  wordsPerMinute: number;
  longPauseCount: number;
  fillerRatio: number;
  durationSeconds: number;
};

export type InterviewAnalyzeInput = {
  careerName: string;
  question: string;
  transcript: string;
  metrics: SpeakingMetrics;
};

export type InterviewAnalysis = {
  sparkScore: number;
  confidence: number;
  strengths: string[];
  improvements: string[];
  feedbackRomana: string;
  nextQuestion: string;
};

export function analyzeInterview(input: InterviewAnalyzeInput): Promise<InterviewAnalysis> {
  return apiJson<InterviewAnalysis>("/v1/interview/analyze", {
    method: "POST",
    body: input,
  });
}

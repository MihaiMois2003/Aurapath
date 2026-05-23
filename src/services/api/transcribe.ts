import { apiMultipart } from "./client";
import type { SpeakingMetrics } from "./interview";

export type TranscribeResult = {
  transcript: string;
  language: string;
  metrics: SpeakingMetrics;
};

export async function transcribeRecording(uri: string): Promise<TranscribeResult> {
  const form = new FormData();
  form.append("audio", {
    uri,
    name: "recording.m4a",
    type: "audio/m4a",
  } as unknown as Blob);

  return apiMultipart<TranscribeResult>("/v1/transcribe", form);
}

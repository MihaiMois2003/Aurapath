import { Hono } from "hono";
import { Buffer } from "node:buffer";
import type { AppEnv } from "@/env";

const transcribe = new Hono<AppEnv>();

const WHISPER_MODEL = "@cf/openai/whisper-large-v3-turbo";

const ROMANIAN_FILLERS = new Set([
  "deci",
  "păi",
  "adică",
  "gen",
  "cumva",
  "nu",
  "știi",
]);
const FILLER_PATTERN_REGEX = /^(ă+|â+|î+|m+|hm+|uh+|er+)$/i;

type WhisperSegment = {
  start: number;
  end: number;
  text: string;
};

type WhisperOutput = {
  text: string;
  word_count?: number;
  transcription_info?: {
    language?: string;
    duration?: number;
  };
  segments?: WhisperSegment[];
};

function computeMetrics(output: WhisperOutput) {
  const duration = output.transcription_info?.duration ?? 0;
  const tokens = output.text.split(/\s+/).filter(Boolean);
  const wordCount = output.word_count ?? tokens.length;

  let longPauses = 0;
  const segments = output.segments ?? [];
  for (let i = 1; i < segments.length; i += 1) {
    const gap = segments[i].start - segments[i - 1].end;
    if (gap > 2) longPauses += 1;
  }

  let fillers = 0;
  for (const t of tokens) {
    const normalized = t.toLowerCase().replace(/[.,!?;:„""]/g, "");
    if (ROMANIAN_FILLERS.has(normalized) || FILLER_PATTERN_REGEX.test(normalized)) {
      fillers += 1;
    }
  }

  return {
    wordsPerMinute: duration > 0 ? (wordCount / duration) * 60 : 0,
    longPauseCount: longPauses,
    fillerRatio: tokens.length > 0 ? fillers / tokens.length : 0,
    durationSeconds: duration,
  };
}

transcribe.post("/", async (c) => {
  const contentType = c.req.header("content-type") ?? "";
  if (!contentType.startsWith("multipart/form-data")) {
    return c.json({ error: "expected_multipart" }, 400);
  }

  const form = await c.req.formData();
  const audio = form.get("audio");
  if (!(audio instanceof File)) {
    return c.json({ error: "missing_audio_file" }, 400);
  }

  const MAX_BYTES = 25 * 1024 * 1024;
  if (audio.size > MAX_BYTES) {
    return c.json({ error: "file_too_large", maxBytes: MAX_BYTES }, 413);
  }

  try {
    const buffer = await audio.arrayBuffer();
    const base64Audio = Buffer.from(buffer).toString("base64");

    const result = (await c.env.AI.run(WHISPER_MODEL, {
      audio: base64Audio,
      language: "ro",
      vad_filter: true,
    })) as WhisperOutput;

    const metrics = computeMetrics(result);

    return c.json({
      transcript: result.text,
      language: result.transcription_info?.language ?? "ro",
      metrics,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "unknown_error";
    return c.json({ error: "transcription_failed", message }, 502);
  }
});

export default transcribe;

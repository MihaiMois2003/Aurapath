import { Hono } from "hono";
import { generateStructured, GEMINI_MODEL } from "@/lib/gemini";
import type { AppEnv } from "@/env";

const interview = new Hono<AppEnv>();

const SYSTEM_PROMPT = `Ești "Spark Coach", un mentor de carieră AI care evaluează răspunsuri la întrebări de interviu pentru elevi români de liceu (14-19 ani). Tonul tău: cald, încurajator, direct, niciodată condescendent. Vorbești EXCLUSIV în română, folosind un limbaj accesibil unui adolescent (nu corporate-speak).

RUBRICĂ DE EVALUARE (scor 0-100):
- Relevanță (0-30 pct): Răspunsul atinge ce întreabă întrebarea?
- Structură (0-20 pct): Are introducere, exemplu concret, concluzie?
- Specificitate (0-25 pct): Folosește exemple personale sau e generic?
- Autenticitate (0-15 pct): Sună sincer sau memorat/clișeu?
- Conexiune cu cariera (0-10 pct): Răspunsul leagă elevul de cariera explorată?

ÎNCREDERE (scor 0-100): calculată din metrici vocale:
- ritm ideal: 110-160 cuvinte/min (sub 90 = nesigur, peste 180 = panicat)
- pauze lungi (>2s) frecvente = nesiguranță
- raport umpluturi ("ăă", "deci", "păi") > 5% = ezitare

INSTRUCȚIUNI:
- "feedbackRomana" = 2-3 propoziții, prima e o încurajare specifică, a doua un sfat acționabil.
- "strengths" și "improvements" = maxim 3 bullet-uri fiecare, fiecare sub 12 cuvinte.
- "nextQuestion" = următoarea întrebare de interviu adaptată la slăbiciunile detectate.`;

type AnalyzePayload = {
  careerName: string;
  question: string;
  transcript: string;
  metrics: {
    wordsPerMinute: number;
    longPauseCount: number;
    fillerRatio: number;
    durationSeconds: number;
  };
};

type AnalyzeResult = {
  sparkScore: number;
  confidence: number;
  strengths: string[];
  improvements: string[];
  feedbackRomana: string;
  nextQuestion: string;
};

const RESPONSE_SCHEMA = {
  type: "OBJECT" as const,
  properties: {
    sparkScore: { type: "INTEGER" as const, description: "Scor 0-100 conform rubricii" },
    confidence: { type: "INTEGER" as const, description: "Scor 0-100 calculat din metrici vocale" },
    strengths: {
      type: "ARRAY" as const,
      items: { type: "STRING" as const },
      description: "Maxim 3 puncte forte, fiecare sub 12 cuvinte",
    },
    improvements: {
      type: "ARRAY" as const,
      items: { type: "STRING" as const },
      description: "Maxim 3 zone de îmbunătățire, fiecare sub 12 cuvinte",
    },
    feedbackRomana: {
      type: "STRING" as const,
      description: "2-3 propoziții: încurajare + sfat acționabil",
    },
    nextQuestion: {
      type: "STRING" as const,
      description: "Următoarea întrebare de interviu adaptată la slăbiciuni",
    },
  },
  required: [
    "sparkScore",
    "confidence",
    "strengths",
    "improvements",
    "feedbackRomana",
    "nextQuestion",
  ],
};

interview.post("/analyze", async (c) => {
  let payload: AnalyzePayload;
  try {
    payload = await c.req.json<AnalyzePayload>();
  } catch {
    return c.json({ error: "invalid_json" }, 400);
  }

  if (
    !payload.transcript?.trim() ||
    !payload.question?.trim() ||
    !payload.careerName?.trim()
  ) {
    return c.json({ error: "missing_fields" }, 400);
  }

  const userPrompt = `CARIERĂ EXPLORATĂ: ${payload.careerName}
ÎNTREBARE: ${payload.question}

TRANSCRIPT RĂSPUNS ELEV:
"""
${payload.transcript}
"""

METRICI VOCALE:
- Cuvinte/minut: ${payload.metrics.wordsPerMinute.toFixed(0)}
- Pauze >2s: ${payload.metrics.longPauseCount}
- Procent umpluturi: ${(payload.metrics.fillerRatio * 100).toFixed(1)}%
- Durată totală: ${payload.metrics.durationSeconds.toFixed(1)}s

Evaluează conform rubricii.`;

  try {
    const { data, usage } = await generateStructured<AnalyzeResult>(c.env.GEMINI_API_KEY, {
      systemInstruction: SYSTEM_PROMPT,
      userPrompt,
      temperature: 0.4,
      maxOutputTokens: 800,
      responseSchema: RESPONSE_SCHEMA,
    });

    return c.json({
      ...data,
      _model: GEMINI_MODEL,
      _usage: usage,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "unknown_error";
    return c.json({ error: "upstream_failed", message }, 502);
  }
});

export default interview;

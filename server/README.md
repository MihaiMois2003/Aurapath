# Sparked API — Cloudflare Workers proxy

Proxy server for Sparked's AI features. **100% free stack** for the hackathon:

- **Transcriere română:** Cloudflare Workers AI (`@cf/openai/whisper-large-v3-turbo`) — runs inside this worker, no external API call.
- **Analiză interviu:** Google Gemini 2.0 Flash (free tier: 1500 requests/day) with `response_schema` for guaranteed structured JSON.

The mobile client authenticates with a shared secret. The Gemini key never leaves the worker.

## Endpoints

| Method | Path                    | Auth | Description |
|--------|-------------------------|------|-------------|
| GET    | `/health`               | none | Liveness probe |
| POST   | `/v1/transcribe`        | shared secret | Multipart audio → Romanian transcript + speaking metrics |
| POST   | `/v1/interview/analyze` | shared secret | JSON `{careerName, question, transcript, metrics}` → AI feedback |

All `/v1/*` endpoints require `Authorization: Bearer <CLIENT_SHARED_SECRET>`.

## First-time setup

```powershell
cd server
npm install
npx wrangler login
```

`wrangler login` opens a browser tab — log in with your Cloudflare account (free tier is enough).

### Get a Gemini API key (free)

1. Open https://aistudio.google.com/
2. Sign in with your Google account.
3. Click **Get API key** → **Create API key in new project**.
4. Copy the key (starts with `AIza...`).

### Enable Workers AI (one-time)

The first time you deploy with the `[ai]` binding, Cloudflare may prompt you to accept the Workers AI terms in your dashboard at https://dash.cloudflare.com/ → Workers AI. Free plan includes 10,000 Neurons/day — plenty for the hackathon.

## Setting secrets

You need **two** secrets. Run each command and paste the value when prompted (it is not echoed):

```powershell
npx wrangler secret put GEMINI_API_KEY         # AIza...
npx wrangler secret put CLIENT_SHARED_SECRET   # generate one — see below
```

Generate a strong shared secret (PowerShell):

```powershell
[Convert]::ToBase64String([System.Security.Cryptography.RandomNumberGenerator]::GetBytes(32))
```

Save the same value in the mobile app's `.env.local` as `EXPO_PUBLIC_API_SECRET`.

## Local dev

For local testing, create `server/.dev.vars` (already gitignored):

```
GEMINI_API_KEY=AIza...
CLIENT_SHARED_SECRET=your-local-secret
```

Then:

```powershell
npm run dev
```

Worker runs at `http://localhost:8787`. **Note:** Workers AI bindings work in local dev but call the real Cloudflare AI service (counts against your daily quota).

## Deploy

```powershell
npm run deploy
```

Wrangler prints the public URL (e.g. `https://sparked-api.<your-subdomain>.workers.dev`). Copy it into the mobile app's `.env.local` as `EXPO_PUBLIC_API_BASE_URL`.

## Tail logs

```powershell
npm run tail
```

## Cost guardrails

- **Cloudflare Workers:** 100k requests/day free.
- **Cloudflare Workers AI:** 10k Neurons/day free (Whisper ≈ 1 Neuron per second of audio → ~166 min/day).
- **Gemini 2.0 Flash:** 1500 requests/day, 15 RPM free.

Total cost at hackathon scale: **0 RON**. To kill the worker if something runs away: `npx wrangler delete sparked-api`.

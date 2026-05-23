const baseUrl = process.env.EXPO_PUBLIC_API_BASE_URL;
const sharedSecret = process.env.EXPO_PUBLIC_API_SECRET;

if (!baseUrl) {
  throw new Error(
    "EXPO_PUBLIC_API_BASE_URL is not set. Add it to .env.local and restart the dev server.",
  );
}

if (!sharedSecret) {
  throw new Error(
    "EXPO_PUBLIC_API_SECRET is not set. Add it to .env.local and restart the dev server.",
  );
}

export const API_CONFIG = {
  baseUrl: baseUrl.replace(/\/$/, ""),
  sharedSecret,
} as const;

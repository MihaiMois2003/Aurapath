export type Bindings = {
  AI: Ai;
  GEMINI_API_KEY: string;
  CLIENT_SHARED_SECRET: string;
  ENVIRONMENT: string;
};

export type AppEnv = { Bindings: Bindings };

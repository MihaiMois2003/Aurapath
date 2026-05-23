import { API_CONFIG } from "./config";

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    public readonly body: unknown,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

type JsonRequestInit = Omit<RequestInit, "body" | "headers"> & {
  body?: unknown;
  headers?: Record<string, string>;
};

export async function apiJson<TResponse>(
  path: string,
  init: JsonRequestInit = {},
): Promise<TResponse> {
  const response = await fetch(`${API_CONFIG.baseUrl}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${API_CONFIG.sharedSecret}`,
      ...(init.headers ?? {}),
    },
    body: init.body === undefined ? undefined : JSON.stringify(init.body),
  });

  const text = await response.text();
  let parsed: unknown = null;
  if (text) {
    try {
      parsed = JSON.parse(text);
    } catch {
      parsed = text;
    }
  }

  if (!response.ok) {
    throw new ApiError(response.status, parsed, `API ${response.status} ${path}`);
  }

  return parsed as TResponse;
}

export async function apiMultipart<TResponse>(
  path: string,
  form: FormData,
): Promise<TResponse> {
  const response = await fetch(`${API_CONFIG.baseUrl}${path}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${API_CONFIG.sharedSecret}`,
    },
    body: form,
  });

  const text = await response.text();
  let parsed: unknown = null;
  if (text) {
    try {
      parsed = JSON.parse(text);
    } catch {
      parsed = text;
    }
  }

  if (!response.ok) {
    throw new ApiError(response.status, parsed, `API ${response.status} ${path}`);
  }

  return parsed as TResponse;
}

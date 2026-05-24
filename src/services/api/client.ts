const BASE_URL = (process.env.EXPO_PUBLIC_API_BASE_URL ?? '').replace(/\/$/, '');
const SHARED_SECRET = process.env.EXPO_PUBLIC_API_SECRET ?? '';

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

export async function apiFetch<T>(
  path: string,
  init: RequestInit = {},
  timeoutMs = 25000,
): Promise<T> {
  if (!BASE_URL) {
    throw new ApiError('Missing EXPO_PUBLIC_API_BASE_URL', 0);
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(`${BASE_URL}${path}`, {
      ...init,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${SHARED_SECRET}`,
        ...(init.headers ?? {}),
      },
      signal: controller.signal,
    });
    if (!response.ok) {
      const text = await response.text().catch(() => '');
      throw new ApiError(text || response.statusText, response.status);
    }
    return (await response.json()) as T;
  } catch (err) {
    if (err instanceof ApiError) throw err;
    if ((err as Error).name === 'AbortError') {
      throw new ApiError('Cererea a expirat', 0);
    }
    throw new ApiError((err as Error).message ?? 'Network error', 0);
  } finally {
    clearTimeout(timer);
  }
}

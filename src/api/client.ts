const base = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, '');

export class ApiError extends Error {
  status?: number;
  constructor(message: string, status?: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export const apiConfigured = Boolean(base);

export async function post<T>(path: string, body: unknown): Promise<T> {
  if (!base) throw new ApiError('This service is not connected yet.');
  let res: Response;
  try {
    res = await fetch(`${base}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
  } catch {
    throw new ApiError('We could not reach CareConnect. Check your signal and try again.');
  }
  if (!res.ok) {
    let message = 'Something went wrong. Try again.';
    try {
      const data = (await res.json()) as { message?: string };
      if (data.message) message = data.message;
    } catch {
      /* keep the default message */
    }
    throw new ApiError(message, res.status);
  }
  return (await res.json()) as T;
}
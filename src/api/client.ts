export class ApiError extends Error {
  status: number;
  data: unknown;

  constructor(status: number, message: string, data?: unknown) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

export async function client<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    ...options,
  });

  if (!res.ok) {
    let errorData: unknown;
    try {
      errorData = await res.json();
    } catch {
      errorData = null;
    }
    const message =
      errorData && typeof errorData === 'object' && 'message' in errorData
        ? (errorData as { message: string }).message
        : `HTTP ${res.status}`;
    throw new ApiError(res.status, message, errorData);
  }

  return res.json() as Promise<T>;
}

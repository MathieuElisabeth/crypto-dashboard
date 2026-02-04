const BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://api.coingecko.com/api/v3";

const AUTH_TOKEN: string | null = process.env.NEXT_PUBLIC_API_KEY || null;

export async function http<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(AUTH_TOKEN ? { "x-cg-demo-api-key": AUTH_TOKEN } : {}),
      ...(options.headers || {}),
    },
    cache: "no-store",
  });
  if (!res.ok) {
    let errorMessage = `HTTP Error ${res.status}`;

    try {
      const errorData = await res.json();
      errorMessage =
        errorData.error || errorData.status?.error_message || errorMessage;
    } catch {
      errorMessage = (await res.text()) || errorMessage;
    }

    throw new Error(errorMessage);
  }
  return res.json();
}

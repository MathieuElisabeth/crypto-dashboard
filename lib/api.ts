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
    const errorBody = await res.text();
    const errorMessage = JSON.parse(errorBody)?.error || errorBody;

    throw new Error(errorMessage);
  }
  return res.json();
}

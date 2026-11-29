import { env } from "@/utils/server-actions/env";

const BACKEND_TIMEOUT_MS = 5000;

/** A backend request with a timeout, plus the bearer token and JSON content type when given. */
export const backendRequest = (
  path: string,
  { token, ...init }: RequestInit & { token?: string } = {},
) => {
  const headers = new Headers(init.headers);
  if (token) headers.set("Authorization", `Bearer ${token}`);
  if (init.body) headers.set("Content-Type", "application/json");
  return fetch(`${env().backendUrl}/${path}`, {
    ...init,
    headers,
    cache: "no-store",
    signal: AbortSignal.timeout(BACKEND_TIMEOUT_MS),
  });
};

// The BE's login/logout IP limiter keys on this only once TRUST_PROXY is set on the BE.
export const forwardedFor = (req: Request): Record<string, string> => {
  const chain = req.headers.get("x-forwarded-for");
  return chain ? { "X-Forwarded-For": chain } : {};
};

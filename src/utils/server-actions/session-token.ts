import { cookies } from "next/headers";
import { env } from "@/utils/server-actions/env";

/**
 * Prefer the real session cookie. MASTER_KEY is only a development fallback
 * when no session cookie is present, and never outside development.
 */
export const getAccessToken = async () => {
  const session = (await cookies()).get(env().accessKey)?.value;
  if (session) return session;

  if (process.env.NODE_ENV === "development" && process.env.MASTER_KEY) {
    return process.env.MASTER_KEY;
  }
};

export const getRefreshToken = async () =>
  (await cookies()).get(env().refreshKey)?.value;

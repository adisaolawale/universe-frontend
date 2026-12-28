"use client";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://univrse-server.onrender.com";

type ApiOptions = RequestInit & {
  /** Skip automatic refresh+retry on token_expired */
  skipRefresh?: boolean;
};

let refreshPromise: Promise<boolean> | null = null;

/**
 * Refresh the access_token cookie using the refresh_token cookie.
 * Returns true if a new access token was issued.
 */
export async function refreshAccessToken(): Promise<boolean> {
  try {
    const res = await fetch(`${API_URL}/api/auth/refresh`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
    });
    if (!res.ok) return false;
    const data = await res.json().catch(() => ({}));
    return data?.success === true;
  } catch {
    return false;
  }
}

/**
 * Fetch wrapper that:
 * - Always sends credentials (cookies)
 * - On 401 with code "token_expired", refreshes once and retries
 * - On refresh failure (refresh_expired), returns the 401 so the UI can redirect to login
 */
export async function apiFetch(path: string, options: ApiOptions = {}): Promise<Response> {
  const { skipRefresh, ...init } = options;
  const url = path.startsWith("http") ? path : `${API_URL}${path.startsWith("/") ? path : `/${path}`}`;

  const doFetch = () =>
    fetch(url, {
      ...init,
      credentials: "include",
      headers: {
        ...(init.body && !(init.body instanceof FormData)
          ? { "Content-Type": "application/json" }
          : {}),
        ...init.headers,
      },
    });

  let res = await doFetch();

  if (res.status === 401 && !skipRefresh) {
    let body: any = null;
    try {
      body = await res.clone().json();
    } catch {
      /* ignore */
    }

    if (body?.code === "token_expired") {
      // Single-flight refresh
      if (!refreshPromise) {
        refreshPromise = refreshAccessToken().finally(() => {
          refreshPromise = null;
        });
      }
      const ok = await refreshPromise;
      if (ok) {
        res = await doFetch();
      }
    }
  }

  return res;
}

/**
 * Convenience: GET /api/user/data (protected)
 */
export async function getUserData() {
  const res = await apiFetch("/api/user/data");
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, data };
}

/**
 * Call Better Auth get-session endpoint (cookie-based)
 */
export async function getSession() {
  const res = await fetch(`${API_URL}/api/auth/get-session`, {
    credentials: "include",
  });
  if (!res.ok) return null;
  return res.json().catch(() => null);
}

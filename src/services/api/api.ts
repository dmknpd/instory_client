import { useTokenStore, ACCESS_TOKEN_KEY } from "@/src/lib/tokenStore";

// ── Types ────────────────────────────────────────────────────────────────────

export class ApiError extends Error {
  status: number;
  body: { message: string; errors?: Record<string, string> };

  constructor(
    status: number,
    body: { message: string; errors?: Record<string, string> },
  ) {
    super(body.message || `Request failed with status ${status}`);
    this.name = "ApiError";
    this.status = status;
    this.body = body;
  }
}

interface RequestOptions {
  params?: Record<string, string | number | undefined>;
  headers?: Record<string, string>;
}

// ── Config ───────────────────────────────────────────────────────────────────

export const BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}/api`;

// Track refresh state to prevent race conditions (client only)
let refreshPromise: Promise<boolean> | null = null;

// ── Auth header ──────────────────────────────────────────────────────────────

async function getAuthHeader(): Promise<string | null> {
  if (typeof window === "undefined") {
    // Server: read from middleware-passed header or cookie
    const { cookies, headers } = await import("next/headers");
    const headersList = await headers();
    const cookieStore = await cookies();
    const token =
      headersList.get("x-access-token") ||
      cookieStore.get(ACCESS_TOKEN_KEY)?.value;
    return token ? `Bearer ${token}` : null;
  }

  // Client: read from cookie via js-cookie
  const Cookies = await import("js-cookie");
  const token = Cookies.default.get(ACCESS_TOKEN_KEY);
  return token ? `Bearer ${token}` : null;
}

function storeToken(token: string): void {
  if (typeof window !== "undefined") {
    useTokenStore.getState().setToken(token);
  }
}

function clearToken(): void {
  if (typeof window !== "undefined") {
    useTokenStore.getState().setToken(null);
  }
}

// ── Token refresh (client only) ──────────────────────────────────────────────

async function refreshAccessToken(): Promise<boolean> {
  if (typeof window === "undefined") return false;

  try {
    const res = await fetch(`${BASE_URL}/auth/refresh`, {
      method: "POST",
      credentials: "include",
    });

    if (!res.ok) return false;

    const body = await res.json();
    const newToken = body?.data?.accessToken;
    if (newToken) {
      storeToken(newToken);
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

// ── Core request ─────────────────────────────────────────────────────────────

async function request<T>(
  method: string,
  url: string,
  body?: unknown,
  options?: RequestOptions,
): Promise<T> {
  // Build full URL with query params
  let fullUrl = `${BASE_URL}${url}`;
  if (options?.params) {
    const sp = new URLSearchParams();
    for (const [key, value] of Object.entries(options.params)) {
      if (value !== undefined) sp.set(key, String(value));
    }
    const qs = sp.toString();
    if (qs) fullUrl += `?${qs}`;
  }

  // Build headers
  const headers: Record<string, string> = {};
  const authHeader = await getAuthHeader();
  if (authHeader) headers["Authorization"] = authHeader;

  // Do NOT set Content-Type for FormData — fetch auto-sets boundary
  if (!(body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
  }

  if (options?.headers) {
    Object.assign(headers, options.headers);
  }

  // Build fetch options
  const fetchOptions: RequestInit = {
    method,
    headers,
    credentials: "include",
  };

  if (body !== undefined) {
    fetchOptions.body = body instanceof FormData ? body : JSON.stringify(body);
  }

  // ── Execute request ──────────────────────────────────────────────────────

  let res = await fetch(fullUrl, fetchOptions);
  let json = await res.json();

  // Handle 401 with refresh (client only, not for auth endpoints)
  if (
    res.status === 401 &&
    typeof window !== "undefined" &&
    !url.startsWith("/auth/login") &&
    !url.startsWith("/auth/register")
  ) {
    // If already refreshing, wait for it
    if (!refreshPromise) {
      refreshPromise = (async () => {
        const ok = await refreshAccessToken();
        if (!ok) {
          clearToken();
        }
        refreshPromise = null;
        return ok;
      })();
    }

    const refreshed = await refreshPromise;
    if (refreshed) {
      // Retry with new token
      const newAuth = await getAuthHeader();
      if (newAuth) headers["Authorization"] = newAuth;
      res = await fetch(fullUrl, { ...fetchOptions, headers });
      json = await res.json();
    }
  }

  if (!res.ok) {
    throw new ApiError(
      res.status,
      json as { message: string; errors?: Record<string, string> },
    );
  }

  return json as T;
}

// ── Public API ───────────────────────────────────────────────────────────────

const api = {
  get<T>(url: string, options?: RequestOptions): Promise<T> {
    return request<T>("GET", url, undefined, options);
  },

  post<T>(url: string, body?: unknown, options?: RequestOptions): Promise<T> {
    return request<T>("POST", url, body, options);
  },

  patch<T>(url: string, body?: unknown, options?: RequestOptions): Promise<T> {
    return request<T>("PATCH", url, body, options);
  },

  delete<T>(url: string, options?: RequestOptions): Promise<T> {
    return request<T>("DELETE", url, undefined, options);
  },
};

export default api;

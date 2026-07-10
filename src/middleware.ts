import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { BASE_URL } from "./services/api/api";

/**
 * Try to refresh the accessToken using the refreshToken cookie.
 * Returns the new accessToken or null.
 */
async function tryRefreshAccessToken(
  request: NextRequest,
): Promise<string | null> {
  try {
    const cookieHeader = request.headers.get("cookie") || "";
    const refreshRes = await fetch(`${BASE_URL}/auth/refresh`, {
      method: "POST",
      headers: { Cookie: cookieHeader },
    });

    if (!refreshRes.ok) return null;

    const body = await refreshRes.json();
    return body?.data?.accessToken ?? null;
  } catch {
    return null;
  }
}

async function protectionMiddleware(request: NextRequest) {
  const redirectToLogin = NextResponse.redirect(new URL("/login", request.url));
  const refreshToken = request.cookies.get("refreshToken")?.value;

  if (!refreshToken) {
    return redirectToLogin;
  }

  // Pass accessToken to server components via x-access-token header.
  // If missing, try to refresh it.
  let accessToken = request.cookies.get("accessToken")?.value;

  if (!accessToken) {
    const refreshed = await tryRefreshAccessToken(request);
    if (refreshed) {
      accessToken = refreshed;
    }
  }

  // Pass token to server components via request header
  const requestHeaders = new Headers(request.headers);
  if (accessToken) {
    requestHeaders.set("x-access-token", accessToken);
  }

  const response = NextResponse.next({ request: { headers: requestHeaders } });

  if (accessToken) {
    // If we refreshed, also update the cookie for future client-side use
    if (!request.cookies.get("accessToken")?.value) {
      const isSecure = request.nextUrl.protocol === "https:";
      response.cookies.set("accessToken", accessToken, {
        secure: isSecure,
        sameSite: "lax",
        path: "/",
      });
    }
  }

  return response;
}

function underAuthProtectionMiddleware(request: NextRequest) {
  const redirectToHome = NextResponse.redirect(new URL("/", request.url));
  const refreshToken = request.cookies.get("refreshToken")?.value;

  if (refreshToken) {
    return redirectToHome;
  }

  return NextResponse.next();
}

const UNDER_AUTH_PROTECTED_PATHS = [
  "/login",
  "/register",
  "/reset-password",
  "/forgot-password",
  "/confirm",
];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isUnderAuthPath = UNDER_AUTH_PROTECTED_PATHS.some((path) =>
    pathname.startsWith(path),
  );

  if (isUnderAuthPath) {
    return underAuthProtectionMiddleware(request);
  }

  return protectionMiddleware(request);
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|health|manifest.json|icons|serwist).*)",
  ],
};

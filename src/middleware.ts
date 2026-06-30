import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

async function protectionMiddleware(request: NextRequest) {
  const redirectToLogin = NextResponse.redirect(new URL("/login", request.url));
  // Check for refreshToken cookie instead of accessToken (which is in localStorage)
  const refreshToken = request.cookies.get("refreshToken")?.value;

  // If no refresh token, redirect to login
  if (!refreshToken) {
    return redirectToLogin;
  }

  // Token exists, allow request to proceed
  // Backend will validate the token and respond with 401 if invalid
  return NextResponse.next();
}

function underAuthProtectionMiddleware(request: NextRequest) {
  const redirectToHome = NextResponse.redirect(new URL("/", request.url));
  // Check for refreshToken cookie instead of accessToken (which is in localStorage)
  const refreshToken = request.cookies.get("refreshToken")?.value;

  // If user is already logged in, redirect to home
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
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|manifest.json|icons|sw.js|workbox-|serwist).*)"],
};

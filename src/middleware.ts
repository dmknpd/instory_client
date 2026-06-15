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

const PROTECTED_PATHS = ["/"];
const UNDER_AUTH_PROTECTED_PATHS = [
  "/login",
  "/register",
  "/reset-password",
  "/forgot-password",
  "/confirm",
];

const ROUTES_PROTECTORS = [
  {
    paths: PROTECTED_PATHS,
    protector: protectionMiddleware,
  },
  {
    paths: UNDER_AUTH_PROTECTED_PATHS,
    protector: underAuthProtectionMiddleware,
  },
];

export function middleware(request: NextRequest) {
  for (const { paths, protector } of ROUTES_PROTECTORS) {
    if (
      paths.some((path) => {
        if (path === "/") {
          return request.nextUrl.pathname === "/";
        }
        return request.nextUrl.pathname.startsWith(path);
      })
    ) {
      return protector(request);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};

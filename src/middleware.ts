import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";

async function verifyAccessToken(token: string): Promise<boolean> {
  try {
    const secret = new TextEncoder().encode(JWT_SECRET);
    await jwtVerify(token, secret);
    return true;
  } catch {
    return false;
  }
}

async function refreshAccessToken(
  request: NextRequest,
): Promise<string | null> {
  try {
    const cookieHeader = request.headers.get("cookie") ?? "";
    const userAgent = request.headers.get("user-agent") ?? "";

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/auth/refresh`,
      {
        method: "POST",
        headers: {
          cookie: cookieHeader,
          "user-agent": userAgent,
        },
      },
    );

    if (!response.ok) return null;

    const data = await response.json();
    return data?.data?.accessToken ?? null;
  } catch (error) {
    console.error("Refresh fetch error:", error);
    return null;
  }
}

async function protectionMiddleware(request: NextRequest) {
  const response = NextResponse.next();
  const redirectToLogin = NextResponse.redirect(new URL("/login", request.url));

  const accessToken = request.cookies.get("accessToken")?.value;

  if (accessToken) {
    const isValid = await verifyAccessToken(accessToken);

    if (isValid) {
      return response;
    }
  }

  const newAccessToken = await refreshAccessToken(request);

  if (newAccessToken) {
    response.cookies.set("accessToken", newAccessToken);
    return response;
  }

  redirectToLogin.cookies.delete("accessToken");
  return redirectToLogin;
}

function underAuthProtectionMiddleware(request: NextRequest) {
  const response = NextResponse.next();
  const redirectToHome = NextResponse.redirect(new URL("/", request.url));
  const accessToken = request.cookies.get("accessToken")?.value;

  if (accessToken) {
    return redirectToHome;
  }

  return response;
}

const PROTECTED_PATHS = ["/"];

const UNDER_AUTH_PROTECTED_PATHS = ["/login", "/registration"];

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
    // TODO replace with regexp matching for better matching
    if (
      paths.some((path) => {
        // Special case for root path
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
  matcher: [
    /*
     * Match all request paths except for:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};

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
): Promise<NextResponse | null> {
  try {
    const response = await fetch(`${request.nextUrl.origin}/api/auth/refresh`, {
      method: "POST",
      headers: {
        cookie: request.headers.get("cookie") ?? "",
        "user-agent": request.headers.get("user-agent") ?? "",
      },
    });

    if (!response.ok) return null;

    const nextResponse = NextResponse.next();
    const setCookies = response.headers.getSetCookie?.() ?? [];
    setCookies.forEach((cookie) =>
      nextResponse.headers.append("Set-Cookie", cookie),
    );

    return nextResponse;
  } catch (error) {
    console.error("Refresh fetch error:", error);
    return null;
  }
}

async function protectionMiddleware(request: NextRequest) {
  const redirectToLogin = NextResponse.redirect(new URL("/login", request.url));

  const accessToken = request.cookies.get("accessToken")?.value;

  if (accessToken) {
    const isValid = await verifyAccessToken(accessToken);

    if (isValid) {
      return NextResponse.next();
    }
  }

  const refreshResponse = await refreshAccessToken(request);

  if (refreshResponse) {
    return refreshResponse;
  }

  redirectToLogin.cookies.delete("accessToken");
  return redirectToLogin;
}

function underAuthProtectionMiddleware(request: NextRequest) {
  const redirectToHome = NextResponse.redirect(new URL("/", request.url));
  const accessToken = request.cookies.get("accessToken")?.value;

  if (accessToken) {
    return redirectToHome;
  }

  return NextResponse.next();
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
  // Пропускаем наши api/auth route handlers чтобы не было рекурсии
  if (request.nextUrl.pathname.startsWith("/api/auth")) {
    return NextResponse.next();
  }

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

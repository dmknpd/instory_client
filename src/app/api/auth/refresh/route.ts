import { API_BASE_URL } from "@/src/services/api/api";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const cookieHeader = request.headers.get("cookie") ?? "";
  const userAgent = request.headers.get("user-agent") ?? "";

  const response = await fetch(`${API_BASE_URL}/auth/refresh`, {
    method: "POST",
    headers: {
      cookie: cookieHeader,
      "user-agent": userAgent,
    },
  });

  if (!response.ok) return NextResponse.json(null, { status: 401 });

  const data = await response.json();
  const { accessToken } = data.data;

  const setCookies = response.headers.getSetCookie?.() ?? [];

  const res = NextResponse.json(data);

  res.cookies.set("accessToken", accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  });

  setCookies.forEach((cookie) => res.headers.append("Set-Cookie", cookie));

  return res;
}

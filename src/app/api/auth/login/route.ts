import { API_BASE_URL } from "@/src/services/api/api";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const userAgent = request.headers.get("user-agent") ?? "";

  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "user-agent": userAgent,
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const error = await response.json();
    return NextResponse.json(error, { status: response.status });
  }

  const data = await response.json();
  const { accessToken } = data.data;

  // Перехватываем Set-Cookie с refreshToken от бэкенда
  const setCookies = response.headers.getSetCookie?.() ?? [];

  const res = NextResponse.json(data);

  // Ставим accessToken как httpOnly
  res.cookies.set("accessToken", accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  });

  // Пробрасываем refreshToken httpOnly от бэкенда
  setCookies.forEach((cookie) => res.headers.append("Set-Cookie", cookie));

  return res;
}

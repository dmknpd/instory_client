import { API_BASE_URL } from "@/src/services/api/api";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const cookieHeader = request.headers.get("cookie") ?? "";

  await fetch(`${API_BASE_URL}/auth/logout`, {
    method: "POST",
    headers: { cookie: cookieHeader },
  });

  const res = NextResponse.json({ message: "Logged out" });
  res.cookies.delete("accessToken");
  res.cookies.delete("refreshToken");

  return res;
}

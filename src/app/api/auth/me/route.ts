import { API_BASE_URL } from "@/src/services/api/api";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const accessToken = request.cookies.get("accessToken")?.value;

  if (!accessToken) {
    return NextResponse.json(null, { status: 401 });
  }

  const response = await fetch(`${API_BASE_URL}/auth/me`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!response.ok) return NextResponse.json(null, { status: 401 });

  const data = await response.json();
  return NextResponse.json(data);
}

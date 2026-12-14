import { NextResponse } from "next/server";
import { COOKIE, codeMatches, isPlanPage, sessionValue } from "../_plan/server";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const form = await request.formData();
  const next = form.get("next");
  const target = `/proposal/dystrt/${isPlanPage(next) ? next : "tracker"}`;
  if (!codeMatches(String(form.get("code") ?? ""))) {
    await new Promise((resolve) => setTimeout(resolve, 600));
    return new NextResponse(null, { status: 303, headers: { location: `${target}?wrong=1` } });
  }
  const response = new NextResponse(null, { status: 303, headers: { location: target } });
  response.cookies.set(COOKIE, sessionValue(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/proposal/dystrt",
    maxAge: 60 * 60 * 24 * 60,
  });
  return response;
}

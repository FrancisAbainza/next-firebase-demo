import { auth } from "firebase-admin";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const authHeader = request.headers.get("Authorization");
  if (!authHeader?.startsWith("Bearer ")) return NextResponse.error();

  const idToken = authHeader.split("Bearer ")[1];

  const expiresIn = 60 * 60 * 24 * 5 * 1000; // 5 days
  const sessionCookie = await auth().createSessionCookie(idToken, { expiresIn });

  (await cookies()).set("__session", sessionCookie, {
    maxAge: expiresIn,
    httpOnly: true,
    secure: true,
    path: "/",
  });

  return NextResponse.json({ status: "success" }, { status: 200 });
}
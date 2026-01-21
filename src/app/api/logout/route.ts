import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export default async function POST() {
  (await cookies()).set("__session", "", {
    maxAge: -1,
    path: "/",
  });

  return NextResponse.json({ status: "success" }, { status: 200 });
}
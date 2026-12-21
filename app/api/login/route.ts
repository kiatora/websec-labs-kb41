import { SignJWT } from "jose";
import { NextResponse } from "next/server";

const rawSecret = process.env.JWT_SECRET;
if (!rawSecret || rawSecret.length < 32) {
  throw new Error("JWT_SECRET must be set in environment variables and be at least 32 chars long");
}
const secret = new TextEncoder().encode(rawSecret);

export async function POST(req: Request) {
  const { username, password } = await req.json();

  if (username === "admin" && password === "password") {
    const token = await new SignJWT({ id: 1, username, role: "user" })
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .setExpirationTime("1h")
      .sign(secret);

    const response = NextResponse.json({ success: true });
    response.cookies.set("auth_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 3600,
    });
    return response;
  }

  return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
}

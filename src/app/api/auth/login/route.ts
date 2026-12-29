import { NextResponse } from "next/server";
import {
  attachSessionCookie,
  checkRateLimit,
  createSessionToken,
  getClientIp,
  verifyPassword,
} from "@/lib/auth";
import { findAdminByEmail } from "@/lib/db";
import { loginSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const ip = getClientIp(request.headers);
  if (!checkRateLimit(`login:${ip}`, 10, 60_000)) {
    return NextResponse.json(
      { error: "Too many login attempts. Please wait a minute and try again." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid email or password" },
      { status: 400 }
    );
  }

  const admin = await findAdminByEmail(parsed.data.email);
  if (!admin) {
    return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
  }

  const valid = await verifyPassword(parsed.data.password, admin.passwordHash);
  if (!valid) {
    return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
  }

  const token = await createSessionToken({
    sub: admin.id,
    email: admin.email,
    name: admin.name,
    role: "admin",
  });

  const response = NextResponse.json({
    user: { id: admin.id, email: admin.email, name: admin.name, role: admin.role },
  });
  attachSessionCookie(response, token);
  return response;
}

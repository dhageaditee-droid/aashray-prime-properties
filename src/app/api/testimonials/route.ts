import { NextResponse, type NextRequest } from "next/server";
import { getServerAdminSession } from "@/lib/auth";
import { createTestimonial, getTestimonials } from "@/lib/db";
import { testimonialInputSchema } from "@/lib/validation";

export async function GET(request: NextRequest) {
  const wantAll = request.nextUrl.searchParams.get("all") === "true";
  const session = wantAll ? await getServerAdminSession() : null;
  const testimonials = await getTestimonials(!(session && wantAll));
  return NextResponse.json({ testimonials });
}

export async function POST(request: Request) {
  const session = await getServerAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
  }

  const parsed = testimonialInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Validation failed" },
      { status: 400 }
    );
  }

  const created = await createTestimonial(parsed.data);
  return NextResponse.json({ testimonial: created }, { status: 201 });
}

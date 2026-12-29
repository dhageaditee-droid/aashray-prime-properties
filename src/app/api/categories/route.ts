import { NextResponse, type NextRequest } from "next/server";
import { getServerAdminSession } from "@/lib/auth";
import { createCategory, getCategories } from "@/lib/db";
import { categoryInputSchema } from "@/lib/validation";

export async function GET(request: NextRequest) {
  const includeInactive = request.nextUrl.searchParams.get("all") === "true";
  const session = includeInactive ? await getServerAdminSession() : null;
  const categories = await getCategories(Boolean(session && includeInactive));
  return NextResponse.json({ categories });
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

  const parsed = categoryInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Validation failed" },
      { status: 400 }
    );
  }

  const created = await createCategory(parsed.data);
  return NextResponse.json({ category: created }, { status: 201 });
}

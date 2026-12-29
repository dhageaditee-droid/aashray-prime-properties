import { NextResponse, type NextRequest } from "next/server";
import { getServerAdminSession } from "@/lib/auth";
import { createProperty, getProperties, type PropertyFilter } from "@/lib/db";
import { propertyInputSchema } from "@/lib/validation";
import type { ListingType } from "@/types";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const parseNum = (val: string | null) => {
    if (!val) return undefined;
    const n = Number(val);
    return Number.isFinite(n) ? n : undefined;
  };

  const filter: PropertyFilter = {
    q: searchParams.get("q") || undefined,
    category: searchParams.get("category") || undefined,
    listingType: (searchParams.get("listingType") as ListingType | "all") || undefined,
    area: searchParams.get("area") || undefined,
    minPrice: parseNum(searchParams.get("minPrice")),
    maxPrice: parseNum(searchParams.get("maxPrice")),
    bedrooms: parseNum(searchParams.get("bedrooms")),
    status: searchParams.get("status") || undefined,
    featured:
      searchParams.get("featured") === "true"
        ? true
        : searchParams.get("featured") === "false"
          ? false
          : undefined,
    exclusive:
      searchParams.get("exclusive") === "true"
        ? true
        : searchParams.get("exclusive") === "false"
          ? false
          : undefined,
    sort: (searchParams.get("sort") as PropertyFilter["sort"]) || "newest",
  };

  const properties = await getProperties(filter);
  return NextResponse.json({ properties });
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

  const parsed = propertyInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Validation failed", issues: parsed.error.issues },
      { status: 400 }
    );
  }

  const created = await createProperty(parsed.data);
  return NextResponse.json({ property: created }, { status: 201 });
}

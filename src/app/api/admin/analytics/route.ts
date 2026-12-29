import { NextResponse } from "next/server";
import { getServerAdminSession } from "@/lib/auth";
import { getDashboardAnalytics } from "@/lib/db";

export async function GET() {
  const session = await getServerAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const analytics = await getDashboardAnalytics();
  return NextResponse.json({ analytics });
}

import { NextResponse } from "next/server";
import { checkRateLimit, getClientIp, getServerAdminSession } from "@/lib/auth";
import { createLead, getLeads } from "@/lib/db";
import { sendEnquiryNotification } from "@/lib/mailer";
import { leadInputSchema } from "@/lib/validation";

export async function GET() {
  const session = await getServerAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const leads = await getLeads();
  return NextResponse.json({ leads });
}

export async function POST(request: Request) {
  const ip = getClientIp(request.headers);
  if (!checkRateLimit(`lead:${ip}`, 15, 60_000)) {
    return NextResponse.json(
      { error: "Too many submissions. Please wait a minute before trying again." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
  }

  const parsed = leadInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Please check your details" },
      { status: 400 }
    );
  }

  const lead = await createLead(parsed.data);

  const text = [
    `Source: ${lead.source}`,
    `Name: ${lead.name}`,
    `Phone: ${lead.phone}`,
    lead.role ? `Role: ${lead.role}` : null,
    lead.experience ? `Experience: ${lead.experience}` : null,
    lead.area ? `Area: ${lead.area}` : null,
    lead.message ? `Notes: ${lead.message}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  sendEnquiryNotification({
    subject: `New Partner / Lead Submission — ${lead.name}`,
    text,
    html: `<pre style="font-family:Inter,Arial,sans-serif;line-height:1.6;">${text.replace(/</g, "&lt;")}</pre>`,
  }).catch(() => {});

  return NextResponse.json({ lead }, { status: 201 });
}

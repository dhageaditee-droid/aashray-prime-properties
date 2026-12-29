import { NextResponse } from "next/server";
import { checkRateLimit, getClientIp, getServerAdminSession } from "@/lib/auth";
import { createEnquiry, getEnquiries } from "@/lib/db";
import { sendEnquiryNotification } from "@/lib/mailer";
import { enquiryInputSchema } from "@/lib/validation";

export async function GET() {
  const session = await getServerAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const enquiries = await getEnquiries();
  return NextResponse.json({ enquiries });
}

export async function POST(request: Request) {
  const ip = getClientIp(request.headers);
  if (!checkRateLimit(`enquiry:${ip}`, 15, 60_000)) {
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

  const parsed = enquiryInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Please check your enquiry details" },
      { status: 400 }
    );
  }

  const enquiry = await createEnquiry(parsed.data);

  // Fire-and-forget optional email notification when SMTP is configured
  const subject =
    enquiry.type === "site-visit"
      ? `New Site Visit Request — ${enquiry.name}`
      : enquiry.type === "rental"
        ? `New Rental Enquiry — ${enquiry.name}`
        : `New Property Enquiry — ${enquiry.name}`;

  const text = [
    `Type: ${enquiry.type}`,
    `Name: ${enquiry.name}`,
    `Phone: ${enquiry.phone}`,
    enquiry.email ? `Email: ${enquiry.email}` : null,
    enquiry.propertyTitle ? `Property: ${enquiry.propertyTitle}` : null,
    enquiry.requirement ? `Requirement: ${enquiry.requirement}` : null,
    enquiry.budget ? `Budget: ${enquiry.budget}` : null,
    enquiry.preferredArea ? `Area: ${enquiry.preferredArea}` : null,
    enquiry.preferredDate ? `Visit Date: ${enquiry.preferredDate} ${enquiry.preferredTime || ""}` : null,
    enquiry.message ? `Notes: ${enquiry.message}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  sendEnquiryNotification({
    subject,
    text,
    html: `<pre style="font-family:Inter,Arial,sans-serif;line-height:1.6;">${text.replace(/</g, "&lt;")}</pre>`,
  }).catch(() => {});

  return NextResponse.json({ enquiry }, { status: 201 });
}

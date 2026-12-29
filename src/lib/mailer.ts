import nodemailer from "nodemailer";

export async function sendEnquiryNotification(options: {
  subject: string;
  text: string;
  html: string;
}): Promise<boolean> {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.NOTIFY_EMAIL;

  if (!host || !user || !pass || !to) {
    // Email notification is intentionally optional until SMTP env vars are configured.
    return false;
  }

  try {
    const port = Number(process.env.SMTP_PORT || 587);
    const secure = process.env.SMTP_SECURE === "true" || port === 465;

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: { user, pass },
    });

    await transporter.sendMail({
      from: process.env.SMTP_FROM || `"Aashray Prime Properties" <${user}>`,
      to,
      subject: options.subject,
      text: options.text,
      html: options.html,
    });
    return true;
  } catch (err) {
    console.error("[mailer] Failed to send notification email:", err);
    return false;
  }
}

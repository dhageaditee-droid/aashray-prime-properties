export function formatINR(amount: number, compact = false): string {
  if (!Number.isFinite(amount) || amount <= 0) return "Price on Request";
  if (compact) {
    if (amount >= 10000000) {
      const cr = amount / 10000000;
      return `₹${Number.isInteger(cr) ? cr : cr.toFixed(2).replace(/\.?0+$/, "")} Cr`;
    }
    if (amount >= 100000) {
      const lakh = amount / 100000;
      return `₹${Number.isInteger(lakh) ? lakh : lakh.toFixed(2).replace(/\.?0+$/, "")} Lakh`;
    }
  }
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function sanitizeString(input: string): string {
  return input
    .replace(/[<>]/g, "")
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .trim();
}

export function isValidHttpOrRelativeUrl(value: string): boolean {
  if (!value) return true;
  if (value.startsWith("/")) return !value.startsWith("//");
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function calculateEMI(principal: number, annualRate: number, years: number) {
  const safePrincipal = Math.max(0, Number(principal) || 0);
  const safeRate = Math.max(0, Number(annualRate) || 0);
  const months = Math.max(1, Math.round((Number(years) || 1) * 12));

  if (safeRate === 0) {
    const emi = safePrincipal / months;
    return {
      monthlyEMI: Math.round(emi),
      totalPayment: Math.round(safePrincipal),
      totalInterest: 0,
      principalPercent: 100,
      interestPercent: 0,
    };
  }

  const monthlyRate = safeRate / 12 / 100;
  const factor = Math.pow(1 + monthlyRate, months);
  const emi = (safePrincipal * monthlyRate * factor) / (factor - 1);
  const totalPayment = emi * months;
  const totalInterest = totalPayment - safePrincipal;
  const principalPercent = totalPayment > 0 ? Math.round((safePrincipal / totalPayment) * 100) : 0;

  return {
    monthlyEMI: Math.round(emi),
    totalPayment: Math.round(totalPayment),
    totalInterest: Math.round(totalInterest),
    principalPercent,
    interestPercent: Math.max(0, 100 - principalPercent),
  };
}

export function buildWhatsAppLink(whatsappNumber: string, message: string): string | null {
  const cleaned = whatsappNumber.replace(/[^\d]/g, "");
  if (cleaned.length < 10) return null;
  const withCountry = cleaned.length === 10 ? `91${cleaned}` : cleaned;
  return `https://wa.me/${withCountry}?text=${encodeURIComponent(message)}`;
}

export function buildEnquirySummaryText(data: {
  name: string;
  phone: string;
  type?: string;
  propertyTitle?: string;
  requirement?: string;
  budget?: string;
  preferredArea?: string;
  preferredDate?: string;
  message?: string;
}): string {
  const lines = [
    `Hello Aashray Prime Properties,`,
    data.type === "rental"
      ? `I have a rental enquiry in Nashik:`
      : data.type === "site-visit"
        ? `I would like to schedule a site visit:`
        : `I have a property enquiry:`,
    `Name: ${data.name}`,
    `Phone / WhatsApp: ${data.phone}`,
  ];
  if (data.propertyTitle) lines.push(`Property: ${data.propertyTitle}`);
  if (data.requirement) lines.push(`Requirement: ${data.requirement}`);
  if (data.budget) lines.push(`Budget: ${data.budget}`);
  if (data.preferredArea) lines.push(`Preferred Area: ${data.preferredArea}`);
  if (data.preferredDate) lines.push(`Preferred Visit Date: ${data.preferredDate}`);
  if (data.message) lines.push(`Notes: ${data.message}`);
  return lines.join("\n");
}

export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return iso;
  }
}

export function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function getGoogleMapEmbedSrc(options: {
  customEmbedUrl?: string;
  address?: string;
  lat?: number;
  lng?: number;
  fallbackQuery?: string;
}): string {
  if (options.customEmbedUrl && options.customEmbedUrl.startsWith("https://www.google.com/maps/embed")) {
    return options.customEmbedUrl;
  }
  if (
    typeof options.lat === "number" &&
    typeof options.lng === "number" &&
    Number.isFinite(options.lat) &&
    Number.isFinite(options.lng)
  ) {
    return `https://maps.google.com/maps?q=${options.lat},${options.lng}&z=15&output=embed`;
  }
  const query = options.address || options.fallbackQuery || "Nashik, Maharashtra, India";
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=13&output=embed`;
}

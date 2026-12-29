"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, ChevronDown, Copy, Instagram, MessageCircle, Send } from "lucide-react";
import { BUY_BUDGET_OPTIONS, NASHIK_SERVICE_AREAS, RENT_BUDGET_OPTIONS } from "@/config/siteConfig";
import { buildEnquirySummaryText, buildWhatsAppLink } from "@/lib/utils";
import type { EnquiryType, SiteSettings } from "@/types";

interface EnquiryFormProps {
  settings: SiteSettings;
  defaultType?: EnquiryType;
  propertyId?: string;
  propertyTitle?: string;
  defaultRequirement?: string;
  compact?: boolean;
  onSuccess?: () => void;
}

export function EnquiryForm({
  settings,
  defaultType = "general",
  propertyId,
  propertyTitle,
  defaultRequirement = "",
  compact = false,
  onSuccess,
}: EnquiryFormProps) {
  const [type, setType] = useState<EnquiryType>(defaultType);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [requirement, setRequirement] = useState(
    defaultRequirement || (defaultType === "rental" ? "Flat on Rent" : "")
  );
  const [budget, setBudget] = useState("");
  const [preferredArea, setPreferredArea] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [message, setMessage] = useState("");
  const [showMore, setShowMore] = useState(
    defaultType === "rental" || defaultType === "site-visit"
  );

  // Rental extras
  const [rentalPropertyType, setRentalPropertyType] = useState("Flat");
  const [rentalBhk, setRentalBhk] = useState("2 BHK");
  const [rentalMoveIn, setRentalMoveIn] = useState("This month");
  const [rentalOccupants, setRentalOccupants] = useState("Family");
  const [rentalFurnishing, setRentalFurnishing] = useState("Semi-furnished");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submittedText, setSubmittedText] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const areas = settings.serviceAreas?.length ? settings.serviceAreas : NASHIK_SERVICE_AREAS;
  const budgets = type === "rental" ? RENT_BUDGET_OPTIONS : BUY_BUDGET_OPTIONS;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (name.trim().length < 2) {
      setError("Please enter your name (at least 2 characters).");
      return;
    }
    if (phone.replace(/[^\d]/g, "").length < 10) {
      setError("Please enter a valid 10-digit phone or WhatsApp number.");
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        type,
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        propertyId,
        propertyTitle,
        requirement:
          type === "rental"
            ? `${rentalBhk} ${rentalPropertyType} on Rent`
            : requirement || undefined,
        budget: budget || undefined,
        preferredArea: preferredArea || undefined,
        preferredDate: type === "site-visit" ? preferredDate || undefined : undefined,
        preferredTime: type === "site-visit" ? preferredTime || undefined : undefined,
        message: message.trim() || undefined,
        rentalDetails:
          type === "rental"
            ? {
                propertyType: rentalPropertyType,
                bhk: rentalBhk,
                moveIn: rentalMoveIn,
                occupants: rentalOccupants,
                furnishing: rentalFurnishing,
              }
            : undefined,
      };

      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit your enquiry right now. Please try again.");
        return;
      }

      const summary = buildEnquirySummaryText({
        name: payload.name,
        phone: payload.phone,
        type: payload.type,
        propertyTitle: payload.propertyTitle,
        requirement: payload.requirement,
        budget: payload.budget,
        preferredArea: payload.preferredArea,
        preferredDate: payload.preferredDate,
        message: payload.message,
      });
      setSubmittedText(summary);
      onSuccess?.();
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopy = async () => {
    if (!submittedText) return;
    try {
      await navigator.clipboard.writeText(submittedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore
    }
  };

  if (submittedText) {
    const waUrl = settings.whatsappNumber
      ? buildWhatsAppLink(settings.whatsappNumber, submittedText)
      : null;

    return (
      <div className="bg-canvas border border-bronze/50 rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-ivory border border-bronze/40 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5 text-bronze" />
          </div>
          <div>
            <h3 className="font-display font-bold text-2xl text-ink tracking-[-0.02em]">
              Thank you! Enquiry received.
            </h3>
            <p className="text-sm text-graphite mt-1 leading-relaxed">
              We have saved your request for {settings.founderName}. You will receive a personal
              call shortly. Want to connect faster? Use the buttons below:
            </p>
          </div>
        </div>

        <pre className="bg-ivory border border-stone/70 rounded-xl p-4 text-xs text-ink whitespace-pre-wrap font-sans leading-relaxed">
          {submittedText}
        </pre>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 rounded-full border border-stone bg-canvas text-ink px-4 py-2.5 text-xs font-medium hover:border-ink transition-colors"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>{copied ? "Copied!" : "Copy Details"}</span>
          </button>

          {waUrl && (
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-ink text-canvas px-4 py-2.5 text-xs font-medium hover:bg-bronze transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Send on WhatsApp</span>
            </a>
          )}

          {settings.instagramUrl && (
            <a
              href={settings.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-bronze text-canvas px-4 py-2.5 text-xs font-medium hover:bg-bronze-dark transition-colors"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>Message {settings.instagramHandle}</span>
            </a>
          )}
        </div>

        <button
          type="button"
          onClick={() => {
            setSubmittedText(null);
            setName("");
            setPhone("");
            setEmail("");
            setMessage("");
          }}
          className="text-xs text-graphite hover:text-ink underline underline-offset-4"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {!propertyTitle && (
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: "general", label: "Quick Enquiry" },
              { id: "site-visit", label: "Schedule a Visit" },
              { id: "rental", label: "Rent a Home" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setType(tab.id);
                if (tab.id !== "general") setShowMore(true);
              }}
              className={`px-4 py-2 rounded-full text-xs font-medium border transition-colors ${
                type === tab.id
                  ? "bg-ink text-canvas border-ink"
                  : "bg-canvas text-graphite border-stone hover:border-ink"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}

      {propertyTitle && (
        <div className="bg-canvas border border-stone rounded-xl px-4 py-2.5 text-xs text-graphite">
          Interested in: <strong className="text-ink">{propertyTitle}</strong>
        </div>
      )}

      {/* Essential 2-Field Quick Capture (Name + Phone) */}
      <div className={`grid grid-cols-1 ${compact ? "" : "sm:grid-cols-2"} gap-3.5`}>
        <div>
          <label className="block text-xs font-medium text-ink mb-1.5">
            Your Name *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            className="w-full rounded-xl border border-stone bg-canvas px-4 py-3 text-sm text-ink focus:outline-none focus:border-ink transition-colors"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-ink mb-1.5">
            Phone / WhatsApp Number *
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g. 98XXXXXXXX"
            className="w-full rounded-xl border border-stone bg-canvas px-4 py-3 text-sm text-ink focus:outline-none focus:border-ink transition-colors"
          />
        </div>
      </div>

      {/* Expandable Optional Details */}
      {type === "general" && !showMore && (
        <button
          type="button"
          onClick={() => setShowMore(true)}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-bronze-dark hover:text-ink transition-colors"
        >
          <ChevronDown className="w-3.5 h-3.5" />
          <span>Add optional details (area, budget, message)</span>
        </button>
      )}

      {(showMore || type !== "general") && (
        <div className="space-y-3.5 pt-1">
          <div className={`grid grid-cols-1 ${compact ? "" : "sm:grid-cols-2"} gap-3.5`}>
            <div>
              <label className="block text-xs font-medium text-ink mb-1.5">
                Preferred Area (Optional)
              </label>
              <select
                value={preferredArea}
                onChange={(e) => setPreferredArea(e.target.value)}
                className="w-full rounded-xl border border-stone bg-canvas px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-ink"
              >
                <option value="">Any area in {settings.city}</option>
                {areas.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-ink mb-1.5">
                {type === "rental" ? "Monthly Rent Budget" : "Budget (Optional)"}
              </label>
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full rounded-xl border border-stone bg-canvas px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-ink"
              >
                <option value="">Not decided yet</option>
                {budgets.map((b) => (
                  <option key={b.label} value={b.label}>
                    {b.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {type === "rental" ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-medium text-graphite mb-1">Type</label>
                <select
                  value={rentalPropertyType}
                  onChange={(e) => setRentalPropertyType(e.target.value)}
                  className="w-full rounded-xl border border-stone bg-canvas px-3 py-2 text-sm text-ink"
                >
                  <option>Flat</option>
                  <option>Shop</option>
                  <option>Office</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-medium text-graphite mb-1">Size</label>
                <select
                  value={rentalBhk}
                  onChange={(e) => setRentalBhk(e.target.value)}
                  className="w-full rounded-xl border border-stone bg-canvas px-3 py-2 text-sm text-ink"
                >
                  <option>1 BHK</option>
                  <option>2 BHK</option>
                  <option>3 BHK</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-medium text-graphite mb-1">Furnishing</label>
                <select
                  value={rentalFurnishing}
                  onChange={(e) => setRentalFurnishing(e.target.value)}
                  className="w-full rounded-xl border border-stone bg-canvas px-3 py-2 text-sm text-ink"
                >
                  <option>Fully furnished</option>
                  <option>Semi-furnished</option>
                  <option>Unfurnished</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-medium text-graphite mb-1">Move-in</label>
                <select
                  value={rentalMoveIn}
                  onChange={(e) => setRentalMoveIn(e.target.value)}
                  className="w-full rounded-xl border border-stone bg-canvas px-3 py-2 text-sm text-ink"
                >
                  <option>Immediately</option>
                  <option>This month</option>
                  <option>Next month</option>
                  <option>Not decided yet</option>
                </select>
              </div>
              <div className="col-span-2">
                <label className="block text-[11px] font-medium text-graphite mb-1">Who will stay</label>
                <select
                  value={rentalOccupants}
                  onChange={(e) => setRentalOccupants(e.target.value)}
                  className="w-full rounded-xl border border-stone bg-canvas px-3 py-2 text-sm text-ink"
                >
                  <option>Family</option>
                  <option>Bachelor / Just me</option>
                  <option>With friends</option>
                  <option>For a company</option>
                </select>
              </div>
            </div>
          ) : (
            !propertyTitle && (
              <div className={`grid grid-cols-1 ${compact ? "" : "sm:grid-cols-2"} gap-3.5`}>
                <div>
                  <label className="block text-xs font-medium text-ink mb-1.5">
                    Property Type (Optional)
                  </label>
                  <select
                    value={requirement}
                    onChange={(e) => setRequirement(e.target.value)}
                    className="w-full rounded-xl border border-stone bg-canvas px-3.5 py-2.5 text-sm text-ink"
                  >
                    <option value="">Any type</option>
                    <option>1 BHK</option>
                    <option>2 BHK</option>
                    <option>3 BHK</option>
                    <option>4 BHK</option>
                    <option>5 BHK / Penthouse</option>
                    <option>Commercial</option>
                    <option>Plot / Land</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-ink mb-1.5">
                    Email (Optional)
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-stone bg-canvas px-3.5 py-2.5 text-sm text-ink"
                  />
                </div>
              </div>
            )
          )}

          {type === "site-visit" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-medium text-ink mb-1.5">
                  Preferred Visit Date
                </label>
                <input
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full rounded-xl border border-stone bg-canvas px-3.5 py-2.5 text-sm text-ink"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-ink mb-1.5">
                  Preferred Time
                </label>
                <select
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  className="w-full rounded-xl border border-stone bg-canvas px-3.5 py-2.5 text-sm text-ink"
                >
                  <option value="">Anytime</option>
                  <option>Morning (9 AM – 12 PM)</option>
                  <option>Afternoon (12 PM – 4 PM)</option>
                  <option>Evening (4 PM – 7 PM)</option>
                </select>
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-ink mb-1.5">
              Message (Optional)
            </label>
            <textarea
              rows={2}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Any specific requirement or question..."
              className="w-full rounded-xl border border-stone bg-canvas px-3.5 py-2.5 text-sm text-ink focus:outline-none focus:border-ink resize-none"
            />
          </div>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl px-4 py-2.5">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full inline-flex items-center justify-center gap-2 bg-ink text-canvas py-3.5 px-6 rounded-full text-sm font-medium hover:bg-bronze transition-all duration-300 disabled:opacity-60"
      >
        <Send className="w-4 h-4" />
        <span>
          {submitting
            ? "Sending..."
            : type === "site-visit"
              ? "Schedule Site Visit"
              : type === "rental"
                ? "Find Rental Options"
                : "Submit Enquiry"}
        </span>
      </button>

      <p className="text-[11px] text-stone-dark text-center">
        Private &amp; confidential — your phone number is never shown publicly.
      </p>
    </form>
  );
}

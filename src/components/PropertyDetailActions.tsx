"use client";

import { useState } from "react";
import { Check, MessageCircle, Scale, Share2 } from "lucide-react";
import { useCompare } from "@/components/CompareContext";
import { buildWhatsAppLink } from "@/lib/utils";
import type { PropertyRecord, SiteSettings } from "@/types";

export function PropertyDetailActions({
  property,
  settings,
}: {
  property: PropertyRecord;
  settings: SiteSettings;
}) {
  const { isComparing, addToCompare, removeFromCompare } = useCompare();
  const [shared, setShared] = useState(false);
  const compared = isComparing(property.id);

  const waUrl = settings.whatsappNumber
    ? buildWhatsAppLink(
        settings.whatsappNumber,
        `Hello ${settings.companyName}, I am interested in "${property.title}" (${property.location}). Please share full details and availability.`
      )
    : null;

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShared(true);
      setTimeout(() => setShared(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="flex flex-wrap gap-3">
      <button
        type="button"
        onClick={() => (compared ? removeFromCompare(property.id) : addToCompare(property))}
        className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs uppercase tracking-[0.16em] border transition-colors ${
          compared
            ? "bg-gold text-midnight border-gold font-semibold"
            : "border-border-light text-charcoal hover:border-gold hover:text-midnight"
        }`}
      >
        <Scale className="w-3.5 h-3.5" />
        {compared ? "Added to Compare" : "Compare"}
      </button>

      <button
        type="button"
        onClick={handleShare}
        className="inline-flex items-center gap-2 px-4 py-2.5 text-xs uppercase tracking-[0.16em] border border-border-light text-charcoal hover:border-gold hover:text-midnight transition-colors"
      >
        {shared ? <Check className="w-3.5 h-3.5 text-gold" /> : <Share2 className="w-3.5 h-3.5" />}
        {shared ? "Link Copied" : "Share"}
      </button>

      {waUrl && (
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs uppercase tracking-[0.16em] bg-midnight text-gold border border-midnight hover:bg-gold hover:text-midnight transition-colors font-medium"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          WhatsApp Enquiry
        </a>
      )}
    </div>
  );
}

"use client";

import { ArrowRight } from "lucide-react";
import { useEnquiryModal } from "@/components/EnquiryModalProvider";

export function EnquiryTriggerButton({
  label = "Request Personal Callback",
  type = "general",
  requirement,
  propertyId,
  propertyTitle,
  className = "",
}: {
  label?: string;
  type?: "general" | "property" | "site-visit" | "rental";
  requirement?: string;
  propertyId?: string;
  propertyTitle?: string;
  className?: string;
}) {
  const { openEnquiry } = useEnquiryModal();
  return (
    <button
      type="button"
      onClick={() =>
        openEnquiry({
          type,
          defaultRequirement: requirement,
          propertyId,
          propertyTitle,
        })
      }
      className={
        className ||
        "inline-flex items-center gap-2 bg-gold text-midnight px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] hover:bg-gold-light transition-colors"
      }
    >
      <span>{label}</span>
      <ArrowRight className="w-4 h-4" />
    </button>
  );
}

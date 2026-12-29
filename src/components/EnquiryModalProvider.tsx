"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { X } from "lucide-react";
import { EnquiryForm } from "@/components/EnquiryForm";
import type { EnquiryType, SiteSettings } from "@/types";

interface ModalOptions {
  type?: EnquiryType;
  propertyId?: string;
  propertyTitle?: string;
  defaultRequirement?: string;
  heading?: string;
}

interface EnquiryModalContextValue {
  openEnquiry: (options?: ModalOptions) => void;
  closeEnquiry: () => void;
}

const EnquiryModalContext = createContext<EnquiryModalContextValue | null>(null);

export function EnquiryModalProvider({
  settings,
  children,
}: {
  settings: SiteSettings;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [options, setOptions] = useState<ModalOptions>({});

  const openEnquiry = (opts: ModalOptions = {}) => {
    setOptions(opts);
    setOpen(true);
  };

  const closeEnquiry = () => setOpen(false);

  return (
    <EnquiryModalContext.Provider value={{ openEnquiry, closeEnquiry }}>
      {children}
      {open && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-ink/35 backdrop-blur-sm"
          onClick={closeEnquiry}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl max-h-[92vh] overflow-y-auto bg-canvas rounded-3xl shadow-2xl border border-stone"
          >
            <div className="sticky top-0 z-10 bg-ivory px-6 sm:px-8 py-5 flex items-start justify-between gap-4 border-b border-stone rounded-t-3xl">
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-bronze-dark mb-1">
                  Private Consultation · {settings.city}
                </div>
                <h2 className="font-display font-bold text-2xl tracking-[-0.03em] text-ink">
                  {options.heading ||
                    (options.type === "site-visit"
                      ? "Schedule a Site Visit"
                      : options.type === "rental"
                        ? "Rental Property Concierge"
                        : "Request a Personal Callback")}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeEnquiry}
                className="p-2 rounded-full border border-stone bg-canvas text-ink hover:border-ink transition-colors"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <EnquiryForm
                settings={settings}
                defaultType={options.type || "general"}
                propertyId={options.propertyId}
                propertyTitle={options.propertyTitle}
                defaultRequirement={options.defaultRequirement}
                compact
              />
            </div>
          </div>
        </div>
      )}
    </EnquiryModalContext.Provider>
  );
}

export function useEnquiryModal() {
  const ctx = useContext(EnquiryModalContext);
  if (!ctx) {
    throw new Error("useEnquiryModal must be used inside EnquiryModalProvider");
  }
  return ctx;
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, MapPin } from "lucide-react";
import { formatINR } from "@/lib/utils";
import { useEnquiryModal } from "@/components/EnquiryModalProvider";
import type { CategoryRecord, PropertyRecord } from "@/types";

export function FeaturedSpotlight({
  properties,
  categories,
  city,
}: {
  properties: PropertyRecord[];
  categories: CategoryRecord[];
  city: string;
}) {
  const { openEnquiry } = useEnquiryModal();
  const hasRealProperties = properties.length > 0;

  const slides = hasRealProperties
    ? properties.slice(0, 5).map((p) => ({
        id: p.id,
        eyebrow: p.exclusive ? "Signature Listing" : "Featured Property",
        title: p.title,
        location: p.location,
        price: p.priceDisplay?.trim()
          ? p.priceDisplay
          : p.listingType === "rent"
            ? `${formatINR(p.price)} / mo`
            : formatINR(p.price, true),
        description: p.description,
        image: p.images[0] || "/images/cat-3bhk.jpg",
        href: `/properties/${p.slug}`,
        ctaLabel: "View Residence",
        specs: [
          p.bedrooms > 0 ? `${p.bedrooms} BHK` : null,
          p.bathrooms > 0 ? `${p.bathrooms} Bath` : null,
          p.carpetAreaSqFt > 0 ? `${p.carpetAreaSqFt.toLocaleString("en-IN")} sq.ft` : null,
        ].filter(Boolean) as string[],
        highlights: p.amenities.slice(0, 3),
        propertyRef: p,
      }))
    : categories.slice(0, 5).map((c, idx) => ({
        id: c.id,
        eyebrow: `Typology 0${idx + 1} · Verified on Request`,
        title: c.name,
        location: `${city}, Maharashtra`,
        price: "Private Shortlist",
        description: c.description,
        image: c.image || "/images/cat-3bhk.jpg",
        href: `/properties?category=${c.slug}`,
        ctaLabel: `Explore ${c.name}`,
        specs: [c.tagline || "Curated", "MahaRERA Checked"],
        highlights: c.highlights.slice(0, 3),
        propertyRef: undefined,
      }));

  const [index, setIndex] = useState(0);
  const active = slides[index] || slides[0];
  if (!active) return null;

  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setIndex((i) => (i + 1) % slides.length);

  return (
    <div className="bg-ivory rounded-3xl p-5 sm:p-8 lg:p-10 border border-stone/70">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Large Rounded Architectural Photograph */}
        <div className="lg:col-span-7 relative rounded-2xl overflow-hidden bg-beige aspect-[16/11]">
          <AnimatePresence mode="wait">
            <motion.img
              key={active.id}
              src={active.image}
              alt={active.title}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full object-cover"
            />
          </AnimatePresence>

          {/* Top-left floating counter */}
          <div className="absolute top-4 left-4 bg-canvas/90 backdrop-blur-md text-ink px-3.5 py-1.5 rounded-full text-[11px] font-semibold tabular-nums">
            0{index + 1} / 0{slides.length}
          </div>

          {/* Bottom-right slider controls */}
          {slides.length > 1 && (
            <div className="absolute bottom-4 right-4 flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous featured"
                className="w-10 h-10 rounded-full bg-canvas/90 backdrop-blur-md text-ink flex items-center justify-center hover:bg-ink hover:text-canvas transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next featured"
                className="w-10 h-10 rounded-full bg-canvas/90 backdrop-blur-md text-ink flex items-center justify-center hover:bg-ink hover:text-canvas transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Clean Architectural Info Stage */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-bronze-dark">
              <span className="w-2 h-2 rounded-full bg-bronze" />
              {active.eyebrow}
            </div>
            <h3 className="font-display font-bold text-3xl sm:text-4xl lg:text-[42px] tracking-[-0.035em] leading-[1.06] text-ink">
              {active.title}
            </h3>
            <div className="flex items-center gap-1.5 text-sm text-graphite">
              <MapPin className="w-4 h-4 text-bronze shrink-0" />
              <span>{active.location}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {active.specs.map((spec) => (
              <span
                key={spec}
                className="bg-canvas border border-stone px-3.5 py-1.5 rounded-full text-xs font-medium text-ink"
              >
                {spec}
              </span>
            ))}
          </div>

          <p className="text-sm text-graphite leading-relaxed line-clamp-3">
            {active.description}
          </p>

          {active.highlights.length > 0 && (
            <ul className="space-y-2 pt-1">
              {active.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2 text-xs text-ink">
                  <CheckCircle2 className="w-3.5 h-3.5 text-bronze shrink-0" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="pt-4 border-t border-stone flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-[10px] uppercase tracking-[0.18em] text-stone-dark">
                {hasRealProperties ? "Guide Price" : "Availability"}
              </div>
              <div className="font-display font-bold text-2xl text-ink tabular-nums">
                {active.price}
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Link
                href={active.href}
                className="inline-flex items-center gap-2 bg-ink text-canvas px-5 py-3 rounded-full text-xs font-medium hover:bg-bronze transition-colors"
              >
                <span>{active.ctaLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <button
                type="button"
                onClick={() =>
                  openEnquiry({
                    type: active.propertyRef ? "property" : "general",
                    propertyId: active.propertyRef?.id,
                    propertyTitle: active.propertyRef?.title,
                    defaultRequirement: active.propertyRef ? "" : active.title,
                  })
                }
                className="px-4 py-3 rounded-full border border-ink text-ink text-xs font-medium hover:bg-ink hover:text-canvas transition-colors"
              >
                Enquire
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Slim dot progress indicators */}
      {slides.length > 1 && (
        <div className="flex items-center gap-2 mt-6">
          {slides.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Select slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === index ? "w-10 bg-ink" : "w-3 bg-stone hover:bg-bronze"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

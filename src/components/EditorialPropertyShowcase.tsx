"use client";

import Link from "next/link";
import { ArrowUpRight, Bath, BedDouble, MapPin, Maximize2, Scale } from "lucide-react";
import type { PropertyRecord } from "@/types";
import { formatINR } from "@/lib/utils";
import { useCompare } from "@/components/CompareContext";
import { useEnquiryModal } from "@/components/EnquiryModalProvider";

function formatPrice(property: PropertyRecord): string {
  if (property.priceDisplay?.trim()) return property.priceDisplay;
  return property.listingType === "rent"
    ? `${formatINR(property.price)} / mo`
    : formatINR(property.price, true);
}

/**
 * Modern Architectural Showcase — large image-led alternating layouts
 * replacing repetitive uniform property cards.
 */
export function EditorialPropertyShowcase({ properties }: { properties: PropertyRecord[] }) {
  const { isComparing, addToCompare, removeFromCompare } = useCompare();
  const { openEnquiry } = useEnquiryModal();

  if (properties.length === 0) return null;

  return (
    <div className="space-y-12">
      {properties.map((property, idx) => {
        const compared = isComparing(property.id);
        const img = property.images[0] || "/images/cat-3bhk.jpg";
        const priceLabel = formatPrice(property);
        const isPanoramic = idx % 3 === 0;
        const isFlipped = idx % 3 === 2;

        if (isPanoramic) {
          return (
            <article
              key={property.id}
              className="group bg-ivory rounded-3xl p-4 sm:p-6 border border-stone/70 space-y-5"
            >
              <div className="relative aspect-[16/9] sm:aspect-[21/9] rounded-2xl overflow-hidden bg-beige arch-frame">
                <Link href={`/properties/${property.slug}`} className="block w-full h-full">
                  <img src={img} alt={property.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
                </Link>

                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  <span className="bg-canvas/92 backdrop-blur-md text-ink px-3.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-[0.16em]">
                    {property.listingType === "rent" ? "For Rent" : "For Sale"}
                  </span>
                  {property.exclusive && (
                    <span className="bg-bronze text-canvas px-3.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-[0.16em]">
                      Featured
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => (compared ? removeFromCompare(property.id) : addToCompare(property))}
                  className={`absolute top-4 right-4 p-2.5 rounded-full transition-colors ${
                    compared
                      ? "bg-ink text-canvas"
                      : "bg-canvas/90 backdrop-blur-md text-ink hover:bg-ink hover:text-canvas"
                  }`}
                  aria-label="Toggle compare"
                >
                  <Scale className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-end px-2">
                <div className="lg:col-span-7 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs text-graphite">
                    <MapPin className="w-3.5 h-3.5 text-bronze" />
                    <span>{property.location}</span>
                    <span className="text-stone">·</span>
                    <span className="capitalize">{property.category.replace(/-/g, " ")}</span>
                  </div>
                  <Link href={`/properties/${property.slug}`}>
                    <h3 className="font-display font-bold text-2xl sm:text-4xl tracking-[-0.03em] text-ink group-hover:text-bronze-dark transition-colors">
                      {property.title}
                    </h3>
                  </Link>
                  <p className="text-sm text-graphite line-clamp-2 max-w-2xl">
                    {property.description}
                  </p>
                </div>

                <div className="lg:col-span-5 flex flex-wrap lg:justify-end items-center gap-4">
                  <div className="lg:text-right mr-auto lg:mr-2">
                    <div className="font-display font-bold text-2xl sm:text-3xl text-ink tabular-nums">
                      {priceLabel}
                    </div>
                    <div className="text-xs text-stone-dark">
                      {[
                        property.bedrooms > 0 ? `${property.bedrooms} BHK` : null,
                        property.carpetAreaSqFt > 0
                          ? `${property.carpetAreaSqFt.toLocaleString("en-IN")} sq.ft`
                          : null,
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </div>
                  </div>
                  <Link
                    href={`/properties/${property.slug}`}
                    className="inline-flex items-center gap-2 bg-ink text-canvas px-5 py-3 rounded-full text-xs font-medium hover:bg-bronze transition-colors"
                  >
                    <span>Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      openEnquiry({
                        type: "property",
                        propertyId: property.id,
                        propertyTitle: property.title,
                      })
                    }
                    className="px-5 py-3 rounded-full border border-stone bg-canvas text-ink text-xs font-medium hover:border-ink transition-colors"
                  >
                    Enquire
                  </button>
                </div>
              </div>
            </article>
          );
        }

        // Split 7 / 5 Architectural Spread
        return (
          <article
            key={property.id}
            className="group grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center bg-canvas border border-stone/70 rounded-3xl p-4 sm:p-6"
          >
            <div className={`lg:col-span-7 relative rounded-2xl overflow-hidden bg-beige aspect-[16/10] arch-frame ${isFlipped ? "lg:order-2" : ""}`}>
              <Link href={`/properties/${property.slug}`} className="block w-full h-full">
                <img src={img} alt={property.title} className="w-full h-full object-cover" />
              </Link>
              <button
                type="button"
                onClick={() => (compared ? removeFromCompare(property.id) : addToCompare(property))}
                className={`absolute top-4 right-4 p-2.5 rounded-full transition-colors ${
                  compared
                    ? "bg-ink text-canvas"
                    : "bg-canvas/90 backdrop-blur-md text-ink hover:bg-ink hover:text-canvas"
                }`}
                aria-label="Toggle compare"
              >
                <Scale className="w-4 h-4" />
              </button>
            </div>

            <div className={`lg:col-span-5 space-y-5 px-2 ${isFlipped ? "lg:order-1" : ""}`}>
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-ivory border border-stone px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-[0.14em] text-ink">
                  {property.listingType === "rent" ? "Rent" : "Sale"}
                </span>
                <span className="text-[11px] uppercase tracking-[0.14em] text-bronze-dark font-medium">
                  {property.category.replace(/-/g, " ")}
                </span>
              </div>

              <Link href={`/properties/${property.slug}`}>
                <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.03em] text-ink leading-tight group-hover:text-bronze-dark transition-colors">
                  {property.title}
                </h3>
              </Link>

              <div className="flex items-center gap-1.5 text-sm text-graphite">
                <MapPin className="w-4 h-4 text-bronze shrink-0" />
                <span>{property.location}</span>
              </div>

              <p className="text-sm text-graphite leading-relaxed line-clamp-3">
                {property.description}
              </p>

              <div className="flex flex-wrap gap-4 py-4 border-y border-stone/70 text-xs font-medium text-ink">
                <span className="inline-flex items-center gap-1.5">
                  <BedDouble className="w-4 h-4 text-bronze" />
                  {property.bedrooms > 0 ? `${property.bedrooms} BHK` : "—"}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Bath className="w-4 h-4 text-bronze" />
                  {property.bathrooms > 0 ? `${property.bathrooms} Bath` : "—"}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Maximize2 className="w-4 h-4 text-bronze" />
                  {property.carpetAreaSqFt > 0
                    ? `${property.carpetAreaSqFt.toLocaleString("en-IN")} sq.ft`
                    : "—"}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="font-display font-bold text-2xl text-ink tabular-nums">
                  {priceLabel}
                </div>
                <div className="flex items-center gap-2">
                  <Link
                    href={`/properties/${property.slug}`}
                    className="inline-flex items-center gap-1.5 bg-ink text-canvas px-5 py-2.5 rounded-full text-xs font-medium hover:bg-bronze transition-colors"
                  >
                    <span>Explore</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      openEnquiry({
                        type: "property",
                        propertyId: property.id,
                        propertyTitle: property.title,
                      })
                    }
                    className="px-4 py-2.5 rounded-full border border-stone text-ink text-xs font-medium hover:border-ink transition-colors"
                  >
                    Enquire
                  </button>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

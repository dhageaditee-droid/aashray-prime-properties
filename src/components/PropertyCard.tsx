"use client";

import Link from "next/link";
import { Bath, BedDouble, MapPin, Maximize2, Scale, ArrowUpRight } from "lucide-react";
import type { PropertyRecord } from "@/types";
import { formatINR } from "@/lib/utils";
import { useCompare } from "@/components/CompareContext";
import { useEnquiryModal } from "@/components/EnquiryModalProvider";

export function PropertyCard({ property }: { property: PropertyRecord }) {
  const { isComparing, addToCompare, removeFromCompare } = useCompare();
  const { openEnquiry } = useEnquiryModal();
  const compared = isComparing(property.id);

  const coverImage = property.images[0] || "/images/cat-3bhk.jpg";
  const priceLabel = property.priceDisplay?.trim()
    ? property.priceDisplay
    : property.listingType === "rent"
      ? `${formatINR(property.price)} / mo`
      : formatINR(property.price, true);

  return (
    <article className="group bg-white border border-border-light hover:border-gold/70 transition-all duration-500 flex flex-col overflow-hidden">
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-midnight">
        <Link href={`/properties/${property.slug}`} className="block w-full h-full">
          <img
            src={coverImage}
            alt={property.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-midnight/70 via-transparent to-transparent" />
        </Link>

        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
          <span className="bg-midnight/90 text-gold border border-gold/40 px-3 py-1 text-[10px] uppercase tracking-[0.2em]">
            {property.listingType === "rent" ? "For Rent" : "For Sale"}
          </span>
          {property.exclusive && (
            <span className="bg-gold text-midnight px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em]">
              Exclusive
            </span>
          )}
          {property.status !== "available" && (
            <span className="bg-charcoal text-white px-3 py-1 text-[10px] uppercase tracking-[0.2em]">
              {property.status}
            </span>
          )}
        </div>

        {/* Compare toggle */}
        <button
          type="button"
          onClick={() =>
            compared ? removeFromCompare(property.id) : addToCompare(property)
          }
          className={`absolute top-4 right-4 p-2 transition-colors border ${
            compared
              ? "bg-gold text-midnight border-gold"
              : "bg-midnight/75 text-white border-white/25 hover:border-gold hover:text-gold"
          }`}
          title={compared ? "Remove from comparison" : "Add to comparison"}
          aria-label={compared ? "Remove from comparison" : "Add to comparison"}
        >
          <Scale className="w-4 h-4" />
        </button>

        {/* Price on image */}
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2 text-white">
          <div className="font-serif text-2xl leading-none">{priceLabel}</div>
          <span className="text-[10px] uppercase tracking-[0.2em] text-gold/95">
            {property.category.replace(/-/g, " ")}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-1.5 text-xs text-muted mb-2">
          <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
          <span className="truncate">{property.location}</span>
        </div>

        <Link href={`/properties/${property.slug}`}>
          <h3 className="font-serif text-xl text-midnight group-hover:text-gold-dark transition-colors line-clamp-2 mb-4">
            {property.title}
          </h3>
        </Link>

        {/* Specs */}
        <div className="grid grid-cols-3 gap-2 py-3.5 border-y border-border-light text-xs text-charcoal mb-5">
          <div className="flex items-center gap-1.5">
            <BedDouble className="w-3.5 h-3.5 text-gold shrink-0" />
            <span>{property.bedrooms > 0 ? `${property.bedrooms} BHK` : "—"}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Bath className="w-3.5 h-3.5 text-gold shrink-0" />
            <span>{property.bathrooms > 0 ? `${property.bathrooms} Bath` : "—"}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Maximize2 className="w-3.5 h-3.5 text-gold shrink-0" />
            <span className="truncate">
              {property.carpetAreaSqFt > 0
                ? `${property.carpetAreaSqFt.toLocaleString("en-IN")} sq.ft`
                : "—"}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-auto grid grid-cols-2 gap-3">
          <Link
            href={`/properties/${property.slug}`}
            className="inline-flex items-center justify-center gap-1.5 border border-midnight text-midnight py-2.5 px-3 text-[11px] font-medium uppercase tracking-[0.16em] hover:bg-midnight hover:text-white transition-colors"
          >
            View Details
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={() =>
              openEnquiry({
                type: "property",
                propertyId: property.id,
                propertyTitle: property.title,
                heading: "Enquire About Property",
              })
            }
            className="bg-gold text-midnight py-2.5 px-3 text-[11px] font-semibold uppercase tracking-[0.16em] hover:bg-gold-light transition-colors"
          >
            Enquire Now
          </button>
        </div>
      </div>
    </article>
  );
}

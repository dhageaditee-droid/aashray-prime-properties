"use client";

import Link from "next/link";
import { Scale, Trash2, ArrowRight, X } from "lucide-react";
import { useCompare } from "@/components/CompareContext";
import { formatINR } from "@/lib/utils";
import { useEnquiryModal } from "@/components/EnquiryModalProvider";

export default function ComparePage() {
  const { items, removeFromCompare, clearCompare } = useCompare();
  const { openEnquiry } = useEnquiryModal();

  const rows = [
    { label: "Listing Type", render: (p: (typeof items)[number]) => (p.listingType === "rent" ? "For Rent" : "For Sale") },
    { label: "Price", render: (p: (typeof items)[number]) => p.priceDisplay?.trim() ? p.priceDisplay : p.listingType === "rent" ? `${formatINR(p.price)} / mo` : formatINR(p.price, true) },
    { label: "Location", render: (p: (typeof items)[number]) => p.location },
    { label: "Category", render: (p: (typeof items)[number]) => p.category.replace(/-/g, " ") },
    { label: "Bedrooms", render: (p: (typeof items)[number]) => (p.bedrooms > 0 ? `${p.bedrooms} BHK` : "—") },
    { label: "Bathrooms", render: (p: (typeof items)[number]) => (p.bathrooms > 0 ? String(p.bathrooms) : "—") },
    { label: "Carpet Area", render: (p: (typeof items)[number]) => (p.carpetAreaSqFt > 0 ? `${p.carpetAreaSqFt.toLocaleString("en-IN")} sq.ft` : "—") },
    { label: "Furnishing", render: (p: (typeof items)[number]) => p.furnishing || "—" },
    { label: "Parking", render: (p: (typeof items)[number]) => p.parking || "—" },
    { label: "Possession", render: (p: (typeof items)[number]) => p.possession || "—" },
    { label: "Facing", render: (p: (typeof items)[number]) => p.facing || "—" },
    { label: "MahaRERA", render: (p: (typeof items)[number]) => p.reraId || "On request" },
  ];

  return (
    <div className="bg-canvas min-h-screen">
      <section className="pt-32 sm:pt-36 pb-10 bg-ivory border-b border-stone/70">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze-dark">
              Decision Tool
            </div>
            <h1 className="font-display font-bold text-4xl sm:text-6xl tracking-[-0.045em] text-ink">
              Compare Properties
            </h1>
          </div>
          {items.length > 0 && (
            <button
              type="button"
              onClick={clearCompare}
              className="inline-flex items-center gap-2 rounded-full border border-stone bg-canvas px-4 py-2 text-xs font-medium text-graphite hover:border-ink hover:text-ink self-start sm:self-auto"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear All</span>
            </button>
          )}
        </div>
      </section>

      <section className="py-12 sm:py-16 max-w-[1440px] mx-auto px-4 sm:px-8">
        {items.length === 0 ? (
          <div className="bg-ivory border border-stone rounded-3xl p-12 text-center space-y-5 max-w-xl mx-auto">
            <Scale className="w-8 h-8 text-bronze mx-auto" />
            <h2 className="font-display font-bold text-2xl text-ink">No properties selected</h2>
            <p className="text-sm text-graphite leading-relaxed">
              Click the scale icon on up to 4 properties to compare pricing, area, bedrooms, and
              amenities side by side.
            </p>
            <Link
              href="/properties"
              className="inline-flex items-center gap-2 bg-ink text-canvas px-6 py-3 rounded-full text-xs font-medium hover:bg-bronze transition-colors"
            >
              <span>Browse Properties</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto bg-canvas border border-stone rounded-3xl">
            <table className="w-full min-w-[700px] border-collapse">
              <thead>
                <tr className="bg-ivory">
                  <th className="p-6 text-left text-[11px] uppercase tracking-[0.16em] text-stone-dark border-b border-r border-stone/70 w-44 align-top font-semibold">
                    Specification
                  </th>
                  {items.map((item) => (
                    <th key={item.id} className="p-6 text-left border-b border-r last:border-r-0 border-stone/70 align-top min-w-[230px]">
                      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-beige mb-4">
                        <img src={item.images[0] || "/images/cat-3bhk.jpg"} alt={item.title} className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => removeFromCompare(item.id)}
                          className="absolute top-2.5 right-2.5 bg-canvas/90 text-ink p-1.5 rounded-full hover:bg-ink hover:text-canvas"
                          aria-label="Remove"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <Link href={`/properties/${item.slug}`} className="font-display font-bold text-lg text-ink hover:text-bronze-dark block mb-3">
                        {item.title}
                      </Link>
                      <button
                        type="button"
                        onClick={() => openEnquiry({ type: "property", propertyId: item.id, propertyTitle: item.title })}
                        className="w-full bg-ink text-canvas py-2.5 rounded-full text-xs font-medium hover:bg-bronze transition-colors"
                      >
                        Enquire Now
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.label} className="hover:bg-ivory/50">
                    <td className="p-4 text-xs font-semibold text-stone-dark border-b border-r border-stone/60">{row.label}</td>
                    {items.map((item) => (
                      <td key={`${item.id}-${row.label}`} className="p-4 text-sm text-ink border-b border-r last:border-r-0 border-stone/60 capitalize">
                        {row.render(item)}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <td className="p-4 text-xs font-semibold text-stone-dark border-r border-stone/60 align-top">Amenities</td>
                  {items.map((item) => (
                    <td key={`${item.id}-amenities`} className="p-4 text-xs text-graphite border-r last:border-r-0 border-stone/60 align-top leading-relaxed">
                      {item.amenities.length > 0 ? item.amenities.join(", ") : "—"}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";

const FEATURED_DESTINATIONS = [
  {
    name: "Gangapur Road",
    character: "Nashik's most coveted tree-lined residential & riverfront corridor",
    image: "/images/cat-3bhk.jpg",
    code: "NK — 01",
  },
  {
    name: "College Road",
    character: "Cosmopolitan heart with premier residences, dining & boutiques",
    image: "/images/cat-2bhk.jpg",
    code: "NK — 02",
  },
  {
    name: "Mahatma Nagar",
    character: "Quiet, established bungalows and discerning family addresses",
    image: "/images/cat-4bhk.jpg",
    code: "NK — 03",
  },
  {
    name: "Indira Nagar",
    character: "Connected suburban calm with contemporary gated developments",
    image: "/images/cat-1bhk.jpg",
    code: "NK — 04",
  },
  {
    name: "Ashoka Marg",
    character: "Modern commercial energy meeting elevated urban living",
    image: "/images/cat-commercial.jpg",
    code: "NK — 05",
  },
  {
    name: "Panchavati",
    character: "Timeless heritage quarters alongside serene green fringes",
    image: "/images/cat-plots.jpg",
    code: "NK — 06",
  },
];

export function DestinationAtlas({ allAreas }: { allAreas: string[] }) {
  const [selected, setSelected] = useState(FEATURED_DESTINATIONS[0]);
  const otherAreas = allAreas.filter(
    (a) =>
      !a.toLowerCase().includes("other") &&
      !FEATURED_DESTINATIONS.some((d) => d.name === a)
  );

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        {/* Left: Destination Preview Frame */}
        <div className="lg:col-span-7 relative min-h-[380px] sm:min-h-[480px] overflow-hidden bg-forest-deep">
          <img
            src={selected.image}
            alt={selected.name}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-forest-deep/20 to-transparent" />
          <div className="absolute top-6 left-6 text-[10px] uppercase tracking-[0.32em] text-ivory/80 bg-forest-deep/65 backdrop-blur-sm px-3.5 py-1.5 border border-ivory/20">
            {selected.code} · Nashik
          </div>
          <div className="absolute bottom-7 left-7 right-7 text-ivory space-y-3">
            <div className="flex items-center gap-2 text-champagne text-xs uppercase tracking-[0.22em]">
              <MapPin className="w-3.5 h-3.5" />
              <span>Featured Locality</span>
            </div>
            <h3 className="font-serif text-4xl sm:text-5xl font-light">{selected.name}</h3>
            <p className="text-sm text-ivory/80 max-w-lg font-light leading-relaxed">
              {selected.character}
            </p>
            <div className="pt-2">
              <Link
                href={`/properties?area=${encodeURIComponent(selected.name)}`}
                className="editorial-link text-[11px] uppercase tracking-[0.26em] text-champagne hover:text-ivory"
              >
                <span>Explore {selected.name}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Right: Typographic Selector Ledger */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div className="divide-y divide-stone/70 border-y border-stone/70">
            {FEATURED_DESTINATIONS.map((dest) => {
              const active = dest.name === selected.name;
              return (
                <button
                  key={dest.name}
                  type="button"
                  onMouseEnter={() => setSelected(dest)}
                  onClick={() => setSelected(dest)}
                  className="w-full py-4 sm:py-5 flex items-center justify-between text-left group transition-colors"
                >
                  <div>
                    <span
                      className={`font-serif text-2xl sm:text-3xl transition-all ${
                        active ? "text-forest italic" : "text-charcoal/70 group-hover:text-forest"
                      }`}
                    >
                      {dest.name}
                    </span>
                  </div>
                  <span
                    className={`text-[10px] uppercase tracking-[0.24em] ${
                      active ? "text-champagne-deep font-semibold" : "text-stone-dark"
                    }`}
                  >
                    {dest.code}
                  </span>
                </button>
              );
            })}
          </div>

          {otherAreas.length > 0 && (
            <div className="pt-7">
              <div className="text-[10px] uppercase tracking-[0.28em] text-stone-dark mb-3">
                Also Serving Across Nashik
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-ink-muted">
                {otherAreas.map((area) => (
                  <Link
                    key={area}
                    href={`/properties?area=${encodeURIComponent(area)}`}
                    className="hover:text-forest underline underline-offset-4 decoration-stone hover:decoration-forest transition-colors"
                  >
                    {area}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

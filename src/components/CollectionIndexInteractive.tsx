"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { CategoryRecord } from "@/types";

export function CollectionIndexInteractive({ categories }: { categories: CategoryRecord[] }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = categories[activeIdx] || categories[0];
  if (!active) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
      {/* Left: Oversized Editorial Typographic Index */}
      <div className="lg:col-span-6 divide-y divide-stone/70 border-y border-stone/70">
        {categories.map((cat, idx) => {
          const isActive = idx === activeIdx;
          return (
            <button
              key={cat.id}
              type="button"
              onMouseEnter={() => setActiveIdx(idx)}
              onFocus={() => setActiveIdx(idx)}
              onClick={() => setActiveIdx(idx)}
              className="w-full text-left py-5 sm:py-6 flex items-baseline justify-between gap-4 group transition-colors"
            >
              <div className="flex items-baseline gap-4 sm:gap-7">
                <span
                  className={`text-[11px] tracking-[0.26em] font-sans transition-colors ${
                    isActive ? "text-champagne-deep font-semibold" : "text-stone-dark"
                  }`}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div>
                  <span
                    className={`font-serif text-3xl sm:text-4xl lg:text-[42px] leading-none transition-all duration-300 ${
                      isActive
                        ? "text-forest italic font-normal"
                        : "text-charcoal/70 font-light group-hover:text-forest"
                    }`}
                  >
                    {cat.name}
                  </span>
                  <div className="text-[11px] uppercase tracking-[0.22em] text-stone-dark mt-1.5">
                    {cat.tagline}
                  </div>
                </div>
              </div>
              <ArrowUpRight
                className={`w-5 h-5 shrink-0 transition-all duration-300 ${
                  isActive
                    ? "text-forest translate-x-0.5 -translate-y-0.5 opacity-100"
                    : "text-stone-dark opacity-40 group-hover:opacity-100"
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Right: Dynamic Full-Height Architectural Plate */}
      <div className="lg:col-span-6 lg:sticky lg:top-28">
        <div className="relative aspect-[4/4.3] overflow-hidden bg-forest-deep">
          <AnimatePresence mode="wait">
            <motion.img
              key={active.id}
              src={active.image || "/images/cat-3bhk.jpg"}
              alt={active.name}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full object-cover"
            />
          </AnimatePresence>

          <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/15 to-transparent" />

          <div className="absolute bottom-0 inset-x-0 p-7 sm:p-10 text-ivory space-y-4">
            <div className="text-[10px] uppercase tracking-[0.32em] text-champagne">
              {active.badge}
            </div>
            <h3 className="font-serif text-3xl sm:text-4xl font-light">{active.name}</h3>
            <p className="text-sm text-ivory/80 leading-relaxed max-w-md font-light">
              {active.description}
            </p>
            <div className="pt-2">
              <Link
                href={`/properties?category=${active.slug}`}
                className="editorial-link text-[11px] uppercase tracking-[0.26em] text-champagne hover:text-ivory transition-colors"
              >
                <span>View {active.name}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

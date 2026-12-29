"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { CategoryRecord } from "@/types";

const FILTER_GROUPS = [
  { id: "all", label: "All Types" },
  { id: "homes", label: "1–3 BHK Homes" },
  { id: "luxury", label: "4–5 BHK & Penthouses" },
  { id: "commercial", label: "Commercial" },
  { id: "land", label: "Plots & Land" },
] as const;

type GroupId = (typeof FILTER_GROUPS)[number]["id"];

function matchesGroup(cat: CategoryRecord, group: GroupId): boolean {
  if (group === "all") return true;
  const s = cat.slug.toLowerCase();
  if (group === "homes") return s.includes("1-bhk") || s.includes("2-bhk") || s.includes("3-bhk");
  if (group === "luxury") return s.includes("4-bhk") || s.includes("5-bhk") || s.includes("penthouse") || s.includes("villa");
  if (group === "commercial") return s.includes("commercial");
  if (group === "land") return s.includes("plot") || s.includes("land");
  return true;
}

export function PropertyTypeExplorer({ categories }: { categories: CategoryRecord[] }) {
  const [group, setGroup] = useState<GroupId>("all");
  const visible = categories.filter((c) => matchesGroup(c, group));

  return (
    <div className="space-y-10">
      {/* Crisp Pill Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {FILTER_GROUPS.map((g) => {
          const active = group === g.id;
          return (
            <button
              key={g.id}
              type="button"
              onClick={() => setGroup(g.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-medium transition-all duration-300 border ${
                active
                  ? "bg-ink text-canvas border-ink"
                  : "bg-canvas text-graphite border-stone hover:border-ink hover:text-ink"
              }`}
            >
              {g.label}
            </button>
          );
        })}
      </div>

      {/* Asymmetrical Editorial Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-12 gap-5">
        <AnimatePresence mode="popLayout">
          {visible.map((cat, idx) => {
            const isWide =
              visible.length >= 4
                ? idx === 0 || idx === 3 || idx === 6
                : visible.length === 3
                  ? idx === 0
                  : visible.length === 2
                    ? true
                    : true;
            const colSpan =
              visible.length === 1
                ? "md:col-span-12"
                : visible.length === 2
                  ? "md:col-span-6"
                  : isWide
                    ? "md:col-span-7"
                    : "md:col-span-5";

            return (
              <motion.div
                layout
                key={cat.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className={colSpan}
              >
                <Link
                  href={`/properties?category=${cat.slug}`}
                  className="group block relative rounded-2xl overflow-hidden bg-beige aspect-[16/10] md:aspect-auto md:h-[360px] arch-frame"
                >
                  <img
                    src={cat.image || "/images/cat-3bhk.jpg"}
                    alt={cat.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-ink/10 to-transparent" />

                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center gap-1.5 bg-canvas/90 backdrop-blur-md text-ink px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-[0.14em]">
                      <span className="w-1.5 h-1.5 rounded-full bg-bronze" />
                      {cat.tagline || "Curated"}
                    </span>
                  </div>

                  <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-canvas/90 backdrop-blur-md text-ink flex items-center justify-center transition-all duration-300 group-hover:bg-ink group-hover:text-canvas">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>

                  <div className="absolute bottom-5 left-5 right-5 text-canvas space-y-1">
                    <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.03em]">
                      {cat.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-canvas/80 line-clamp-1 max-w-lg">
                      {cat.description}
                    </p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

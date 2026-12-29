"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, MapPin, Building2, Wallet, Search } from "lucide-react";
import { BUY_BUDGET_OPTIONS, RENT_BUDGET_OPTIONS } from "@/config/siteConfig";
import type { CategoryRecord } from "@/types";

export function HeroSearchBar({
  categories,
  serviceAreas,
}: {
  categories: CategoryRecord[];
  serviceAreas: string[];
}) {
  const router = useRouter();
  const [listingType, setListingType] = useState<"buy" | "rent">("buy");
  const [area, setArea] = useState("");
  const [category, setCategory] = useState("");
  const [budgetIdx, setBudgetIdx] = useState("");

  const budgets = listingType === "rent" ? RENT_BUDGET_OPTIONS : BUY_BUDGET_OPTIONS;

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    params.set("listingType", listingType);
    if (area) params.set("area", area);
    if (category) params.set("category", category);
    if (budgetIdx !== "") {
      const selected = budgets[Number(budgetIdx)];
      if (selected) {
        if (selected.min > 0) params.set("minPrice", String(selected.min));
        params.set("maxPrice", String(selected.max));
      }
    }
    router.push(`/properties?${params.toString()}`);
  };

  return (
    <form
      onSubmit={handleSearch}
      className="bg-canvas border border-stone rounded-3xl p-5 sm:p-6 shadow-[0_12px_36px_rgba(28,27,25,0.06)] space-y-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex bg-ivory p-1 rounded-full border border-stone/60">
          {(["buy", "rent"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => {
                setListingType(mode);
                setBudgetIdx("");
              }}
              className={`px-5 py-2 rounded-full text-xs font-medium transition-all ${
                listingType === mode
                  ? "bg-canvas text-ink shadow-sm font-semibold"
                  : "text-graphite hover:text-ink"
              }`}
            >
              {mode === "buy" ? "Buy Property" : "Rent a Property"}
            </button>
          ))}
        </div>
        <span className="text-xs text-stone-dark hidden sm:inline">
          Find your match in 4 simple steps
        </span>
      </div>

      {/* Explicit 4-Step Property Finder */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 items-stretch">
        {/* Step 1: Location */}
        <label className="block bg-ivory/70 border border-stone/80 rounded-2xl px-4 py-3 cursor-pointer hover:border-bronze transition-colors">
          <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-bronze-dark mb-1">
            <MapPin className="w-3.5 h-3.5" />
            <span>Step 1 · Choose Location</span>
          </div>
          <select
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className="w-full bg-transparent text-sm font-semibold text-ink focus:outline-none cursor-pointer"
          >
            <option value="">All Nashik Areas</option>
            {serviceAreas.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
        </label>

        {/* Step 2: Property Type */}
        <label className="block bg-ivory/70 border border-stone/80 rounded-2xl px-4 py-3 cursor-pointer hover:border-bronze transition-colors">
          <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-bronze-dark mb-1">
            <Building2 className="w-3.5 h-3.5" />
            <span>Step 2 · Property Type</span>
          </div>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full bg-transparent text-sm font-semibold text-ink focus:outline-none cursor-pointer"
          >
            <option value="">All Property Types</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </label>

        {/* Step 3: Budget */}
        <label className="block bg-ivory/70 border border-stone/80 rounded-2xl px-4 py-3 cursor-pointer hover:border-bronze transition-colors">
          <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-bronze-dark mb-1">
            <Wallet className="w-3.5 h-3.5" />
            <span>Step 3 · Select Budget</span>
          </div>
          <select
            value={budgetIdx}
            onChange={(e) => setBudgetIdx(e.target.value)}
            className="w-full bg-transparent text-sm font-semibold text-ink focus:outline-none cursor-pointer"
          >
            <option value="">Any Budget</option>
            {budgets.map((b, i) => (
              <option key={b.label} value={String(i)}>
                {b.label}
              </option>
            ))}
          </select>
        </label>

        {/* Step 4: View Matching Properties */}
        <button
          type="submit"
          className="bg-ink text-canvas rounded-2xl px-5 py-3.5 flex flex-col justify-center items-center gap-1 hover:bg-bronze transition-colors duration-300 text-center"
        >
          <span className="text-[10px] uppercase tracking-[0.16em] text-canvas/70 inline-flex items-center gap-1">
            <Search className="w-3 h-3" /> Step 4
          </span>
          <span className="text-sm font-semibold inline-flex items-center gap-1.5">
            View Matching Properties
            <ArrowRight className="w-4 h-4" />
          </span>
        </button>
      </div>
    </form>
  );
}

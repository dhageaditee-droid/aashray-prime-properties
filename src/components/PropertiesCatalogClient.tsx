"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight, RotateCcw, Search, ShieldCheck } from "lucide-react";
import { BUY_BUDGET_OPTIONS, RENT_BUDGET_OPTIONS } from "@/config/siteConfig";
import { EditorialPropertyShowcase } from "@/components/EditorialPropertyShowcase";
import { useEnquiryModal } from "@/components/EnquiryModalProvider";
import type { CategoryRecord, PropertyRecord, SiteSettings } from "@/types";

interface Props {
  initialProperties: PropertyRecord[];
  categories: CategoryRecord[];
  settings: SiteSettings;
  initialFilters: {
    q: string;
    category: string;
    listingType: "all" | "buy" | "rent";
    area: string;
    minPrice: string;
    maxPrice: string;
    bedrooms: string;
    exclusive: string;
    sort: string;
  };
}

export function PropertiesCatalogClient({
  initialProperties,
  categories,
  settings,
  initialFilters,
}: Props) {
  const router = useRouter();
  const { openEnquiry } = useEnquiryModal();

  const [properties, setProperties] = useState<PropertyRecord[]>(initialProperties);
  const [loading, setLoading] = useState(false);

  const [q, setQ] = useState(initialFilters.q);
  const [listingType, setListingType] = useState<"all" | "buy" | "rent">(
    initialFilters.listingType
  );
  const [category, setCategory] = useState(initialFilters.category);
  const [area, setArea] = useState(initialFilters.area);
  const [bedrooms, setBedrooms] = useState(initialFilters.bedrooms);
  const [budgetKey, setBudgetKey] = useState(() => {
    if (!initialFilters.minPrice && !initialFilters.maxPrice) return "";
    const list = initialFilters.listingType === "rent" ? RENT_BUDGET_OPTIONS : BUY_BUDGET_OPTIONS;
    const found = list.findIndex(
      (b) =>
        String(b.min) === (initialFilters.minPrice || "0") &&
        String(b.max) === initialFilters.maxPrice
    );
    return found >= 0 ? String(found) : "";
  });
  const [exclusiveOnly, setExclusiveOnly] = useState(initialFilters.exclusive === "true");
  const [sort, setSort] = useState(initialFilters.sort || "newest");

  const budgets = useMemo(
    () => (listingType === "rent" ? RENT_BUDGET_OPTIONS : BUY_BUDGET_OPTIONS),
    [listingType]
  );

  const fetchFiltered = async (overrideParams?: URLSearchParams) => {
    const params = overrideParams ?? new URLSearchParams();
    if (!overrideParams) {
      if (q.trim()) params.set("q", q.trim());
      if (listingType !== "all") params.set("listingType", listingType);
      if (category) params.set("category", category);
      if (area) params.set("area", area);
      if (bedrooms) params.set("bedrooms", bedrooms);
      if (exclusiveOnly) params.set("exclusive", "true");
      if (sort && sort !== "newest") params.set("sort", sort);
      if (budgetKey !== "") {
        const b = budgets[Number(budgetKey)];
        if (b) {
          if (b.min > 0) params.set("minPrice", String(b.min));
          params.set("maxPrice", String(b.max));
        }
      }
    }

    setLoading(true);
    try {
      const qs = params.toString();
      router.replace(qs ? `/properties?${qs}` : "/properties", { scroll: false });
      const res = await fetch(`/api/properties${qs ? `?${qs}` : ""}`);
      if (res.ok) {
        const data = await res.json();
        setProperties(Array.isArray(data.properties) ? data.properties : []);
      }
    } finally {
      setLoading(false);
    }
  };

  const isFirstRender = useRef(true);
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const timer = setTimeout(() => {
      void fetchFiltered();
    }, 180);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [listingType, category, area, bedrooms, budgetKey, exclusiveOnly, sort]);

  const resetFilters = () => {
    setQ("");
    setListingType("all");
    setCategory("");
    setArea("");
    setBedrooms("");
    setBudgetKey("");
    setExclusiveOnly(false);
    setSort("newest");
    void fetchFiltered(new URLSearchParams());
  };

  const activeCategoryObj = categories.find((c) => c.slug === category);

  return (
    <div className="space-y-12">
      {/* Modern Rounded Filter Studio */}
      <div className="bg-ivory border border-stone rounded-3xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: "all", label: "All" },
                { id: "buy", label: "Buy" },
                { id: "rent", label: "Rent" },
              ] as const
            ).map((mode) => (
              <button
                key={mode.id}
                type="button"
                onClick={() => {
                  setListingType(mode.id);
                  setBudgetKey("");
                }}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-colors border ${
                  listingType === mode.id
                    ? "bg-ink text-canvas border-ink"
                    : "bg-canvas text-graphite border-stone hover:border-ink"
                }`}
              >
                {mode.label}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setExclusiveOnly((v) => !v)}
              className={`px-4 py-2 rounded-full text-xs font-medium border transition-colors ${
                exclusiveOnly
                  ? "bg-bronze text-canvas border-bronze"
                  : "bg-canvas text-graphite border-stone hover:border-bronze"
              }`}
            >
              Featured Only
            </button>
          </div>

          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 text-xs text-graphite hover:text-ink transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset filters</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void fetchFiltered();
            }}
            className="lg:col-span-2 relative"
          >
            <Search className="w-4 h-4 text-stone-dark absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search locality, title, keyword..."
              className="w-full rounded-full bg-canvas border border-stone pl-10 pr-4 py-2.5 text-sm text-ink focus:outline-none focus:border-ink"
            />
          </form>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-full bg-canvas border border-stone px-4 py-2.5 text-sm text-ink focus:outline-none focus:border-ink cursor-pointer"
          >
            <option value="">All Property Types</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>

          <select
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className="w-full rounded-full bg-canvas border border-stone px-4 py-2.5 text-sm text-ink focus:outline-none focus:border-ink cursor-pointer"
          >
            <option value="">All Localities</option>
            {settings.serviceAreas.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>

          <select
            value={budgetKey}
            onChange={(e) => setBudgetKey(e.target.value)}
            className="w-full rounded-full bg-canvas border border-stone px-4 py-2.5 text-sm text-ink focus:outline-none focus:border-ink cursor-pointer"
          >
            <option value="">Any Budget</option>
            {budgets.map((b, i) => (
              <option key={b.label} value={String(i)}>
                {b.label}
              </option>
            ))}
          </select>

          <select
            value={bedrooms}
            onChange={(e) => setBedrooms(e.target.value)}
            className="w-full rounded-full bg-canvas border border-stone px-4 py-2.5 text-sm text-ink focus:outline-none focus:border-ink cursor-pointer"
          >
            <option value="">Any BHK</option>
            <option value="1">1 BHK</option>
            <option value="2">2 BHK</option>
            <option value="3">3 BHK</option>
            <option value="4">4 BHK</option>
            <option value="5">5+ BHK</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-graphite">
          <span>
            {loading
              ? "Updating..."
              : `${properties.length} verified ${properties.length === 1 ? "property" : "properties"} shown`}
          </span>
          <div className="flex items-center gap-2">
            <span className="text-stone-dark">Sort:</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-full bg-canvas border border-stone px-3 py-1 text-xs text-ink focus:outline-none cursor-pointer"
            >
              <option value="newest">Newest First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="area-desc">Largest Area</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results OR Honest Concierge + Asymmetrical Typology Gallery */}
      {properties.length > 0 ? (
        <EditorialPropertyShowcase properties={properties} />
      ) : (
        <div className="space-y-12">
          <div className="bg-beige/65 border border-stone rounded-3xl p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-bronze-dark">
                <ShieldCheck className="w-4 h-4" />
                <span>Verified Inventory Policy</span>
              </div>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.035em] text-ink">
                {activeCategoryObj
                  ? `Private ${activeCategoryObj.name} Shortlist`
                  : "Curated options shared directly upon enquiry."}
              </h2>
              <p className="text-sm text-graphite leading-relaxed max-w-2xl">
                {activeCategoryObj
                  ? `${activeCategoryObj.description} Real, live options in ${settings.city} are shared personally — zero fake listings or outdated prices.`
                  : `We do not display fabricated inventory. Share your budget, preferred locality, and configuration to receive a verified shortlist directly from ${settings.founderName}.`}
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              <button
                type="button"
                onClick={() =>
                  openEnquiry({
                    type: listingType === "rent" ? "rental" : "general",
                    defaultRequirement: activeCategoryObj?.name || "",
                  })
                }
                className="bg-ink text-canvas px-6 py-3.5 rounded-full text-xs font-medium hover:bg-bronze transition-colors"
              >
                {listingType === "rent" ? "Rental Enquiry" : "Request Shortlist"}
              </button>
              <Link
                href="/contact"
                className="bg-canvas border border-stone text-ink px-6 py-3.5 rounded-full text-xs font-medium hover:border-ink transition-colors"
              >
                Contact Desk
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {categories.map((cat, idx) => {
              const span =
                idx === 0 || idx === 4
                  ? "md:col-span-7"
                  : idx === 1 || idx === 3
                    ? "md:col-span-5"
                    : "md:col-span-4";
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setCategory(cat.slug);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className={`${span} group relative rounded-3xl overflow-hidden bg-beige h-[290px] text-left arch-frame`}
                >
                  <img
                    src={cat.image || "/images/cat-3bhk.jpg"}
                    alt={cat.name}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-ink/10 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-canvas">
                    <div>
                      <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-bronze-light">
                        {cat.tagline}
                      </div>
                      <div className="font-display font-bold text-2xl tracking-[-0.025em]">
                        {cat.name}
                      </div>
                    </div>
                    <span className="w-9 h-9 rounded-full bg-canvas/90 text-ink flex items-center justify-center shrink-0">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

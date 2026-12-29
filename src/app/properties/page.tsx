import type { Metadata } from "next";
import { getCategories, getProperties, getSiteSettings } from "@/lib/db";
import { PropertiesCatalogClient } from "@/components/PropertiesCatalogClient";
import type { ListingType } from "@/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Properties in Nashik",
  description:
    "Explore curated 1 to 5 BHK residences, penthouses, commercial spaces, plots, and rental homes across Nashik with personal guidance from Aashray Prime Properties.",
};

export default async function PropertiesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const str = (k: string) => (typeof params[k] === "string" ? (params[k] as string) : "");
  const num = (k: string) => {
    const v = str(k);
    if (!v) return undefined;
    const n = Number(v);
    return Number.isFinite(n) ? n : undefined;
  };

  const listingTypeParam = str("listingType");
  const listingType: "all" | "buy" | "rent" =
    listingTypeParam === "buy" || listingTypeParam === "rent" ? listingTypeParam : "all";

  const [settings, categories, properties] = await Promise.all([
    getSiteSettings(),
    getCategories(false),
    getProperties({
      q: str("q") || undefined,
      category: str("category") || undefined,
      listingType: listingType === "all" ? undefined : (listingType as ListingType),
      area: str("area") || undefined,
      minPrice: num("minPrice"),
      maxPrice: num("maxPrice"),
      bedrooms: num("bedrooms"),
      exclusive: str("exclusive") === "true" ? true : undefined,
      sort: (str("sort") as "newest" | "price-asc" | "price-desc" | "area-desc") || "newest",
    }),
  ]);

  return (
    <div className="bg-canvas min-h-screen">
      <section className="pt-32 sm:pt-36 pb-10 border-b border-stone/70 bg-ivory">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-8 space-y-3">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze-dark">
              <span className="w-2 h-2 rounded-full bg-bronze" />
              <span>{settings.city}, {settings.state} · Verified Archive</span>
            </div>
            <h1 className="font-display font-bold text-4xl sm:text-6xl tracking-[-0.045em] leading-[0.98] text-ink">
              Properties Collection
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm text-graphite leading-relaxed">
              Large image-led listings across every Nashik locality. Filter by type, budget, or
              configuration — or request a private verified shortlist.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 max-w-[1440px] mx-auto px-4 sm:px-8">
        <PropertiesCatalogClient
          initialProperties={properties}
          categories={categories}
          settings={settings}
          initialFilters={{
            q: str("q"),
            category: str("category"),
            listingType,
            area: str("area"),
            minPrice: str("minPrice"),
            maxPrice: str("maxPrice"),
            bedrooms: str("bedrooms"),
            exclusive: str("exclusive"),
            sort: str("sort") || "newest",
          }}
        />
      </section>
    </div>
  );
}

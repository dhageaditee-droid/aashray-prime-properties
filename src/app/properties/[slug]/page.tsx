import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Bath,
  BedDouble,
  Calendar,
  Car,
  CheckCircle2,
  Compass,
  Layers,
  MapPin,
  Maximize2,
  ShieldCheck,
  Sofa,
} from "lucide-react";
import { getProperties, getPropertyBySlug, getSiteSettings } from "@/lib/db";
import { formatINR, getGoogleMapEmbedSrc } from "@/lib/utils";
import { PropertyGallery } from "@/components/PropertyGallery";
import { PropertyDetailActions } from "@/components/PropertyDetailActions";
import { EnquiryForm } from "@/components/EnquiryForm";
import { EnquiryTriggerButton } from "@/components/EnquiryTriggerButton";
import { EMICalculator } from "@/components/EMICalculator";
import { EditorialPropertyShowcase } from "@/components/EditorialPropertyShowcase";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);
  if (!property) return { title: "Property Not Found" };
  return {
    title: `${property.title} — ${property.location}`,
    description: property.description.slice(0, 155),
    openGraph: {
      title: property.title,
      description: property.description.slice(0, 155),
      images: property.images[0] ? [{ url: property.images[0] }] : undefined,
    },
  };
}

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [property, settings, allProperties] = await Promise.all([
    getPropertyBySlug(slug),
    getSiteSettings(),
    getProperties(),
  ]);

  if (!property) notFound();

  const similar = allProperties
    .filter((p) => p.id !== property.id && (p.category === property.category || p.areaName === property.areaName))
    .slice(0, 2);

  const priceLabel = property.priceDisplay?.trim()
    ? property.priceDisplay
    : property.listingType === "rent"
      ? `${formatINR(property.price)} / month`
      : formatINR(property.price, true);

  const mapSrc = getGoogleMapEmbedSrc({
    customEmbedUrl: property.mapEmbedUrl,
    lat: property.latitude,
    lng: property.longitude,
    address: property.address || `${property.location}, ${settings.city}, ${settings.state}`,
  });

  const specs = [
    { icon: BedDouble, label: "Configuration", value: property.bedrooms > 0 ? `${property.bedrooms} BHK` : "—" },
    { icon: Bath, label: "Bathrooms", value: property.bathrooms > 0 ? String(property.bathrooms) : "—" },
    { icon: Maximize2, label: "Carpet Area", value: property.carpetAreaSqFt > 0 ? `${property.carpetAreaSqFt.toLocaleString("en-IN")} sq.ft` : "—" },
    { icon: Maximize2, label: "Built-up Area", value: property.builtUpAreaSqFt ? `${property.builtUpAreaSqFt.toLocaleString("en-IN")} sq.ft` : "—" },
    { icon: Compass, label: "Facing", value: property.facing || "—" },
    { icon: Layers, label: "Floor", value: property.floor ? (property.totalFloors ? `${property.floor} of ${property.totalFloors}` : property.floor) : "—" },
    { icon: Car, label: "Parking", value: property.parking || "—" },
    { icon: Sofa, label: "Furnishing", value: property.furnishing || "—" },
    { icon: Calendar, label: "Possession", value: property.possession || "—" },
    { icon: ShieldCheck, label: "MahaRERA", value: property.reraId || "On request" },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: property.title,
    description: property.description,
    url: `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/properties/${property.slug}`,
    offers: {
      "@type": "Offer",
      price: property.price,
      priceCurrency: "INR",
      availability: property.status === "available" ? "https://schema.org/InStock" : "https://schema.org/SoldOut",
    },
  };

  return (
    <div className="bg-canvas min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Bright Editorial Header */}
      <section className="pt-32 sm:pt-36 pb-10 bg-ivory border-b border-stone/70">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 space-y-5">
          <Link
            href="/properties"
            className="inline-flex items-center gap-2 text-xs font-medium text-graphite hover:text-ink transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Collection</span>
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-3xl">
              <div className="flex flex-wrap gap-2">
                <span className="bg-ink text-canvas px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-[0.14em]">
                  {property.listingType === "rent" ? "For Rent" : "For Sale"}
                </span>
                <span className="bg-canvas border border-stone text-bronze-dark px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-[0.14em]">
                  {property.category.replace(/-/g, " ")}
                </span>
              </div>
              <h1 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.04em] leading-[1.04] text-ink">
                {property.title}
              </h1>
              <div className="flex items-center gap-1.5 text-sm text-graphite">
                <MapPin className="w-4 h-4 text-bronze" />
                <span>{property.address || property.location}</span>
              </div>
            </div>

            <div className="lg:text-right shrink-0">
              <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-stone-dark">
                {property.listingType === "rent" ? "Monthly Rent" : "Asking Price"}
              </div>
              <div className="font-display font-bold text-3xl sm:text-4xl text-ink tabular-nums">
                {priceLabel}
              </div>
              {property.priceNegotiable && (
                <div className="text-xs text-bronze-dark mt-0.5">Negotiable</div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-8 space-y-12">
            <div className="rounded-3xl overflow-hidden bg-ivory p-2 border border-stone/70">
              <PropertyGallery images={property.images} title={property.title} />
            </div>

            <PropertyDetailActions property={property} settings={settings} />

            <div className="space-y-4">
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.03em] text-ink">
                Architectural Overview
              </h2>
              <p className="text-sm sm:text-base text-graphite leading-relaxed whitespace-pre-line">
                {property.description}
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.03em] text-ink">
                Specifications
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {specs.map((spec) => (
                  <div key={spec.label} className="bg-ivory border border-stone/70 rounded-2xl p-4">
                    <spec.icon className="w-4 h-4 text-bronze mb-2" />
                    <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-stone-dark">
                      {spec.label}
                    </div>
                    <div className="text-sm font-semibold text-ink mt-0.5">{spec.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {property.amenities.length > 0 && (
              <div className="space-y-4">
                <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.03em] text-ink">
                  Amenities
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {property.amenities.map((amenity) => (
                    <div
                      key={amenity}
                      className="flex items-center gap-2.5 bg-ivory/60 border border-stone/70 rounded-2xl px-4 py-3 text-sm text-ink"
                    >
                      <CheckCircle2 className="w-4 h-4 text-bronze shrink-0" />
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {property.floorPlans.length > 0 && (
              <div className="space-y-4">
                <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.03em] text-ink">
                  Floor Plans
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {property.floorPlans.map((fp, i) => (
                    <div key={`${fp.label}-${i}`} className="bg-ivory border border-stone rounded-2xl p-4">
                      <img
                        src={fp.imageUrl}
                        alt={fp.label}
                        className="w-full h-64 object-contain bg-canvas rounded-xl mb-3"
                      />
                      <div className="flex justify-between text-sm">
                        <span className="font-display font-bold text-ink">{fp.label}</span>
                        {fp.areaSqFt && <span className="text-stone-dark text-xs">{fp.areaSqFt} sq.ft</span>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-4">
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.03em] text-ink">
                Location Map
              </h2>
              <div className="w-full h-[360px] rounded-3xl overflow-hidden border border-stone bg-ivory">
                <iframe title={`${property.title} Location`} src={mapSrc} className="w-full h-full border-0" loading="lazy" />
              </div>
            </div>

            {property.listingType === "buy" && property.price > 0 && (
              <EMICalculator initialAmount={Math.round(property.price * 0.8)} />
            )}
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-28 bg-ivory border border-stone rounded-3xl p-6 sm:p-8 space-y-5">
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-bronze-dark mb-1">
                  Personal Advisory
                </div>
                <h3 className="font-display font-bold text-2xl tracking-[-0.025em] text-ink">
                  Enquire or Schedule a Visit
                </h3>
              </div>
              <EnquiryForm
                settings={settings}
                defaultType="site-visit"
                propertyId={property.id}
                propertyTitle={property.title}
                compact
              />
            </div>
          </aside>
        </div>

        {similar.length > 0 && (
          <div className="mt-20 pt-14 border-t border-stone space-y-8">
            <h2 className="font-display font-bold text-3xl tracking-[-0.035em] text-ink">
              Similar Properties
            </h2>
            <EditorialPropertyShowcase properties={similar} />
          </div>
        )}
      </section>

      {/* Easy-to-reach Sticky Mobile Enquiry Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-canvas/95 backdrop-blur-md border-t border-stone px-4 py-3 flex items-center justify-between gap-3">
        <div>
          <div className="text-[10px] uppercase tracking-[0.14em] text-stone-dark">
            {property.listingType === "rent" ? "Rent" : "Price"}
          </div>
          <div className="font-display font-bold text-lg text-ink leading-none tabular-nums">
            {priceLabel}
          </div>
        </div>
        <EnquiryTriggerButton
          type="site-visit"
          propertyId={property.id}
          propertyTitle={property.title}
          label="Enquire Now"
          className="inline-flex items-center gap-2 bg-ink text-canvas px-6 py-3 rounded-full text-xs font-semibold hover:bg-bronze transition-colors"
        />
      </div>
    </div>
  );
}

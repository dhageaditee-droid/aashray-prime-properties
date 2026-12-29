import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Home, Users } from "lucide-react";
import { ADVISORY_ROLES, PROCESS_STEPS } from "@/config/siteConfig";
import { getCategories, getSiteSettings } from "@/lib/db";
import { EnquiryTriggerButton } from "@/components/EnquiryTriggerButton";
import { PartnerApplicationForm } from "@/components/PartnerApplicationForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Our Expertise & Services",
  description:
    "Residential buying (1–5 BHK & penthouses), commercial spaces, plots & plotting, rentals, home loan assistance, and RERA-aware real estate consulting in Nashik.",
};

export default async function ServicesPage() {
  const [settings, categories] = await Promise.all([
    getSiteSettings(),
    getCategories(false),
  ]);

  return (
    <div className="bg-canvas min-h-screen">
      <section className="pt-32 sm:pt-36 pb-14 bg-ivory border-b border-stone/70">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-8 space-y-3">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze-dark">
              <span className="w-2 h-2 rounded-full bg-bronze" />
              <span>Expertise &amp; Services</span>
            </div>
            <h1 className="font-display font-bold text-4xl sm:text-6xl tracking-[-0.045em] leading-[0.98] text-ink">
              Homes, commercial spaces &amp; land.
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm text-graphite leading-relaxed">
              Every requirement across {settings.city} guided personally with MahaRERA awareness,
              clear pricing, and end-to-end documentation support.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 max-w-[1440px] mx-auto px-4 sm:px-8 space-y-12">
        {categories.map((cat, idx) => {
          const reversed = idx % 2 === 1;
          return (
            <div
              key={cat.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-ivory border border-stone/70 rounded-3xl p-5 sm:p-8"
            >
              <div className={`lg:col-span-7 ${reversed ? "lg:order-2" : ""}`}>
                <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-beige arch-frame">
                  <img src={cat.image || "/images/cat-3bhk.jpg"} alt={cat.name} className="w-full h-full object-cover" />
                </div>
              </div>
              <div className={`lg:col-span-5 space-y-5 ${reversed ? "lg:order-1" : ""}`}>
                <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-bronze-dark">
                  0{idx + 1} · {cat.tagline}
                </div>
                <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em] text-ink">
                  {cat.name}
                </h2>
                <p className="text-sm text-graphite leading-relaxed">{cat.description}</p>
                {cat.highlights.length > 0 && (
                  <ul className="space-y-2">
                    {cat.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-sm text-ink">
                        <CheckCircle2 className="w-4 h-4 text-bronze shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <div className="pt-2 flex flex-wrap gap-3">
                  <Link
                    href={`/properties?category=${cat.slug}`}
                    className="inline-flex items-center gap-2 bg-ink text-canvas px-5 py-3 rounded-full text-xs font-medium hover:bg-bronze transition-colors"
                  >
                    <span>Browse</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                  <EnquiryTriggerButton
                    requirement={cat.name}
                    label="Enquire"
                    className="inline-flex items-center gap-2 bg-canvas border border-stone text-ink px-5 py-3 rounded-full text-xs font-medium hover:border-ink transition-colors"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Rentals Banner */}
      <section className="py-12 max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="bg-beige/80 border border-stone rounded-3xl p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4 max-w-2xl">
            <div className="w-12 h-12 rounded-2xl bg-ink text-canvas flex items-center justify-center shrink-0">
              <Home className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-bronze-dark mb-1">
                Rental Concierge · {settings.city}
              </div>
              <h2 className="font-display font-bold text-3xl text-ink tracking-[-0.03em]">
                Looking for a flat, shop, or office on rent?
              </h2>
              <p className="text-sm text-graphite mt-1">
                No fake listings or prices — share your preferred area and monthly budget for live
                verified options on call.
              </p>
            </div>
          </div>
          <EnquiryTriggerButton
            type="rental"
            label="Submit Rental Enquiry"
            className="shrink-0 inline-flex items-center gap-2 bg-ink text-canvas px-6 py-3.5 rounded-full text-xs font-medium hover:bg-bronze transition-colors"
          />
        </div>
      </section>

      {/* Roles & Process */}
      <section className="py-16 max-w-[1440px] mx-auto px-4 sm:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {ADVISORY_ROLES.map((r, i) => (
            <div key={r.number} className="border-t border-stone pt-6 space-y-2">
              <span className="text-xs font-bold text-bronze tabular-nums">0{i + 1}</span>
              <h3 className="font-display font-bold text-xl text-ink">{r.title}</h3>
              <p className="text-sm text-graphite leading-relaxed">{r.description}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PROCESS_STEPS.map((s) => (
            <div key={s.step} className="bg-ivory border border-stone/70 rounded-2xl p-6 space-y-1.5">
              <span className="text-xs font-bold text-bronze tabular-nums">{s.step}</span>
              <h3 className="font-display font-bold text-lg text-ink">{s.title}</h3>
              <p className="text-xs text-graphite leading-relaxed">{s.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Partner Application */}
      <section id="join-us" className="py-20 bg-ivory border-t border-stone/70">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 space-y-8">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze-dark">
              <Users className="w-4 h-4" />
              <span>Apply / Join Us</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.04em] text-ink">
              Grow with {settings.companyName}
            </h2>
            <p className="text-sm text-graphite max-w-xl mx-auto">
              Channel partners, brokers, and real estate consultants are welcome — freshers included
              with genuine dedication.
            </p>
          </div>
          <div className="bg-canvas border border-stone rounded-3xl p-7 sm:p-10">
            <PartnerApplicationForm />
          </div>
        </div>
      </section>
    </div>
  );
}

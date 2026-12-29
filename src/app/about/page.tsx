import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin } from "lucide-react";
import { ADVISORY_ROLES } from "@/config/siteConfig";
import { getSiteSettings } from "@/lib/db";
import { EnquiryTriggerButton } from "@/components/EnquiryTriggerButton";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet Aniket Jadhav, Founder & Director of Aashray Prime Properties — an asset-light, digital real estate consultancy in Nashik.",
};

export default async function AboutPage() {
  const settings = await getSiteSettings();

  return (
    <div className="bg-canvas min-h-screen">
      {/* Bright Studio Hero */}
      <section className="pt-32 sm:pt-36 pb-14 bg-ivory border-b border-stone/70">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze-dark">
              <span className="w-2 h-2 rounded-full bg-bronze" />
              <span>About {settings.companyName}</span>
            </div>
            <h1 className="font-display font-bold text-4xl sm:text-6xl tracking-[-0.045em] leading-[0.98] text-ink">
              {settings.tagline}.
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm text-graphite leading-relaxed">{settings.aboutIntro}</p>
          </div>
        </div>
      </section>

      {/* Creative Founder Split */}
      <section className="py-16 lg:py-24 max-w-[1440px] mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-5">
          <div className="bg-ivory border border-stone rounded-3xl p-10 sm:p-12 aspect-[4/4.4] flex flex-col items-center justify-center text-center space-y-6">
            <div className="w-32 h-32 rounded-full bg-ink text-canvas flex items-center justify-center overflow-hidden">
              {settings.founderImage ? (
                <img src={settings.founderImage} alt={settings.founderName} className="w-full h-full object-cover" />
              ) : (
                <span className="font-display font-bold text-4xl tracking-tight">AJ</span>
              )}
            </div>
            <div className="space-y-1">
              <div className="font-display font-bold text-3xl tracking-[-0.03em] text-ink">
                {settings.founderName}
              </div>
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-bronze-dark">
                Founder &amp; Director
              </div>
              <div className="text-xs text-stone-dark pt-0.5">
                {settings.city}, {settings.state}
              </div>
            </div>
            <div className="bronze-rule" />
            <p className="text-sm text-graphite max-w-xs leading-relaxed">
              “{settings.tagline}”
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze-dark">
            Meet the Founder
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.04em] text-ink leading-[1.06]">
            Namaskar, I am {settings.founderName}.
          </h2>
          <p className="text-sm sm:text-base text-graphite leading-relaxed max-w-2xl">
            {settings.founderBio}
          </p>
          <ul className="space-y-3 pt-2">
            {settings.founderHighlights.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-sm text-ink">
                <CheckCircle2 className="w-4 h-4 text-bronze shrink-0 mt-0.5" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <div className="pt-3 flex flex-wrap items-center gap-3">
            <EnquiryTriggerButton
              label="Connect Personally"
              className="inline-flex items-center gap-2 bg-ink text-canvas px-6 py-3.5 rounded-full text-xs font-medium hover:bg-bronze transition-colors"
            />
            <Link
              href="/properties"
              className="inline-flex items-center gap-2 bg-ivory border border-stone text-ink px-6 py-3.5 rounded-full text-xs font-medium hover:border-ink transition-colors"
            >
              <span>View Collection</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 bg-ivory border-y border-stone/70">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-canvas border border-stone rounded-3xl p-9 sm:p-12 space-y-4">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze-dark">
              01 · Vision
            </span>
            <h2 className="font-display font-bold text-3xl tracking-[-0.03em] text-ink">
              Clarity in every acquisition
            </h2>
            <p className="text-sm text-graphite leading-relaxed">{settings.vision}</p>
          </div>
          <div className="bg-beige/75 border border-stone rounded-3xl p-9 sm:p-12 space-y-4">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze-dark">
              02 · Mission
            </span>
            <h2 className="font-display font-bold text-3xl tracking-[-0.03em] text-ink">
              Guidance that stays personal
            </h2>
            <p className="text-sm text-graphite leading-relaxed">{settings.mission}</p>
          </div>
        </div>
      </section>

      {/* Three Roles & Values */}
      <section className="py-20 max-w-[1440px] mx-auto px-4 sm:px-8 space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {ADVISORY_ROLES.map((role, i) => (
            <div key={role.number} className="bg-ivory border border-stone/70 rounded-3xl p-8 space-y-3">
              <span className="text-xs font-bold text-bronze tabular-nums">0{i + 1}</span>
              <h3 className="font-display font-bold text-2xl text-ink">{role.title}</h3>
              <p className="text-sm text-graphite leading-relaxed">{role.description}</p>
            </div>
          ))}
        </div>

        <div className="space-y-8">
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.035em] text-ink">
            Why choose {settings.companyName}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {settings.values.map((v, i) => (
              <div key={v.title} className="border-t border-stone pt-5 space-y-2">
                <span className="text-[10px] font-bold text-bronze tabular-nums">0{i + 1}</span>
                <h3 className="font-display font-bold text-lg text-ink">{v.title}</h3>
                <p className="text-sm text-graphite leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-ivory border border-stone rounded-3xl p-8 space-y-4">
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze-dark">
            <MapPin className="w-3.5 h-3.5" />
            <span>Areas We Serve Across {settings.city}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {settings.serviceAreas
              .filter((a) => !a.toLowerCase().includes("other"))
              .map((area) => (
                <Link
                  key={area}
                  href={`/properties?area=${encodeURIComponent(area)}`}
                  className="bg-canvas border border-stone px-4 py-2 rounded-full text-xs font-medium text-ink hover:bg-ink hover:text-canvas transition-colors"
                >
                  {area}
                </Link>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
}

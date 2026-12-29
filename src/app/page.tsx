import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Compass,
  FileCheck2,
  Handshake,
  Home,
  KeyRound,
  Landmark,
  MapPin,
  ShieldCheck,
  Star,
} from "lucide-react";
import { ADVISORY_ROLES, FAQS, PROCESS_STEPS } from "@/config/siteConfig";
import { getCategories, getProperties, getSiteSettings, getTestimonials } from "@/lib/db";
import { HeroSearchBar } from "@/components/HeroSearchBar";
import { FeaturedSpotlight } from "@/components/FeaturedSpotlight";
import { PropertyTypeExplorer } from "@/components/PropertyTypeExplorer";
import { EMICalculator } from "@/components/EMICalculator";
import { EnquiryForm } from "@/components/EnquiryForm";
import { FaqAccordion } from "@/components/FaqAccordion";
import { EnquiryTriggerButton } from "@/components/EnquiryTriggerButton";
import { Reveal } from "@/components/Reveal";

export const dynamic = "force-dynamic";

const PRINCIPLE_ICONS = [Compass, Building2, ShieldCheck, FileCheck2, Landmark, KeyRound];

export default async function HomePage() {
  const [settings, categories, allProperties, testimonials] = await Promise.all([
    getSiteSettings(),
    getCategories(false),
    getProperties(),
    getTestimonials(true),
  ]);

  const featuredProps = allProperties.filter((p) => p.featured || p.exclusive);
  const spotlightProps = featuredProps.length > 0 ? featuredProps : allProperties;

  return (
    <div className="bg-canvas text-ink">
      {/* ================================================================= */}
      {/* 1. CREATIVE SPLIT-SCREEN ARCHITECTURAL HERO                       */}
      {/* ================================================================= */}
      <section className="pt-28 sm:pt-32 pb-12 lg:pb-16 px-4 sm:px-8 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch min-h-[72vh]">
          {/* Left: Bold Modern Sans Typography */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10 py-4 lg:py-8">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2.5 bg-ivory border border-stone px-4 py-1.5 rounded-full text-[11px] font-semibold uppercase tracking-[0.16em] text-bronze-dark">
                <span className="w-2 h-2 rounded-full bg-bronze" />
                <span>{settings.heroKicker}</span>
              </div>

              <h1 className="font-display font-bold text-[clamp(2.8rem,5.4vw,4.9rem)] leading-[0.98] tracking-[-0.045em] text-ink">
                {settings.heroHeading}
              </h1>

              <p className="text-base sm:text-lg text-graphite leading-relaxed max-w-md">
                {settings.heroSubtitle}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  href="/properties"
                  className="inline-flex items-center gap-2.5 bg-ink text-canvas px-7 py-4 rounded-full text-xs font-medium hover:bg-bronze transition-colors duration-300"
                >
                  <span>Explore Properties</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-ivory border border-stone text-ink px-6 py-4 rounded-full text-xs font-medium hover:border-ink transition-colors duration-300"
                >
                  <span>Contact</span>
                </Link>
              </div>
            </div>

            {/* Bottom Architectural Quick-Filter Index */}
            <div className="pt-6 border-t border-stone space-y-3">
              <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-stone-dark">
                Quick Access · {settings.city}
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: "1–3 BHK Homes", href: "/properties?category=2-bhk-homes" },
                  { label: "4–5 BHK & Penthouses", href: "/properties?category=5-bhk-penthouses" },
                  { label: "Commercial", href: "/properties?category=commercial-spaces" },
                  { label: "Plots & Land", href: "/properties?category=plots-and-land" },
                  { label: "Rentals", href: "/properties?listingType=rent" },
                ].map((chip) => (
                  <Link
                    key={chip.label}
                    href={chip.href}
                    className="px-3.5 py-1.5 rounded-full bg-canvas border border-stone text-xs text-graphite hover:border-ink hover:text-ink transition-colors"
                  >
                    {chip.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Large Architectural Photograph + Floating Caption */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="relative flex-1 min-h-[380px] sm:min-h-[480px] rounded-3xl overflow-hidden bg-beige arch-frame">
              <img
                src={settings.heroImage || "/images/hero.jpg"}
                alt="Modern residential architecture in Nashik"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />

              {/* Floating Warm-White Studio Card */}
              <div className="absolute bottom-5 left-5 right-5 sm:right-auto sm:max-w-sm bg-canvas/92 backdrop-blur-md border border-stone/60 rounded-2xl p-5 flex items-start justify-between gap-4 shadow-lg">
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-bronze-dark mb-1">
                    {settings.tagline}
                  </div>
                  <div className="font-display font-bold text-lg text-ink leading-tight">
                    Direct guidance by {settings.founderName}
                  </div>
                  <div className="text-xs text-graphite mt-1">
                    Zero fake listings · Verified Nashik advisory
                  </div>
                </div>
                <Link
                  href="/about"
                  className="w-9 h-9 rounded-full bg-ink text-canvas flex items-center justify-center shrink-0 hover:bg-bronze transition-colors"
                  aria-label="About Aashray"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Slim Editorial Thumbnail Trio */}
            <div className="hidden sm:grid grid-cols-3 gap-4 h-28">
              {[
                { img: "/images/cat-3bhk.jpg", label: "3 BHK Living", href: "/properties?category=3-bhk-homes" },
                { img: "/images/cat-4bhk.jpg", label: "4 BHK Suites", href: "/properties?category=4-bhk-residences" },
                { img: "/images/cat-5bhk.jpg", label: "Penthouses", href: "/properties?category=5-bhk-penthouses" },
              ].map((tile) => (
                <Link
                  key={tile.label}
                  href={tile.href}
                  className="group relative rounded-2xl overflow-hidden bg-beige arch-frame"
                >
                  <img src={tile.img} alt={tile.label} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-ink/25 group-hover:bg-ink/40 transition-colors" />
                  <span className="absolute bottom-2.5 left-3 text-[11px] font-medium text-canvas">
                    {tile.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. EDITORIAL INTRO & INLINE SEARCH CAPSULE                        */}
      {/* ================================================================= */}
      <section className="py-10 sm:py-14 bg-ivory border-y border-stone/70">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7">
              <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze-dark mb-2">
                01 · Smart Property Search
              </div>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.035em] text-ink leading-[1.08]">
                Find the right space in four simple steps.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm text-graphite leading-relaxed">
                {settings.aboutIntro}
              </p>
            </div>
          </div>

          <HeroSearchBar categories={categories} serviceAreas={settings.serviceAreas} />
        </div>
      </section>

      {/* ================================================================= */}
      {/* 3. IMMERSIVE ASYMMETRICAL ARCHITECTURAL GALLERY                   */}
      {/* ================================================================= */}
      <section className="py-20 lg:py-28 max-w-[1440px] mx-auto px-4 sm:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-2 max-w-2xl">
              <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze-dark">
                02 · Architectural Gallery
              </div>
              <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.04em] text-ink">
                Spaces designed for calm, light &amp; lasting value.
              </h2>
            </div>
            <Link
              href="/properties"
              className="studio-link text-xs font-semibold uppercase tracking-[0.16em] text-ink self-start md:self-auto"
            >
              <span>Browse Full Collection</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* True Asymmetrical Bento Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            <Link
              href="/properties?category=5-bhk-penthouses"
              className="md:col-span-7 md:row-span-2 group relative rounded-3xl overflow-hidden bg-beige min-h-[340px] md:min-h-[580px] arch-frame"
            >
              <img src="/images/cat-5bhk.jpg" alt="5 BHK & Penthouses" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4 text-canvas">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-bronze-light">
                    Signature Collection
                  </span>
                  <h3 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em] mt-1">
                    5 BHK &amp; Penthouses
                  </h3>
                </div>
                <span className="w-11 h-11 rounded-full bg-canvas text-ink flex items-center justify-center shrink-0 group-hover:bg-bronze group-hover:text-canvas transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </Link>

            <Link
              href="/properties?category=4-bhk-residences"
              className="md:col-span-5 group relative rounded-3xl overflow-hidden bg-beige h-[280px] arch-frame"
            >
              <img src="/images/cat-4bhk.jpg" alt="4 BHK Residences" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-canvas">
                <h3 className="font-display font-bold text-2xl tracking-[-0.025em]">4 BHK Suites</h3>
                <ArrowUpRight className="w-4 h-4 text-canvas/90" />
              </div>
            </Link>

            <div className="md:col-span-5 grid grid-cols-2 gap-5">
              <Link
                href="/properties?category=commercial-spaces"
                className="group relative rounded-3xl overflow-hidden bg-beige h-[280px] arch-frame"
              >
                <img src="/images/cat-commercial.jpg" alt="Commercial Spaces" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-4 right-4 font-display font-bold text-lg text-canvas leading-tight">
                  Commercial Spaces
                </span>
              </Link>
              <Link
                href="/properties?category=plots-and-land"
                className="group relative rounded-3xl overflow-hidden bg-beige h-[280px] arch-frame"
              >
                <img src="/images/cat-plots.jpg" alt="Plots & Plotting" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-4 right-4 font-display font-bold text-lg text-canvas leading-tight">
                  Plots &amp; Land
                </span>
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ================================================================= */}
      {/* 4. UNIQUE FEATURED PROPERTY SHOWCASE (Interactive Spotlight)      */}
      {/* ================================================================= */}
      <section className="py-16 lg:py-24 max-w-[1440px] mx-auto px-4 sm:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze-dark mb-2">
                03 · Featured Showcase
              </div>
              <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.04em] text-ink">
                {spotlightProps.length > 0 ? "Featured Residences" : "Private Shortlist Spotlight"}
              </h2>
            </div>
            <p className="text-sm text-graphite max-w-md">
              {spotlightProps.length > 0
                ? "Curated live listings published directly by our advisory desk."
                : "Zero fake listings or invented prices — browse our genuine typologies and request live options."}
            </p>
          </div>

          <FeaturedSpotlight
            properties={spotlightProps}
            categories={categories}
            city={settings.city}
          />
        </Reveal>
      </section>

      {/* ================================================================= */}
      {/* 5. INTERACTIVE EXPLORE BY PROPERTY TYPE                           */}
      {/* ================================================================= */}
      <section className="py-20 lg:py-28 max-w-[1440px] mx-auto px-4 sm:px-8">
        <Reveal>
          <div className="space-y-3 mb-10 max-w-2xl">
            <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze-dark">
              04 · Explore by Property Type
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.04em] text-ink">
              Every typology across {settings.city}.
            </h2>
          </div>

          <PropertyTypeExplorer categories={categories} />
        </Reveal>
      </section>

      {/* ================================================================= */}
      {/* 6. SOPHISTICATED ABOUT US COMPOSITION (Warm Ivory Canvas)         */}
      {/* ================================================================= */}
      <section className="py-20 lg:py-28 bg-ivory border-y border-stone/70">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Creative Overlapping Image + Founder Badge */}
          <div className="lg:col-span-6 relative">
            <div className="rounded-3xl overflow-hidden bg-beige aspect-[4/4.2]">
              <img
                src="/images/cat-3bhk.jpg"
                alt="Bright sunlit living room"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="sm:absolute sm:-bottom-8 sm:-right-6 mt-5 sm:mt-0 bg-canvas border border-stone rounded-2xl p-6 shadow-[0_16px_40px_rgba(28,27,25,0.08)] sm:max-w-xs space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-ink text-canvas flex items-center justify-center font-display font-bold text-sm shrink-0 overflow-hidden">
                  {settings.founderImage ? (
                    <img src={settings.founderImage} alt={settings.founderName} className="w-full h-full object-cover" />
                  ) : (
                    <span>AJ</span>
                  )}
                </div>
                <div>
                  <div className="font-display font-bold text-base text-ink leading-tight">
                    {settings.founderName}
                  </div>
                  <div className="text-[11px] text-bronze-dark font-medium">Founder &amp; Director</div>
                </div>
              </div>
              <p className="text-xs text-graphite leading-relaxed">
                “{settings.tagline}” — personally guiding every client call and site visit in{" "}
                {settings.city}.
              </p>
            </div>
          </div>

          {/* Editorial Copy */}
          <div className="lg:col-span-6 space-y-6 lg:pl-4">
            <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze-dark">
              05 · About Aashray Prime
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.04em] text-ink leading-[1.06]">
              You talk directly to the founder — never a call center.
            </h2>
            <p className="text-sm sm:text-base text-graphite leading-relaxed">
              {settings.founderBio}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-canvas border border-stone/70 rounded-2xl p-5 space-y-1.5">
                <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-bronze-dark">
                  Vision
                </div>
                <p className="text-xs text-graphite leading-relaxed">{settings.vision}</p>
              </div>
              <div className="bg-canvas border border-stone/70 rounded-2xl p-5 space-y-1.5">
                <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-bronze-dark">
                  Mission
                </div>
                <p className="text-xs text-graphite leading-relaxed">{settings.mission}</p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-5">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 bg-ink text-canvas px-6 py-3.5 rounded-full text-xs font-medium hover:bg-bronze transition-colors"
              >
                <span>Discover Our Story</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/services#join-us" className="studio-link text-xs font-semibold text-ink">
                <span>Partner With Us</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 7. OUR EXPERTISE (Modern Icons & Clean Architectural Grid)        */}
      {/* ================================================================= */}
      <section className="py-20 lg:py-28 max-w-[1440px] mx-auto px-4 sm:px-8 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7 space-y-2">
            <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze-dark">
              06 · Our Expertise
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.04em] text-ink">
              One studio, three roles &amp; six core promises.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm text-graphite leading-relaxed">
              From shortlisting verified MahaRERA projects to negotiating fairly and assisting with
              your home loan and registration.
            </p>
          </div>
        </div>

        {/* 3 Advisory Roles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {ADVISORY_ROLES.map((role, i) => (
            <div
              key={role.number}
              className="bg-ivory border border-stone/70 rounded-3xl p-8 space-y-4 hover:border-bronze transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="w-11 h-11 rounded-2xl bg-canvas border border-stone flex items-center justify-center font-display font-bold text-sm text-ink">
                  0{i + 1}
                </span>
                <span className="w-2 h-2 rounded-full bg-bronze" />
              </div>
              <h3 className="font-display font-bold text-2xl tracking-[-0.025em] text-ink">
                {role.title}
              </h3>
              <p className="text-sm text-graphite leading-relaxed">{role.description}</p>
            </div>
          ))}
        </div>

        {/* 6 Genuine Principles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
          {settings.values.map((val, idx) => {
            const Icon = PRINCIPLE_ICONS[idx % PRINCIPLE_ICONS.length];
            return (
              <div key={val.title} className="border-t border-stone pt-6 space-y-3">
                <div className="w-10 h-10 rounded-full bg-ivory border border-stone/80 flex items-center justify-center text-bronze-dark">
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="font-display font-bold text-lg text-ink">{val.title}</h3>
                <p className="text-sm text-graphite leading-relaxed">{val.description}</p>
              </div>
            );
          })}
        </div>

        {/* Rental Concierge Banner */}
        <div className="bg-beige/70 border border-stone rounded-3xl p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4 max-w-2xl">
            <div className="w-12 h-12 rounded-2xl bg-ink text-canvas flex items-center justify-center shrink-0">
              <Home className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-bronze-dark">
                Rental Concierge · {settings.city}
              </div>
              <h3 className="font-display font-bold text-2xl text-ink tracking-[-0.025em]">
                Looking for a flat, shop, or office on rent?
              </h3>
              <p className="text-sm text-graphite mt-1">
                No fake listings or outdated rents — share your budget and locality and receive
                real available options directly on the call.
              </p>
            </div>
          </div>
          <EnquiryTriggerButton
            type="rental"
            label="Rental Enquiry"
            className="shrink-0 inline-flex items-center gap-2 bg-ink text-canvas px-6 py-3.5 rounded-full text-xs font-medium hover:bg-bronze transition-colors"
          />
        </div>
      </section>

      {/* ================================================================= */}
      {/* 8. NASHIK LOCALITIES + EMI CALCULATOR + PROCESS                   */}
      {/* ================================================================= */}
      <section className="py-20 lg:py-28 bg-ivory border-y border-stone/70">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze-dark">
                07 · Localities &amp; Process
              </div>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.035em] text-ink">
                Deep local presence across {settings.city}.
              </h2>
              <p className="text-sm text-graphite leading-relaxed">
                Explore real options in Nashik&rsquo;s most established residential and commercial
                neighborhoods.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {settings.serviceAreas
                .filter((a) => !a.toLowerCase().includes("other"))
                .map((area) => (
                  <Link
                    key={area}
                    href={`/properties?area=${encodeURIComponent(area)}`}
                    className="inline-flex items-center gap-1.5 bg-canvas border border-stone px-3.5 py-2 rounded-full text-xs font-medium text-ink hover:border-ink hover:bg-ink hover:text-canvas transition-colors"
                  >
                    <MapPin className="w-3 h-3 text-bronze" />
                    <span>{area}</span>
                  </Link>
                ))}
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2">
              {PROCESS_STEPS.map((s) => (
                <div key={s.step} className="bg-canvas border border-stone/70 rounded-2xl p-4 space-y-1">
                  <span className="text-[10px] font-bold text-bronze tabular-nums">{s.step}</span>
                  <h4 className="font-display font-bold text-sm text-ink">{s.title}</h4>
                  <p className="text-xs text-graphite leading-relaxed">{s.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <EMICalculator />
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 9. VERIFIED CLIENT EXPERIENCES + PREMIUM ENQUIRY EXPERIENCE       */}
      {/* ================================================================= */}
      <section className="py-20 lg:py-28 max-w-[1440px] mx-auto px-4 sm:px-8 space-y-20">
        {/* Testimonials (only genuine admin-approved) */}
        {testimonials.length > 0 ? (
          <div className="space-y-8">
            <div className="space-y-2">
              <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze-dark">
                08 · Client Voices
              </div>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.035em] text-ink">
                Verified homeowner experiences.
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((t) => (
                <blockquote key={t.id} className="bg-ivory border border-stone/70 rounded-3xl p-7 space-y-4">
                  <div className="flex gap-1 text-bronze">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-bronze" />
                    ))}
                  </div>
                  <p className="text-sm text-ink leading-relaxed">“{t.quote}”</p>
                  <footer className="pt-2 border-t border-stone/70">
                    <div className="font-display font-bold text-sm text-ink">{t.clientName}</div>
                    {(t.propertyType || t.location) && (
                      <div className="text-xs text-stone-dark">
                        {[t.propertyType, t.location].filter(Boolean).join(" · ")}
                      </div>
                    )}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        ) : (
          <div className="bg-canvas border border-stone rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="w-11 h-11 rounded-full bg-ivory border border-stone flex items-center justify-center shrink-0 text-bronze-dark">
                <Handshake className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-bronze-dark mb-1">
                  08 · Authenticity Guarantee
                </div>
                <h3 className="font-display font-bold text-2xl text-ink tracking-[-0.025em]">
                  Only real listings. Only genuine client reviews.
                </h3>
                <p className="text-sm text-graphite mt-1">
                  We never populate placeholder reviews or fabricated prices. Verified stories are
                  published directly as clients complete their journeys with {settings.founderName}.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-ink shrink-0">
              <CheckCircle2 className="w-4 h-4 text-bronze" />
              <span>100% Honest Advisory</span>
            </div>
          </div>
        )}

        {/* Inline Premium Property Enquiry + FAQs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze-dark">
                09 · Questions &amp; Clarity
              </div>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.035em] text-ink">
                Common questions, clear answers.
              </h2>
            </div>
            <FaqAccordion items={FAQS} />
          </div>

          <div className="lg:col-span-7 bg-ivory border border-stone rounded-3xl p-7 sm:p-10 space-y-5">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze-dark mb-1">
                Private Enquiry Desk
              </div>
              <h2 className="font-display font-bold text-3xl tracking-[-0.035em] text-ink">
                Tell us what you&rsquo;re looking for.
              </h2>
              <p className="text-sm text-graphite mt-1">
                {settings.founderName} personally reviews every enquiry and arranges curated site
                visits in {settings.city}.
              </p>
            </div>
            <EnquiryForm settings={settings} />
          </div>
        </div>
      </section>
    </div>
  );
}

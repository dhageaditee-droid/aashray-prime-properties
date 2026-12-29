"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Shield, Youtube } from "lucide-react";
import type { SiteSettings } from "@/types";
import { useEnquiryModal } from "@/components/EnquiryModalProvider";

export function SiteFooter({ settings }: { settings: SiteSettings }) {
  const pathname = usePathname();
  const { openEnquiry } = useEnquiryModal();
  if (pathname.startsWith("/admin")) return null;

  const year = new Date().getFullYear();

  return (
    <footer className="bg-ivory-linen text-ink border-t border-stone">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 pt-20 pb-10">
        {/* Top Creative Callout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 border-b border-stone items-end">
          <div className="lg:col-span-8 space-y-4">
            <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-bronze-dark">
              <span className="w-6 h-[1.5px] bg-bronze" />
              {settings.city}, {settings.state} · {settings.tagline}
            </span>
            <h2 className="font-display font-bold text-4xl sm:text-6xl tracking-[-0.04em] leading-[1.02] text-ink">
              Ready to find a space that feels unmistakably yours?
            </h2>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <button
              type="button"
              onClick={() => openEnquiry({ type: "general" })}
              className="group inline-flex items-center gap-3 bg-ink text-canvas px-7 py-4 rounded-full text-xs font-medium hover:bg-bronze transition-colors duration-300"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        {/* Studio Directory */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 py-14">
          <div className="lg:col-span-4 space-y-5">
            <p className="text-sm text-graphite leading-relaxed max-w-sm">
              {settings.shortDescription}
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              {settings.instagramUrl && (
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-canvas border border-stone px-4 py-2 rounded-full text-xs font-medium text-ink hover:border-bronze hover:text-bronze-dark transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  <span>{settings.instagramHandle}</span>
                </a>
              )}
              {settings.facebookUrl && (
                <a href={settings.facebookUrl} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full bg-canvas border border-stone hover:border-bronze" aria-label="Facebook">
                  <Facebook className="w-3.5 h-3.5" />
                </a>
              )}
              {settings.linkedinUrl && (
                <a href={settings.linkedinUrl} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full bg-canvas border border-stone hover:border-bronze" aria-label="LinkedIn">
                  <Linkedin className="w-3.5 h-3.5" />
                </a>
              )}
              {settings.youtubeUrl && (
                <a href={settings.youtubeUrl} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full bg-canvas border border-stone hover:border-bronze" aria-label="YouTube">
                  <Youtube className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>

          <div className="lg:col-span-2 space-y-3.5">
            <h3 className="text-[11px] font-sans uppercase tracking-[0.2em] text-stone-dark font-semibold">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-graphite">
              <li><Link href="/" className="hover:text-ink transition-colors">Home</Link></li>
              <li><Link href="/properties" className="hover:text-ink transition-colors">Properties</Link></li>
              <li><Link href="/services" className="hover:text-ink transition-colors">Expertise</Link></li>
              <li><Link href="/about" className="hover:text-ink transition-colors">About Us</Link></li>
              <li><Link href="/compare" className="hover:text-ink transition-colors">Compare</Link></li>
              <li><Link href="/contact" className="hover:text-ink transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-[11px] font-sans uppercase tracking-[0.2em] text-stone-dark font-semibold">
              Property Types
            </h3>
            <ul className="space-y-2.5 text-sm text-graphite">
              <li><Link href="/properties?category=1-bhk-homes" className="hover:text-ink transition-colors">1 BHK &amp; 2 BHK Homes</Link></li>
              <li><Link href="/properties?category=3-bhk-homes" className="hover:text-ink transition-colors">3 BHK &amp; 4 BHK Residences</Link></li>
              <li><Link href="/properties?category=5-bhk-penthouses" className="hover:text-ink transition-colors">5 BHK &amp; Penthouses</Link></li>
              <li><Link href="/properties?category=commercial-spaces" className="hover:text-ink transition-colors">Commercial Spaces</Link></li>
              <li><Link href="/properties?category=plots-and-land" className="hover:text-ink transition-colors">Plots &amp; Plotting</Link></li>
              <li><Link href="/properties?listingType=rent" className="hover:text-ink transition-colors">Rentals</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-[11px] font-sans uppercase tracking-[0.2em] text-stone-dark font-semibold">
              Advisory Desk
            </h3>
            <div className="space-y-3 text-sm text-graphite">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-bronze shrink-0 mt-0.5" />
                <span>
                  {settings.officeAddress || `${settings.city}, ${settings.state}, ${settings.country} (Digital Consultancy)`}
                </span>
              </div>
              {settings.phone && (
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-bronze shrink-0" />
                  <a href={`tel:${settings.phone}`} className="hover:text-ink">{settings.phone}</a>
                </div>
              )}
              {settings.email && (
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-bronze shrink-0" />
                  <a href={`mailto:${settings.email}`} className="hover:text-ink">{settings.email}</a>
                </div>
              )}
              {settings.reraNumber && (
                <div className="text-xs text-stone-dark">MahaRERA: {settings.reraNumber}</div>
              )}
            </div>
          </div>
        </div>

        {/* Bold Modern Oversized Wordmark */}
        <div className="pt-8 pb-6 border-t border-stone select-none overflow-hidden">
          <div className="font-display font-bold tracking-[-0.055em] text-ink/[0.08] leading-[0.86] text-[clamp(3.2rem,14vw,14rem)] whitespace-nowrap">
            AASHRAY PRIME<span className="text-bronze/40">.</span>
          </div>
        </div>

        {/* Colophon Bar */}
        <div className="pt-6 border-t border-stone flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-dark">
          <p>
            © {year} {settings.companyName} · Founded by {settings.founderName} · {settings.city},{" "}
            {settings.state}
          </p>
          <div className="flex items-center gap-6">
            <Link href="/sitemap.xml" className="hover:text-ink transition-colors">
              Sitemap
            </Link>
            <Link href="/admin" className="inline-flex items-center gap-1.5 hover:text-ink transition-colors">
              <Shield className="w-3.5 h-3.5" />
              <span>Admin</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

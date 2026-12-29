"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Instagram, Menu, Shield, X } from "lucide-react";
import type { SiteSettings } from "@/types";
import { useEnquiryModal } from "@/components/EnquiryModalProvider";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/properties", label: "Properties" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader({ settings }: { settings: SiteSettings }) {
  const pathname = usePathname();
  const { openEnquiry } = useEnquiryModal();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  if (pathname.startsWith("/admin")) return null;

  return (
    <>
      <header className="fixed top-3.5 sm:top-5 inset-x-0 z-50 px-4 sm:px-8 pointer-events-none">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4">
          {/* Distinctive Left-Anchored Brand Mark */}
          <Link
            href="/"
            className={cn(
              "pointer-events-auto inline-flex items-center gap-3 pl-2 pr-4 py-1.5 rounded-full border transition-all duration-300",
              scrolled
                ? "bg-canvas/95 backdrop-blur-md border-stone shadow-[0_8px_28px_rgba(28,27,25,0.08)]"
                : "bg-canvas/90 backdrop-blur-md border-stone/80 shadow-[0_4px_18px_rgba(28,27,25,0.05)]"
            )}
          >
            <span className="relative w-8 h-8 rounded-full bg-ink text-canvas flex items-center justify-center font-display font-bold text-xs tracking-tight shrink-0">
              AP
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-bronze border-2 border-canvas" />
            </span>
            <span className="leading-none">
              <span className="block font-display font-bold text-sm tracking-[-0.03em] text-ink">
                AASHRAY<span className="text-bronze">.</span>
              </span>
              <span className="block text-[9px] uppercase tracking-[0.18em] text-stone-dark mt-0.5">
                {settings.city}
              </span>
            </span>
          </Link>

          {/* Simple Clear Navigation Dock (Desktop) */}
          <div
            className={cn(
              "pointer-events-auto hidden lg:flex items-center gap-1 p-1.5 rounded-full border transition-all duration-300",
              scrolled
                ? "bg-canvas/95 backdrop-blur-md border-stone shadow-[0_8px_28px_rgba(28,27,25,0.08)]"
                : "bg-canvas/90 backdrop-blur-md border-stone/80 shadow-[0_4px_18px_rgba(28,27,25,0.05)]"
            )}
          >
            <nav className="flex items-center gap-0.5" aria-label="Main navigation">
              {NAV_LINKS.map((link) => {
                const active =
                  link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "px-4 py-2 rounded-full text-xs font-medium transition-colors",
                      active
                        ? "bg-ivory text-ink font-semibold"
                        : "text-graphite hover:text-ink hover:bg-ivory/60"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => openEnquiry({ type: "general", heading: "Enquire Now" })}
              className="ml-2 inline-flex items-center gap-1.5 bg-ink text-canvas px-5 py-2 rounded-full text-xs font-medium hover:bg-bronze transition-colors duration-300"
            >
              <span>Enquire Now</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="pointer-events-auto lg:hidden flex items-center gap-2">
            <button
              type="button"
              onClick={() => openEnquiry({ type: "general", heading: "Enquire Now" })}
              className="bg-ink text-canvas px-4 py-2.5 rounded-full text-xs font-medium hover:bg-bronze transition-colors"
            >
              Enquire Now
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="p-2.5 rounded-full bg-canvas/95 backdrop-blur-md border border-stone text-ink shadow-sm"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Simple Touch-Friendly Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] lg:hidden bg-ink/30 backdrop-blur-sm flex justify-end"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-[85vw] max-w-sm h-full bg-ivory text-ink p-6 flex flex-col justify-between border-l border-stone shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-stone">
                  <div className="font-display font-bold text-lg tracking-tight">
                    AASHRAY<span className="text-bronze">.</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    className="p-2 rounded-full border border-stone bg-canvas text-ink"
                    aria-label="Close menu"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <nav className="mt-5 flex flex-col gap-1">
                  {[...NAV_LINKS, { href: "/compare", label: "Compare Properties" }].map((link) => {
                    const active =
                      link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "py-3.5 px-4 rounded-xl flex items-center justify-between text-lg font-display font-semibold tracking-tight transition-colors",
                          active ? "bg-canvas text-ink" : "text-graphite hover:bg-canvas/60"
                        )}
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="w-4 h-4 text-stone-dark" />
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="space-y-4 pt-5 border-t border-stone">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openEnquiry({ type: "general", heading: "Enquire Now" });
                  }}
                  className="w-full bg-ink text-canvas py-3.5 rounded-full text-sm font-medium inline-flex items-center justify-center gap-2 hover:bg-bronze transition-colors"
                >
                  <span>Enquire Now</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <div className="flex items-center justify-between text-xs text-graphite px-1">
                  {settings.instagramUrl && (
                    <a
                      href={settings.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 hover:text-bronze"
                    >
                      <Instagram className="w-4 h-4" />
                      <span>{settings.instagramHandle}</span>
                    </a>
                  )}
                  <Link href="/admin" onClick={() => setMobileOpen(false)} className="inline-flex items-center gap-1 hover:text-ink">
                    <Shield className="w-3.5 h-3.5" />
                    <span>Admin</span>
                  </Link>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

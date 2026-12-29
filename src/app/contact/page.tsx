import type { Metadata } from "next";
import { Instagram, Mail, MapPin, MessageCircle, Phone, Shield } from "lucide-react";
import { FAQS } from "@/config/siteConfig";
import { getSiteSettings } from "@/lib/db";
import { buildWhatsAppLink, getGoogleMapEmbedSrc } from "@/lib/utils";
import { EnquiryForm } from "@/components/EnquiryForm";
import { FaqAccordion } from "@/components/FaqAccordion";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Reach Aashray Prime Properties in Nashik, Maharashtra for verified homes, commercial properties, plots, rentals, and private site visits.",
};

export default async function ContactPage() {
  const settings = await getSiteSettings();
  const waDirectUrl = settings.whatsappNumber
    ? buildWhatsAppLink(
        settings.whatsappNumber,
        `Hello ${settings.companyName}, I would like to enquire about properties in ${settings.city}.`
      )
    : null;

  const mapSrc = getGoogleMapEmbedSrc({
    customEmbedUrl: settings.googleMapsEmbedUrl,
    address: settings.officeAddress || undefined,
    fallbackQuery: `${settings.city}, ${settings.state}, ${settings.country}`,
  });

  return (
    <div className="bg-canvas min-h-screen">
      <section className="pt-32 sm:pt-36 pb-14 bg-ivory border-b border-stone/70">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-8 space-y-3">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze-dark">
              <span className="w-2 h-2 rounded-full bg-bronze" />
              <span>Contact Desk · {settings.city}</span>
            </div>
            <h1 className="font-display font-bold text-4xl sm:text-6xl tracking-[-0.045em] leading-[0.98] text-ink">
              Let&rsquo;s talk directly.
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm text-graphite leading-relaxed">
              Share your details and {settings.founderName} will personally connect with you. Your
              number stays private.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 max-w-[1440px] mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-4">
            <div className="bg-ivory border border-stone/70 rounded-2xl p-5 flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-canvas border border-stone flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4 text-bronze" />
              </div>
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-stone-dark">
                  Location
                </div>
                <div className="text-sm font-semibold text-ink mt-0.5">
                  {settings.officeAddress || `${settings.city}, ${settings.state}, ${settings.country}`}
                </div>
                {!settings.officeAddress && (
                  <p className="text-xs text-graphite mt-1">
                    Asset-light digital consultancy. Site visits arranged directly at properties.
                  </p>
                )}
              </div>
            </div>

            {settings.instagramUrl && (
              <div className="bg-ivory border border-stone/70 rounded-2xl p-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-canvas border border-stone flex items-center justify-center shrink-0">
                  <Instagram className="w-4 h-4 text-bronze" />
                </div>
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-stone-dark">
                    Official Instagram
                  </div>
                  <a
                    href={settings.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-ink hover:text-bronze-dark"
                  >
                    {settings.instagramHandle}
                  </a>
                </div>
              </div>
            )}

            {settings.phone && (
              <div className="bg-ivory border border-stone/70 rounded-2xl p-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-canvas border border-stone flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-bronze" />
                </div>
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-stone-dark">
                    Phone
                  </div>
                  <a href={`tel:${settings.phone}`} className="text-sm font-semibold text-ink hover:text-bronze-dark">
                    {settings.phone}
                  </a>
                </div>
              </div>
            )}

            {settings.email && (
              <div className="bg-ivory border border-stone/70 rounded-2xl p-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-canvas border border-stone flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-bronze" />
                </div>
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.16em] text-stone-dark">
                    Email
                  </div>
                  <a href={`mailto:${settings.email}`} className="text-sm font-semibold text-ink hover:text-bronze-dark">
                    {settings.email}
                  </a>
                </div>
              </div>
            )}
          </div>

          {waDirectUrl && (
            <a
              href={waDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-ink text-canvas px-6 py-3.5 rounded-full text-xs font-medium hover:bg-bronze transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          )}

          {!settings.phone && !settings.email && !waDirectUrl && (
            <div className="bg-beige/65 border border-stone rounded-2xl p-5 flex items-start gap-3">
              <Shield className="w-4 h-4 text-bronze shrink-0 mt-0.5" />
              <p className="text-xs text-graphite leading-relaxed">
                Direct phone numbers stay private and are shared after you submit an enquiry or DM{" "}
                <strong>{settings.instagramHandle}</strong>. Configure public contact details anytime
                inside <strong>Admin → Website &amp; Contact</strong>.
              </p>
            </div>
          )}
        </div>

        <div className="lg:col-span-7 bg-ivory border border-stone rounded-3xl p-7 sm:p-10 space-y-5">
          <h2 className="font-display font-bold text-3xl tracking-[-0.03em] text-ink">
            Send your enquiry
          </h2>
          <EnquiryForm settings={settings} />
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-4 sm:px-8 pb-20">
        <div className="w-full h-[380px] rounded-3xl overflow-hidden border border-stone bg-ivory">
          <iframe title={`${settings.companyName} Map`} src={mapSrc} className="w-full h-full border-0" loading="lazy" />
        </div>
      </section>

      <section className="pb-24 max-w-4xl mx-auto px-4 sm:px-8 space-y-8">
        <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.035em] text-ink text-center">
          Frequently asked questions
        </h2>
        <FaqAccordion items={FAQS} />
      </section>
    </div>
  );
}

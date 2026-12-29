import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { getSiteSettings } from "@/lib/db";
import { CompareProvider } from "@/components/CompareContext";
import { CompareBar } from "@/components/CompareBar";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { EnquiryModalProvider } from "@/components/EnquiryModalProvider";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default:
        settings.seoTitle ||
        `${settings.companyName} | Architectural Real Estate in ${settings.city}`,
      template: `%s — ${settings.companyName}`,
    },
    description: settings.seoDescription || settings.shortDescription,
    keywords: [
      "Aashray Prime Properties",
      "Nashik real estate",
      "modern residences Nashik",
      "1 BHK 2 BHK 3 BHK 4 BHK 5 BHK Nashik",
      "penthouses Nashik",
      "commercial property Nashik",
      "plots in Nashik",
      "Aniket Jadhav",
      "Gangapur Road properties",
      "College Road flats",
    ],
    openGraph: {
      title: settings.seoTitle || settings.companyName,
      description: settings.seoDescription || settings.shortDescription,
      url: baseUrl,
      siteName: settings.companyName,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: settings.heroImage || "/images/hero.jpg",
          width: 1200,
          height: 630,
          alt: settings.companyName,
        },
      ],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#FDFCF9",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSiteSettings();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: settings.companyName,
    description: settings.shortDescription,
    url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
    slogan: settings.tagline,
    founder: {
      "@type": "Person",
      name: settings.founderName,
      jobTitle: settings.founderTitle,
    },
    areaServed: {
      "@type": "City",
      name: settings.city,
      containedInPlace: {
        "@type": "State",
        name: settings.state,
      },
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: settings.city,
      addressRegion: settings.state,
      addressCountry: "IN",
      ...(settings.officeAddress ? { streetAddress: settings.officeAddress } : {}),
    },
    ...(settings.phone ? { telephone: settings.phone } : {}),
    ...(settings.email ? { email: settings.email } : {}),
    sameAs: [
      settings.instagramUrl,
      settings.facebookUrl,
      settings.linkedinUrl,
      settings.youtubeUrl,
    ].filter(Boolean),
  };

  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col bg-canvas text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <CompareProvider>
          <EnquiryModalProvider settings={settings}>
            <SiteHeader settings={settings} />
            <main className="flex-1">{children}</main>
            <SiteFooter settings={settings} />
            <CompareBar />
          </EnquiryModalProvider>
        </CompareProvider>
      </body>
    </html>
  );
}

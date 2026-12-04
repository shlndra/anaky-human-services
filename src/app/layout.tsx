import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { COMPANY_INFO, SERVICE_AREAS } from "@/data/company";
import { QuoteLocationProvider } from "@/components/QuoteLocationContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-outfit",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://anaky-human-services.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${COMPANY_INFO.name} | Pharmaceutical & Medication Delivery Across Ohio`,
    template: `%s | ${COMPANY_INFO.name}`,
  },
  description:
    "HIPAA & OSHA compliant pharmaceutical and medication delivery for nursing homes and assisted living facilities across 11 Ohio locations, contracted with Polaris Rx. Call (646) 300-4901.",
  keywords: [
    "Anaky Human Services Greater Cleveland",
    "Ohio pharmaceutical delivery",
    "nursing home medication courier Ohio",
    "assisted living pharmacy delivery",
    "Polaris Rx delivery partner",
    "HIPAA OSHA medical courier Cleveland",
    "Maple Heights Beachwood Hudson Dover medication delivery",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: COMPANY_INFO.name,
    title: `${COMPANY_INFO.name} — Reliable Ohio Pharmaceutical Courier`,
    description:
      "On-time medication delivery for skilled nursing and assisted living facilities across Greater Cleveland and Northeast Ohio, contracted with Polaris Rx.",
    images: [
      {
        url: "/images/hero-fleet-van.jpg",
        width: 1376,
        height: 768,
        alt: "Anaky Human Services Greater Cleveland medical courier Sprinter van with official fleet emblem and tamper-evident medication tote",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${COMPANY_INFO.name} | Ohio Pharmaceutical Logistics`,
    description:
      "Contracted with Polaris Rx. HIPAA & OSHA compliant medication delivery across 11 Ohio cities.",
    images: ["/images/hero-fleet-van.jpg"],
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: COMPANY_INFO.name,
    description: COMPANY_INFO.aboutSummary,
    url: SITE_URL,
    image: `${SITE_URL}/images/hero-fleet-van.jpg`,
    logo: `${SITE_URL}/images/anaky-logo-white.png`,
    telephone: "+1-646-300-4901",
    email: COMPANY_INFO.contact.email,
    areaServed: SERVICE_AREAS.map((area) => ({
      "@type": "City",
      name: area.city,
      containedInPlace: {
        "@type": "State",
        name: "Ohio",
      },
    })),
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+1-646-300-4901",
        contactType: "customer service",
        areaServed: "US-OH",
      },
      {
        "@type": "ContactPoint",
        telephone: "+1-330-242-8030",
        contactType: "executive director",
        areaServed: "US-OH",
      },
    ],
  };

  return (
    <html lang="en" className={`${outfit.variable} ${plusJakarta.variable}`}>
      <body className="min-h-screen antialiased selection:bg-[#059669]/20 selection:text-[#0A192F]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <QuoteLocationProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </QuoteLocationProvider>
      </body>
    </html>
  );
}

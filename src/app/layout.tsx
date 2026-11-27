import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { BUSINESS_INFO } from "@/content/siteCopy";
import { ALLOW_INDEXING, SITE_URL } from "@/content/seo";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ScrollProgressMotion } from "@/components/ScrollProgressMotion";
import "./globals.css";

const playfair = localFont({
  src: [
    { path: "./fonts/playfair-normal.woff2", weight: "400 900", style: "normal" },
    { path: "./fonts/playfair-italic.woff2", weight: "400 900", style: "italic" },
  ],
  variable: "--font-playfair",
  display: "swap",
});

const manrope = localFont({
  src: [{ path: "./fonts/manrope-normal.woff2", weight: "200 800", style: "normal" }],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mewari Pickles, Papad & Spices for Hotels | Indra’s Delicacy",
  description:
    "Mewari pickles, handmade papad and spices for hotels. Heritage dating to 1994. Contact Indra’s Delicacy, Udaipur for bulk-supply enquiries.",
  robots: ALLOW_INDEXING
    ? { index: true, follow: true }
    : { index: false, follow: false },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: BUSINESS_INFO.brandName,
  legalName: BUSINESS_INFO.legalFirm,
  url: SITE_URL,
  logo: `${SITE_URL}/brand/indras-delicacy-logo.svg`,
  email: BUSINESS_INFO.email.display,
  telephone: BUSINESS_INFO.phones.map((p) => p.display),
  address: {
    "@type": "PostalAddress",
    streetAddress: "Shop No. 5, opposite Divya Jyoti Apartment",
    addressLocality: "Udaipur",
    addressRegion: "Rajasthan",
    postalCode: "313001",
    addressCountry: "IN",
  },
  taxID: BUSINESS_INFO.gstin,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

  return (
    <html lang="en" className={`${playfair.variable} ${manrope.variable}`}>
      <body className="min-h-screen bg-[#FFF1D6] text-[#351912] antialiased selection:bg-[#F5B51B] selection:text-[#351912]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded focus:bg-[#F5B51B] focus:px-4 focus:py-2 focus:font-bold focus:text-[#351912]"
        >
          Skip to main content
        </a>

        <ScrollProgressMotion />
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />

        {gaId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}', { anonymize_ip: true });
              `}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}

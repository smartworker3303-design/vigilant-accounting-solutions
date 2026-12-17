import type { Metadata } from "next";
import "./globals.css";
import { services } from "./services/data";
import { SITE_URL, absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Vigilant Accounting Solutions | Accounting, Tax & CFO Services",
    template: "%s | Vigilant Accounting Solutions",
  },
  description:
    "Vigilant Accounting Solutions provides expert corporate bookkeeping, tax preparation & planning, payroll management, fraud protection, and virtual CFO services for modern businesses.",
  keywords: [
    "Vigilant Accounting Solutions",
    "Vigilant Accounting",
    "Vigilant Accounting Services",
    "Vigilant Accounts",
    "vasbpo",
    "accounting services",
    "corporate bookkeeping",
    "tax preparation",
    "corporate tax planning",
    "payroll management",
    "virtual CFO services",
    "financial reporting",
    "fraud protection",
    "vendor management",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Vigilant Accounting Solutions | Accounting, Tax & CFO Services",
    description:
      "Expert corporate bookkeeping, tax preparation & planning, payroll management, and virtual CFO advisory for modern businesses.",
    url: SITE_URL,
    siteName: "Vigilant Accounting Solutions",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: absoluteUrl("/icon.png"),
        width: 512,
        height: 512,
        alt: "Vigilant Accounting Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vigilant Accounting Solutions | Accounting, Tax & CFO Services",
    description:
      "Expert bookkeeping, corporate tax preparation, payroll management, and virtual CFO services for modern businesses.",
    images: [absoluteUrl("/icon.png")],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [{ url: "/icon.png", type: "image/png", sizes: "192x192" }],
    shortcut: "/icon.png",
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    other: {
      rel: "apple-touch-icon-precomposed",
      url: "/apple-icon.png",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "AccountingService",
    "@id": `${SITE_URL}/#organization`,
    name: "Vigilant Accounting Solutions",
    alternateName: [
      "Vigilant Accounting",
      "Vigilant Accounting Services",
      "Vigilant Accounts",
      "VASBPO",
    ],
    image: absoluteUrl("/icon.png"),
    logo: absoluteUrl("/icon.png"),
    description:
      "Premier accounting firm providing corporate bookkeeping, tax preparation and planning, payroll management, fraud protection, and virtual CFO advisory.",
    address: {
      "@type": "PostalAddress",
      addressCountry: "US",
    },
    areaServed: "US",
    telephone: "+1-929-695-3547",
    email: "infovasbpo@gmail.com",
    url: SITE_URL,
    sameAs: ["https://www.linkedin.com/company/113085087/"],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+1-929-695-3547",
      email: "infovasbpo@gmail.com",
      contactType: "customer service",
      availableLanguage: ["English"],
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Accounting & Financial Advisory Services",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.description,
          url: absoluteUrl(`/services/${service.slug}`),
        },
      })),
    },
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: "Vigilant Accounting Solutions",
    alternateName: ["Vigilant Accounting", "www.vasbpo.net", "vasbpo.net"],
    url: SITE_URL,
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };

  return (
    <html lang="en">
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}

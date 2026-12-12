import type { Metadata } from "next";
import "./globals.css";
import { services } from "./services/data";

export const metadata: Metadata = {
  metadataBase: new URL("https://vasbpo.net"),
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
    url: "https://vasbpo.net",
    siteName: "Vigilant Accounting Solutions",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://vasbpo.net/icon.png",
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
    images: ["https://vasbpo.net/icon.png"],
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
    "@id": "https://vasbpo.net/#organization",
    name: "Vigilant Accounting Solutions",
    alternateName: [
      "Vigilant Accounting",
      "Vigilant Accounting Services",
      "Vigilant Accounts",
      "VASBPO",
    ],
    image: "https://vasbpo.net/icon.png",
    logo: "https://vasbpo.net/icon.png",
    description:
      "Premier accounting firm providing corporate bookkeeping, tax preparation and planning, payroll management, fraud protection, and virtual CFO advisory.",
    address: {
      "@type": "PostalAddress",
      addressCountry: "US",
    },
    areaServed: "US",
    telephone: "+1-929-695-3547",
    email: "infovasbpo@gmail.com",
    url: "https://vasbpo.net",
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
          url: `https://vasbpo.net/services/${service.slug}`,
        },
      })),
    },
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://vasbpo.net/#website",
    name: "Vigilant Accounting Solutions",
    alternateName: ["Vigilant Accounting", "vasbpo.net"],
    url: "https://vasbpo.net",
    publisher: {
      "@id": "https://vasbpo.net/#organization",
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

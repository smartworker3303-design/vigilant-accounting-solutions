import type { Metadata } from "next";
import { SITE_URL, absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute:
      "Vigilant Accounting Solutions Contact | Bookkeeping, Tax & CFO Consultation",
  },
  description:
    "Contact Vigilant Accounting Solutions by phone (+1-929-695-3547), email (infovasbpo@gmail.com), or online consultation form for accounting, payroll, corporate tax, and CFO services.",
  keywords: [
    "Vigilant Accounting Solutions contact",
    "contact Vigilant Accounting Solutions",
    "Vigilant Accounting phone number",
    "Vigilant Accounting email",
    "vasbpo contact",
    "accounting consultation",
    "bookkeeping quote",
    "corporate tax consultation",
  ],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title:
      "Vigilant Accounting Solutions Contact | Bookkeeping, Tax & CFO Consultation",
    description:
      "Reach Vigilant Accounting Solutions (+1-929-695-3547, infovasbpo@gmail.com) for corporate accounting, tax management, payroll, and CFO advisory.",
    url: absoluteUrl("/contact"),
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vigilant Accounting Solutions Contact | Free Consultation",
    description:
      "Contact Vigilant Accounting Solutions for expert bookkeeping, tax preparation, payroll, and virtual CFO services.",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const contactPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Vigilant Accounting Solutions",
    description:
      "Contact Vigilant Accounting Solutions for corporate accounting, bookkeeping, payroll management, tax planning, and CFO advisory.",
    url: absoluteUrl("/contact"),
    mainEntity: {
      "@type": "AccountingService",
      name: "Vigilant Accounting Solutions",
      url: SITE_URL,
      telephone: "+1-929-695-3547",
      email: "infovasbpo@gmail.com",
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+1-929-695-3547",
        email: "infovasbpo@gmail.com",
        contactType: "customer service",
        availableLanguage: ["English"],
      },
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Contact Us",
        item: absoluteUrl("/contact"),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {children}
    </>
  );
}

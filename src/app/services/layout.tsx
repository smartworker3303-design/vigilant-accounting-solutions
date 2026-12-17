import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Accounting, Tax, Payroll & CFO Services",
  description:
    "Explore full-service corporate accounting, bookkeeping, payroll management, tax preparation & planning, daily sales reconciliation, vendor management, virtual CFO advisory, and fraud protection from Vigilant Accounting Solutions.",
  keywords: [
    "Accounting Services",
    "Bookkeeping Services",
    "Payroll Management & Reporting",
    "Corporate Tax Management & Preparation",
    "Daily Sales Reconciliation",
    "Vendor Management",
    "Financials and Reporting",
    "Virtual Monitoring & Surveillance",
    "Financial Consultancy & Loan Advisory",
    "Virtual CFO Services",
    "Fraud Protection Department",
    "Customer Service Billing Support",
    "Data Handling and Archiving",
    "Vigilant Accounting Solutions Services",
  ],
  alternates: {
    canonical: absoluteUrl("/services"),
  },
  openGraph: {
    title:
      "Accounting, Tax, Payroll & CFO Services | Vigilant Accounting Solutions",
    description:
      "Full-service bookkeeping, corporate tax management, payroll processing, virtual CFO advisory, and fraud protection tailored for modern businesses.",
    url: absoluteUrl("/services"),
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Accounting, Tax, Payroll & CFO Services | Vigilant Accounting Solutions",
    description:
      "Explore corporate accounting, tax strategy, payroll management, and fraud protection solutions.",
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

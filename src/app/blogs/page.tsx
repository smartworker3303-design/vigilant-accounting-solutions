import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  Receipt,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Blogs",
  description:
    "Read expert insights, guides, and tax strategies from Vigilant Accounting Solutions on corporate bookkeeping, tax planning, payroll compliance, and CFO advisory.",
  keywords: [
    "Accounting Blog",
    "Corporate Tax Tips",
    "Bookkeeping Guides",
    "Small Business Finance Blog",
    "CFO Advisory Insights",
    "Vigilant Accounting Solutions Blog",
  ],
  alternates: {
    canonical: "/blogs",
  },
  openGraph: {
    title: "Blogs | Vigilant Accounting Solutions",
    description:
      "Expert articles on corporate accounting, tax strategy, bookkeeping, and financial growth.",
    url: "/blogs",
    type: "website",
  },
};

const blogTopics = [
  {
    title: "Tax Strategy & Compliance",
    description:
      "Actionable guides on corporate deductions, quarterly estimated taxes, entity structuring, and IRS compliance updates.",
    icon: Receipt,
    href: "/services/tax-management",
  },
  {
    title: "Bookkeeping & Reporting",
    description:
      "Best practices for general ledger accuracy, monthly closes, cash flow visibility, and audit-ready financial statements.",
    icon: Calculator,
    href: "/services/accounting-services",
  },
  {
    title: "CFO & Growth Advisory",
    description:
      "Strategic insights on budgeting, margin optimization, capital planning, and scaling your financial operations.",
    icon: TrendingUp,
    href: "/services/financial-consultancy",
  },
  {
    title: "Payroll & Fraud Controls",
    description:
      "Practical frameworks for multi-state payroll accuracy, vendor auditing, and safeguarding business assets.",
    icon: ShieldCheck,
    href: "/services/fraud-protection",
  },
];

export default function BlogsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Vigilant Accounting Solutions Blog",
    description:
      "Financial management, corporate tax, bookkeeping, and CFO advisory insights for modern businesses.",
    url: "https://vasbpo.net/blogs",
    publisher: {
      "@type": "Organization",
      name: "Vigilant Accounting Solutions",
      url: "https://vasbpo.net",
      logo: {
        "@type": "ImageObject",
        url: "https://vasbpo.net/icon.png",
      },
    },
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />

      {/* Hero Section */}
      <section className="relative h-[65vh] min-h-[500px] px-4 overflow-hidden flex items-center justify-center border-b-[8px] border-accent">
        <div className="absolute inset-0 z-0 bg-[url('https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center bg-fixed"></div>
        <div className="absolute inset-0 z-10 bg-black/65"></div>
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-gray-50 to-transparent z-10"></div>

        <div className="container mx-auto relative z-20 text-center max-w-5xl mt-8">
          <div className="inline-block bg-accent/20 border border-accent/50 px-6 py-2.5 rounded-full mb-6 backdrop-blur-md shadow-lg shadow-accent/10">
            <span className="text-white font-bold tracking-[0.25em] text-sm md:text-base uppercase drop-shadow-md">
              Vigilant Insights
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-serif font-black mb-6 text-white drop-shadow-2xl leading-[1.05] tracking-tight">
            Financial <span className="text-accent italic font-light">Blogs</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-200 font-light leading-relaxed drop-shadow-md max-w-2xl mx-auto">
            Practical insights on corporate tax planning, modern bookkeeping, cash flow strategy, and financial compliance to help your business thrive.
          </p>
        </div>
      </section>

      {/* Editorial Topics Section */}
      <section className="py-20 px-4 bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-14">
            <span className="text-accent font-bold uppercase tracking-wider text-sm mb-3 block">
              Editorial Focus
            </span>
            <h2 className="text-primary text-3xl md:text-5xl font-extrabold mb-5 tracking-tight">
              Topics We Cover
            </h2>
            <div className="h-1.5 w-20 bg-accent mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {blogTopics.map((topic) => {
              const Icon = topic.icon;
              return (
                <Link
                  key={topic.title}
                  href={topic.href}
                  className="group bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
                >
                  <div className="w-14 h-14 rounded-2xl bg-accent/10 text-accent flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                    <Icon size={28} strokeWidth={2.2} />
                  </div>
                  <h3 className="text-xl font-extrabold text-primary mb-3 group-hover:text-accent transition-colors">
                    {topic.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed font-medium flex-grow">
                    {topic.description}
                  </p>
                  <div className="mt-6 pt-4 border-t border-gray-100 inline-flex items-center gap-2 text-sm font-bold text-primary group-hover:text-accent transition-colors">
                    Related Service <ArrowRight size={16} />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Latest Articles Section */}
      <section className="py-24 px-4 bg-white flex-1">
        <div className="container mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <span className="text-accent font-bold uppercase tracking-wider text-sm mb-2 block">
                Knowledge Hub
              </span>
              <h2 className="text-primary text-3xl md:text-5xl font-extrabold tracking-tight">
                Latest Articles
              </h2>
            </div>
            <p className="text-gray-600 max-w-md text-base font-medium">
              Regularly updated accounting guides, tax updates, and financial playbooks written for business owners and executives.
            </p>
          </div>

          <div className="bg-gray-50 border border-gray-200 rounded-[2rem] p-10 md:p-16 text-center max-w-4xl mx-auto shadow-sm">
            <div className="w-16 h-16 rounded-2xl bg-accent/10 text-accent flex items-center justify-center mx-auto mb-6">
              <BookOpen size={32} />
            </div>
            <h3 className="text-2xl md:text-3xl font-extrabold text-primary mb-4">
              Our First Articles Are Publishing Soon
            </h3>
            <p className="text-gray-600 text-lg leading-relaxed max-w-2xl mx-auto mb-8">
              We are preparing in-depth, practical guides on corporate tax planning, bookkeeping workflows, payroll compliance, and virtual CFO strategies. Check back shortly for our upcoming releases.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/services"
                className="bg-accent hover:bg-accent-hover text-white px-8 py-3.5 rounded-lg font-bold transition-all shadow-lg shadow-accent/20 inline-flex items-center gap-2"
              >
                Explore Our Services <ArrowRight size={18} />
              </Link>
              <Link
                href="/contact"
                className="bg-white hover:bg-gray-100 text-primary border border-gray-300 px-8 py-3.5 rounded-lg font-bold transition-all"
              >
                Ask an Expert
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-24 px-4 relative overflow-hidden border-b-[6px] border-accent">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=2426&auto=format&fit=crop')] bg-cover bg-center opacity-5"></div>
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6 tracking-tight">
            Need Personalized Financial Guidance?
          </h2>
          <p className="text-xl text-gray-300 mb-10 font-medium">
            Schedule a consultation with our accounting and tax specialists to discuss your business goals.
          </p>
          <Link
            href="/contact"
            className="bg-accent hover:bg-accent-hover text-white px-10 py-5 rounded-lg font-bold text-xl transition-all shadow-xl shadow-accent/40 inline-flex items-center justify-center gap-3 mx-auto"
          >
            Contact Us Today <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}

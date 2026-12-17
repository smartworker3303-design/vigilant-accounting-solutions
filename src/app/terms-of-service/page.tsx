import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Scale, AlertTriangle, Mail, Phone, Globe } from "lucide-react";
import { SITE_URL, absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service and Financial/Tax Educational Disclaimer for Vigilant Accounting Solutions (www.vasbpo.net).",
  alternates: {
    canonical: "/terms-of-service",
  },
  openGraph: {
    title: "Terms of Service | Vigilant Accounting Solutions",
    description:
      "Review the Terms of Service, Financial & Tax Educational Disclaimer, and third-party advertising terms for www.vasbpo.net.",
    url: absoluteUrl("/terms-of-service"),
    type: "website",
  },
};

export default function TermsOfServicePage() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section className="relative h-[48vh] min-h-[380px] px-4 overflow-hidden flex items-center justify-center border-b-[8px] border-accent bg-primary-dark">
        <div className="absolute inset-0 z-0 bg-[url('https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-25"></div>
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/60 via-black/50 to-primary-dark/90"></div>

        <div className="container mx-auto relative z-20 text-center max-w-4xl mt-6">
          <div className="inline-flex items-center gap-2 bg-accent/20 border border-accent/50 px-5 py-2 rounded-full mb-5 backdrop-blur-md">
            <Scale size={18} className="text-accent" />
            <span className="text-white font-bold tracking-[0.2em] text-xs md:text-sm uppercase">
              Terms &amp; Disclaimers
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-black mb-4 text-white drop-shadow-xl leading-tight tracking-tight">
            Terms of <span className="text-accent italic font-light">Service</span>
          </h1>
          <p className="text-base md:text-lg text-gray-200 font-light max-w-2xl mx-auto">
            Rules governing the use of{" "}
            <span className="font-semibold text-white">vasbpo.net</span>, our blog publications, and important financial &amp; tax disclaimers.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="py-16 md:py-20 px-4 flex-1">
        <div className="container mx-auto max-w-4xl">
          <div className="bg-white rounded-[2rem] shadow-xl border border-gray-100 p-8 md:p-14 space-y-10 text-gray-700 leading-relaxed">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-200 text-sm text-gray-500 font-medium">
              <p>
                <strong className="text-primary">Effective Date:</strong> December 11, 2026
              </p>
              <p>
                <strong className="text-primary">Last Updated:</strong> December 11, 2026
              </p>
            </div>

            <section className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-extrabold text-primary">
                1. Acceptance of Terms
              </h2>
              <p>
                By accessing or using{" "}
                <Link href="/" className="text-accent font-semibold hover:underline">
                  {SITE_URL}
                </Link>{" "}
                (the &ldquo;Site&rdquo;), operated by <strong>Vigilant Accounting Solutions</strong> (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;), you agree to be bound by these Terms of Service and our{" "}
                <Link href="/privacy-policy" className="text-accent font-semibold hover:underline">
                  Privacy Policy
                </Link>
                . If you do not agree to these Terms, please discontinue using the Site.
              </p>
            </section>

            {/* Financial, Tax & Professional Disclaimer */}
            <section className="space-y-4 bg-orange-50/70 border border-accent/25 rounded-2xl p-6 md:p-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-accent/15 text-accent flex items-center justify-center shrink-0">
                  <AlertTriangle size={22} />
                </div>
                <h2 className="text-2xl md:text-3xl font-extrabold text-primary">
                  2. Financial, Accounting &amp; Tax Disclaimer
                </h2>
              </div>
              <p>
                <strong>Educational &amp; Informational Purpose Only:</strong> All articles, blog posts, checklists, examples, calculators, service overviews, and other materials published on{" "}
                <strong>vasbpo.net</strong> (including our{" "}
                <Link href="/blogs" className="text-accent font-semibold hover:underline">
                  Blogs
                </Link>{" "}
                section) are provided solely for general educational and informational purposes.
              </p>
              <p>
                <strong>Not Personalized Professional Advice:</strong> Nothing on this Site constitutes formal accounting, tax, audit, legal, financial, or investment advice tailored to your specific situation. Federal, state, local, and international tax regulations and accounting standards change frequently and apply differently depending on your business structure, jurisdiction, and facts. You should always consult a qualified CPA, tax professional, or legal counsel before making financial or tax decisions based on information read online.
              </p>
              <p>
                <strong>No Client-Advisor Relationship:</strong> Visiting this Site, reading our blog posts, or submitting an inquiry through our{" "}
                <Link href="/contact" className="text-accent font-semibold hover:underline">
                  Contact Us
                </Link>{" "}
                form does <strong>not</strong> create an accountant-client, CPA-client, or fiduciary relationship between you and Vigilant Accounting Solutions. A formal client relationship is established only when both parties execute a written engagement agreement defining scope, fees, and responsibilities.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-extrabold text-primary">
                3. Permitted Use &amp; Prohibited Conduct
              </h2>
              <p>
                You may access and read the Site for lawful personal or internal business research purposes. You agree not to:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  Copy, scrape, systematically harvest, or republish our blog articles or Site content using automated bots or scrapers without written consent.
                </li>
                <li>
                  Attempt to bypass security controls, probe administrative areas, or disrupt the availability or performance of the Site or its database infrastructure.
                </li>
                <li>
                  Submit false, misleading, spam, or unlawful content through our contact forms, or upload sensitive personal identifiers (such as SSNs, bank passwords, or credit card details) through public inquiry fields.
                </li>
                <li>
                  Generate artificial or invalid clicks/impressions on advertisements displayed on the Site.
                </li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-extrabold text-primary">
                4. Intellectual Property Rights
              </h2>
              <p>
                All original content on <strong>vasbpo.net</strong>—including blog articles, guides, page copy, trademarks, brand logos, graphics, and site design—is the intellectual property of Vigilant Accounting Solutions or its licensors and is protected under applicable copyright and trademark laws. You may share links to our articles and quote brief excerpts with clear attribution and a direct link back to the original page, but full reproduction or commercial resale of our content is prohibited without prior written permission.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-extrabold text-primary">
                5. Third-Party Advertisements, Links &amp; Disclosures
              </h2>
              <p>
                Certain sections of the Site (such as our{" "}
                <Link href="/blogs" className="text-accent font-semibold hover:underline">
                  Blogs
                </Link>{" "}
                pages) may display third-party advertisements served through networks such as <strong>Google AdSense</strong>, as well as links to external websites, government resources, or accounting/software platforms.
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  Vigilant Accounting Solutions does not control, endorse, or guarantee the accuracy, pricing, availability, or safety of third-party products, services, or websites advertised or linked on the Site.
                </li>
                <li>
                  Any transactions, subscriptions, or correspondence between you and third-party advertisers or external websites are solely between you and that third party.
                </li>
                <li>
                  Where an article contains sponsored placements or affiliate referral links, we will provide clear disclosure in accordance with applicable advertising guidelines.
                </li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-extrabold text-primary">
                6. Disclaimer of Warranties
              </h2>
              <p>
                While we aim to keep our articles and service descriptions accurate, timely, and well-researched, the Site and all content on it are provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis without warranties of any kind, whether express or implied, including implied warranties of accuracy, completeness, merchantability, fitness for a particular purpose, or non-infringement. We do not guarantee uninterrupted or error-free access to the Site.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-extrabold text-primary">
                7. Limitation of Liability
              </h2>
              <p>
                To the fullest extent permitted by applicable law, Vigilant Accounting Solutions, its owners, employees, authors, and partners shall not be liable for any direct, indirect, incidental, special, consequential, or punitive damages—including loss of revenue, lost profits, tax penalties, interest, or data loss—arising out of or related to your use of, or reliance upon, free informational content on <strong>vasbpo.net</strong>, third-party advertisements, or temporary unavailability of the Site.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-extrabold text-primary">
                8. Indemnification
              </h2>
              <p>
                You agree to indemnify and hold harmless Vigilant Accounting Solutions and its affiliates from and against any claims, liabilities, damages, losses, or reasonable expenses arising out of your misuse of the Site, violation of these Terms of Service, or infringement of any third-party rights.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-extrabold text-primary">
                9. Modifications &amp; Governing Law
              </h2>
              <p>
                We reserve the right to update, modify, or discontinue any part of the Site or revise these Terms of Service at any time without prior notice. Updated Terms become effective upon posting on this page with a revised &ldquo;Last Updated&rdquo; date. Your continued use of the Site after changes are posted constitutes acceptance of the revised Terms. These Terms shall be governed by and construed in accordance with applicable laws of the United States, without regard to conflict-of-law principles.
              </p>
            </section>

            <section className="space-y-4 bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl font-extrabold text-primary">
                10. Contact Information
              </h2>
              <p>
                If you have questions regarding these Terms of Service or the disclaimers above, please contact us:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="flex items-center gap-3 text-sm font-medium text-primary">
                  <Mail size={18} className="text-accent shrink-0" />
                  <a
                    href="mailto:infovasbpo@gmail.com"
                    className="hover:text-accent transition-colors break-all"
                  >
                    infovasbpo@gmail.com
                  </a>
                </div>
                <div className="flex items-center gap-3 text-sm font-medium text-primary">
                  <Phone size={18} className="text-accent shrink-0" />
                  <span>+1-929-695-3547</span>
                </div>
                <div className="flex items-center gap-3 text-sm font-medium text-primary">
                  <Globe size={18} className="text-accent shrink-0" />
                  <Link href="/" className="hover:text-accent transition-colors">
                    {SITE_URL}
                  </Link>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

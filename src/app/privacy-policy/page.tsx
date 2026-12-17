import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ShieldCheck, Cookie, Mail, Phone, Globe } from "lucide-react";
import { SITE_URL, absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Vigilant Accounting Solutions (www.vasbpo.net), detailing how we collect, use, and protect your data, including Google AdSense cookie disclosures and opt-out options.",
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy | Vigilant Accounting Solutions",
    description:
      "Learn how Vigilant Accounting Solutions handles personal information, cookies, and Google AdSense advertising disclosures on www.vasbpo.net.",
    url: absoluteUrl("/privacy-policy"),
    type: "website",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section className="relative h-[48vh] min-h-[380px] px-4 overflow-hidden flex items-center justify-center border-b-[8px] border-accent bg-primary-dark">
        <div className="absolute inset-0 z-0 bg-[url('https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-25"></div>
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/60 via-black/50 to-primary-dark/90"></div>

        <div className="container mx-auto relative z-20 text-center max-w-4xl mt-6">
          <div className="inline-flex items-center gap-2 bg-accent/20 border border-accent/50 px-5 py-2 rounded-full mb-5 backdrop-blur-md">
            <ShieldCheck size={18} className="text-accent" />
            <span className="text-white font-bold tracking-[0.2em] text-xs md:text-sm uppercase">
              Legal &amp; Compliance
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-black mb-4 text-white drop-shadow-xl leading-tight tracking-tight">
            Privacy <span className="text-accent italic font-light">Policy</span>
          </h1>
          <p className="text-base md:text-lg text-gray-200 font-light max-w-2xl mx-auto">
            How Vigilant Accounting Solutions collects, uses, safeguards, and discloses information on{" "}
            <span className="font-semibold text-white">vasbpo.net</span>.
          </p>
        </div>
      </section>

      {/* Privacy Policy Content */}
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
                1. Introduction
              </h2>
              <p>
                Welcome to <strong>Vigilant Accounting Solutions</strong> (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;), operating the website{" "}
                <Link href="/" className="text-accent font-semibold hover:underline">
                  {SITE_URL}
                </Link>{" "}
                (the &ldquo;Site&rdquo;). We respect your privacy and are committed to protecting the personal information you share with us when you browse our website, read our blog articles, or submit a service inquiry.
              </p>
              <p>
                This Privacy Policy explains what data we collect, how we use it, how third-party advertising partners (including Google AdSense) use cookies on this Site, and the choices and rights available to you. By accessing or using our Site, you acknowledge the practices described in this Privacy Policy.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-extrabold text-primary">
                2. Information We Collect
              </h2>
              <p>We collect information in two ways:</p>
              <div className="space-y-4 pl-1">
                <div>
                  <h3 className="text-lg font-bold text-primary mb-2">
                    A. Information You Voluntarily Provide
                  </h3>
                  <p className="mb-2">
                    When you fill out our contact form on the{" "}
                    <Link href="/contact" className="text-accent font-semibold hover:underline">
                      Contact Us
                    </Link>{" "}
                    page or communicate with us via email or telephone, you may provide:
                  </p>
                  <ul className="list-disc pl-6 space-y-1.5 text-gray-700">
                    <li>First and last name</li>
                    <li>Email address</li>
                    <li>Phone number (optional)</li>
                    <li>Company or business name (optional)</li>
                    <li>Selected accounting, payroll, tax, or advisory service inquiry</li>
                    <li>Any message details or questions you submit</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-primary mb-2">
                    B. Information Collected Automatically (Log Files &amp; Device Data)
                  </h3>
                  <p>
                    Like most standard websites, when you visit{" "}
                    <strong>vasbpo.net</strong>, our hosting and technical infrastructure may automatically collect standard log and usage information, including your Internet Protocol (IP) address, browser type and version, operating system, referring/exit URLs, pages viewed, date/time stamps, and approximate geographic region (country/city level). This information is used for security, technical troubleshooting, traffic analysis, and improving content quality.
                  </p>
                </div>
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-extrabold text-primary">
                3. How We Use Your Information
              </h2>
              <p>We use the information we collect to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Respond to your inquiries, consultation requests, and service questions.</li>
                <li>Operate, maintain, and improve the functionality, speed, and security of our website and blog.</li>
                <li>Understand which accounting, tax, and financial topics are most helpful to our readers.</li>
                <li>Detect, prevent, and address spam, fraud, security threats, or technical errors.</li>
                <li>Comply with applicable legal, regulatory, and professional obligations.</li>
              </ul>
              <p>
                We do <strong>not</strong> sell your personal contact details (such as your name, email address, phone number, or inquiry messages) to third-party data brokers.
              </p>
            </section>

            {/* Google AdSense & Advertising Cookies Mandatory Section */}
            <section className="space-y-4 bg-orange-50/60 border border-accent/20 rounded-2xl p-6 md:p-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-accent/15 text-accent flex items-center justify-center shrink-0">
                  <Cookie size={22} />
                </div>
                <h2 className="text-2xl md:text-3xl font-extrabold text-primary">
                  4. Google AdSense, Cookies &amp; Third-Party Advertising
                </h2>
              </div>
              <p>
                To support the free educational articles and resources published on our{" "}
                <Link href="/blogs" className="text-accent font-semibold hover:underline">
                  Blogs
                </Link>{" "}
                section, we plan to use and integrate <strong>Google AdSense</strong> and may work with other Google-certified third-party advertising vendors and ad networks.
              </p>
              <ul className="list-disc pl-6 space-y-2.5">
                <li>
                  <strong>Third-Party Vendors &amp; Cookies:</strong> Third-party vendors, including <strong>Google</strong>, use cookies to serve ads based on a user&apos;s prior visits to{" "}
                  <strong>vasbpo.net</strong> and/or other websites on the Internet.
                </li>
                <li>
                  <strong>Google Advertising Cookies:</strong> Google&apos;s use of advertising cookies (including the DoubleClick / Google advertising cookie) enables Google and its partners to serve ads to our visitors based on their visit to our Site and/or other sites across the Internet.
                </li>
                <li>
                  <strong>How Google Uses Information:</strong> You can review how Google collects and processes data when you use partner sites and apps at{" "}
                  <a
                    href="https://policies.google.com/technologies/partner-sites"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent font-semibold hover:underline break-all"
                  >
                    https://policies.google.com/technologies/partner-sites
                  </a>
                  .
                </li>
                <li>
                  <strong>Opting Out of Personalized Advertising:</strong> Users may opt out of personalized advertising at any time by visiting{" "}
                  <a
                    href="https://adssettings.google.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent font-semibold hover:underline"
                  >
                    Google Ads Settings
                  </a>{" "}
                  (or{" "}
                  <a
                    href="https://myadcenter.google.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent font-semibold hover:underline"
                  >
                    Google My Ad Center
                  </a>
                  ).
                </li>
                <li>
                  <strong>Third-Party Ad Network Opt-Out:</strong> Alternatively, you may opt out of a third-party vendor&apos;s use of cookies for personalized advertising by visiting{" "}
                  <a
                    href="https://www.aboutads.info/choices/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent font-semibold hover:underline"
                  >
                    www.aboutads.info/choices
                  </a>{" "}
                  or the Network Advertising Initiative opt-out page at{" "}
                  <a
                    href="https://optout.networkadvertising.org/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent font-semibold hover:underline"
                  >
                    optout.networkadvertising.org
                  </a>
                  .
                </li>
              </ul>
              <p>
                Other third-party ad servers or ad networks may also use technologies such as cookies, JavaScript, or web beacons in their respective advertisements and links that appear on the Site. When this occurs, they automatically receive your IP address to measure the effectiveness of their advertising campaigns and/or personalize advertising content. Vigilant Accounting Solutions has no access to or control over the cookies used by third-party advertisers. Please consult the respective privacy policies of those third-party ad servers for more detailed information on their practices and instructions on how to opt out.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-extrabold text-primary">
                5. Managing &amp; Disabling Cookies in Your Browser
              </h2>
              <p>
                In addition to the ad-personalization opt-outs above, you can choose to disable or delete cookies directly through your individual browser settings (such as Google Chrome, Mozilla Firefox, Safari, or Microsoft Edge). Please note that disabling certain cookies may affect how some advertisements or interactive features display across websites.
              </p>
              <p>
                Where required by applicable regional laws (such as in the European Economic Area, the United Kingdom, or Switzerland), we will present appropriate consent notices before non-essential advertising cookies are used.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-extrabold text-primary">
                6. Data Storage, Third-Party Service Providers &amp; Security
              </h2>
              <p>
                Contact inquiries submitted through our Site are stored using trusted third-party cloud database and hosting providers (including Supabase). We implement reasonable administrative, technical, and organizational measures to help protect your personal information against unauthorized access, alteration, or disclosure.
              </p>
              <p>
                However, no method of transmission over the Internet or electronic storage is 100% secure. Please do not submit sensitive confidential records—such as Social Security Numbers, bank account credentials, tax return PDFs, or credit card numbers—through our public website contact form.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-extrabold text-primary">
                7. Data Retention
              </h2>
              <p>
                We retain personal inquiry data only for as long as necessary to respond to your request, evaluate or provide our accounting services, maintain business records, and satisfy legal or regulatory obligations. You may request deletion of your inquiry data at any time by contacting us.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-extrabold text-primary">
                8. Your Privacy Rights (GDPR &amp; US State Privacy Laws)
              </h2>
              <p>
                Depending on your location (including the European Economic Area, the United Kingdom, or US states such as California), you may have the following rights regarding your personal information:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Right to Access:</strong> Request confirmation of whether we hold your personal data and obtain a copy of it.
                </li>
                <li>
                  <strong>Right to Correction:</strong> Request correction of inaccurate or incomplete personal information.
                </li>
                <li>
                  <strong>Right to Deletion:</strong> Request deletion of your personal data, subject to legal retention exceptions.
                </li>
                <li>
                  <strong>Right to Restrict or Object / Withdraw Consent:</strong> Object to certain processing activities or withdraw consent for personalized advertising cookies at any time.
                </li>
                <li>
                  <strong>Right to Non-Discrimination:</strong> We will not discriminate against you for exercising any of your privacy rights.
                </li>
              </ul>
              <p>
                To exercise any of these rights, please email us at{" "}
                <a
                  href="mailto:infovasbpo@gmail.com"
                  className="text-accent font-semibold hover:underline"
                >
                  infovasbpo@gmail.com
                </a>
                . We will respond to verified requests within applicable statutory timeframes.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-extrabold text-primary">
                9. External Links
              </h2>
              <p>
                Our website and blog posts may include links to external websites (such as LinkedIn, government tax portals, or software references). We are not responsible for the privacy policies, cookie practices, or content of third-party websites. We encourage you to review the privacy policy of every external website you visit.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-extrabold text-primary">
                10. Children&apos;s Privacy
              </h2>
              <p>
                Our website and services are intended for business professionals and general adult audiences. We do not knowingly collect personally identifiable information from children under the age of 13 (or under 16 in applicable jurisdictions). If you believe a child has provided personal information through our Site, please contact us immediately and we will promptly delete such information from our records.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl md:text-3xl font-extrabold text-primary">
                11. Updates to This Privacy Policy
              </h2>
              <p>
                We may update this Privacy Policy periodically as our blog, advertising integrations, or applicable privacy laws evolve. Any updates will be posted on this page with a revised &ldquo;Last Updated&rdquo; date. We encourage you to review this page occasionally to stay informed.
              </p>
            </section>

            <section className="space-y-4 bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl font-extrabold text-primary">
                12. Contact Us
              </h2>
              <p>
                If you have any questions, concerns, or privacy requests regarding this Privacy Policy or our data practices, please contact us:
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

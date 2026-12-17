import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SafeMarkdownBody } from "@/components/blogs/BlogMarkdown";
import BlogEndImage from "@/components/blogs/BlogEndImage";
import {
  fetchPublishedBlogBySlug,
  fetchPublishedBlogs,
} from "@/lib/blogs";
import { SITE_URL, absoluteUrl } from "@/lib/site";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  ChevronRight,
  Clock,
  User,
} from "lucide-react";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const blog = await fetchPublishedBlogBySlug(slug);

  if (!blog) {
    return {
      title: "Article Not Found",
    };
  }

  const seoTitle = blog.metaTitle || blog.title;
  const seoDescription = blog.metaDescription || blog.excerpt;
  const isHttpImage =
    blog.coverImageUrl.startsWith("https://") ||
    blog.coverImageUrl.startsWith("http://");

  return {
    title: seoTitle,
    description: seoDescription,
    keywords: [blog.category, ...blog.tags, "Vigilant Accounting Solutions"],
    alternates: {
      canonical: `/blogs/${blog.slug}`,
    },
    openGraph: {
      title: seoTitle,
      description: seoDescription,
      url: absoluteUrl(`/blogs/${blog.slug}`),
      type: "article",
      publishedTime: blog.publishedAt || blog.updatedAt,
      modifiedTime: blog.updatedAt,
      authors: [blog.authorName],
      ...(isHttpImage
        ? {
            images: [
              {
                url: blog.coverImageUrl,
                alt: blog.title,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description: seoDescription,
      ...(isHttpImage ? { images: [blog.coverImageUrl] } : {}),
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blog = await fetchPublishedBlogBySlug(slug);

  if (!blog) {
    notFound();
  }

  const { blogs: allPublished } = await fetchPublishedBlogs();
  const relatedBlogs = allPublished
    .filter((item) => item.id !== blog.id)
    .slice(0, 3);

  const isHttpImage =
    blog.coverImageUrl.startsWith("https://") ||
    blog.coverImageUrl.startsWith("http://");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: blog.metaTitle || blog.title,
    description: blog.metaDescription || blog.excerpt,
    datePublished: blog.publishedAt || blog.updatedAt,
    dateModified: blog.updatedAt,
    author: {
      "@type": "Person",
      name: blog.authorName,
      jobTitle: blog.authorRole,
    },
    publisher: {
      "@type": "Organization",
      name: "Vigilant Accounting Solutions",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/icon.png"),
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": absoluteUrl(`/blogs/${blog.slug}`),
    },
    ...(isHttpImage ? { image: [blog.coverImageUrl] } : {}),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Blogs", item: absoluteUrl("/blogs") },
      { "@type": "ListItem", position: 3, name: blog.title, item: absoluteUrl(`/blogs/${blog.slug}`) },
    ],
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Header />

      {/* Top Breadcrumb Bar */}
      <div className="bg-white border-b border-gray-200 px-4 py-4">
        <div className="container mx-auto max-w-4xl flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold text-gray-500">
          <Link href="/" className="hover:text-accent transition-colors">
            Home
          </Link>
          <ChevronRight size={14} className="text-gray-400" />
          <Link href="/blogs" className="hover:text-accent transition-colors">
            Blogs
          </Link>
          <ChevronRight size={14} className="text-gray-400" />
          <span className="text-accent truncate">{blog.category}</span>
        </div>
      </div>

      {/* Article Body */}
      <main className="py-10 md:py-16 px-4 flex-1">
        <article className="container mx-auto max-w-4xl bg-white rounded-[2rem] shadow-xl border border-gray-100 p-6 sm:p-10 md:p-14 space-y-8">
          <header className="space-y-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="bg-accent/10 text-accent text-xs font-extrabold uppercase tracking-wider px-3.5 py-1.5 rounded-full">
                {blog.category}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-black text-primary leading-[1.15] tracking-tight">
              {blog.title}
            </h1>

            {blog.excerpt && (
              <p className="text-lg sm:text-xl text-gray-600 font-medium leading-relaxed border-l-4 border-accent pl-5">
                {blog.excerpt}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-4 pb-6 border-y border-gray-100 text-xs sm:text-sm text-gray-500 font-semibold">
              <span className="flex items-center gap-2 text-primary font-bold">
                <User size={16} className="text-accent" />
                {blog.authorName}
                {blog.authorRole ? ` · ${blog.authorRole}` : ""}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar size={15} className="text-gray-400" />
                {new Date(blog.publishedAt || blog.updatedAt).toLocaleDateString(
                  undefined,
                  {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  }
                )}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={15} className="text-gray-400" />
                {blog.readingTimeMinutes} min read
              </span>
            </div>
          </header>

          {/* Written Content First */}
          <SafeMarkdownBody content={blog.content} />

          {/* Blog Image Rendered at the End of the Article */}
          {blog.coverImageUrl && (
            <BlogEndImage src={blog.coverImageUrl} alt={blog.title} />
          )}

          {/* Tags */}
          {blog.tags.length > 0 && (
            <div className="pt-6 border-t border-gray-100 flex flex-wrap gap-2">
              {blog.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-gray-100 text-gray-700 text-xs font-bold px-3 py-1.5 rounded-lg"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Financial & Tax Disclaimer (AdSense YMYL Trust Box) */}
          <aside className="bg-orange-50/70 border border-accent/20 rounded-2xl p-5 sm:p-6 flex items-start gap-3.5 text-xs sm:text-sm text-gray-600 leading-relaxed">
            <AlertTriangle
              size={20}
              className="text-accent shrink-0 mt-0.5"
            />
            <div>
              <strong className="text-primary">
                Educational Disclaimer:
              </strong>{" "}
              This article is provided for general informational and educational
              purposes only and does not constitute personalized CPA, tax,
              legal, or financial advice. Review our{" "}
              <Link
                href="/terms-of-service"
                className="text-accent font-semibold hover:underline"
              >
                Terms of Service
              </Link>{" "}
              or{" "}
              <Link
                href="/contact"
                className="text-accent font-semibold hover:underline"
              >
                contact our team
              </Link>{" "}
              for guidance tailored to your business.
            </div>
          </aside>

          {/* Back to Blogs Link */}
          <div className="pt-2">
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 text-sm font-extrabold text-primary hover:text-accent transition-colors"
            >
              <ArrowLeft size={16} /> Back to All Blogs
            </Link>
          </div>
        </article>

        {/* Related Articles */}
        {relatedBlogs.length > 0 && (
          <section className="container mx-auto max-w-4xl mt-14 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-black text-primary">
              More Financial Insights
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedBlogs.map((item) => (
                <Link
                  key={item.id}
                  href={`/blogs/${item.slug}`}
                  className="group bg-white border border-gray-200 hover:border-accent/40 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-accent block mb-2">
                      {item.category}
                    </span>
                    <h3 className="text-lg font-extrabold text-primary group-hover:text-accent transition-colors leading-snug mb-2 line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 line-clamp-2 mb-4">
                      {item.excerpt}
                    </p>
                  </div>
                  <span className="text-xs font-extrabold text-primary group-hover:text-accent inline-flex items-center gap-1">
                    Read Article <ArrowRight size={14} />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Bottom Consultation CTA */}
      <section className="bg-primary py-20 px-4 border-b-[6px] border-accent">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
            Want Expert Help Implementing This?
          </h2>
          <p className="text-lg text-gray-300 mb-8 font-medium">
            Schedule a consultation with Vigilant Accounting Solutions to tailor
            these strategies to your company.
          </p>
          <Link
            href="/contact"
            className="bg-accent hover:bg-accent-hover text-white px-9 py-4 rounded-lg font-bold text-lg transition-all shadow-xl shadow-accent/30 inline-flex items-center gap-2"
          >
            Schedule a Consultation <ArrowRight size={20} />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}

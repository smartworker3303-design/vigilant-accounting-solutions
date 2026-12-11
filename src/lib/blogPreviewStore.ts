import type { BlogPost } from "@/types/blog";

const STORAGE_KEY = "vas_preview_blogs_v1";

export const INITIAL_PREVIEW_BLOGS: BlogPost[] = [
  {
    id: "preview-blog-1",
    title:
      "S-Corp vs. LLC: How Business Owners Save Thousands on Self-Employment Taxes",
    slug: "s-corp-vs-llc-tax-savings-guide",
    excerpt:
      "Understand when electing S-Corp tax status makes financial sense, how reasonable compensation works, and how to avoid costly IRS compliance mistakes.",
    content: `## Why Entity Structure Impacts Your Tax Bill\n\nChoosing between a standard single-member LLC and an S-Corporation tax election is one of the highest-impact tax planning decisions a growing business owner can make.\n\n### How Standard LLC Taxation Works\n\nBy default, net profits from a single-member LLC pass through to your personal tax return and are subject to both income tax and self-employment tax.\n\n### Key Advantages of S-Corp Election\n\n- Split earnings between a reasonable W-2 salary and owner distributions\n- Reduce self-employment tax exposure on qualifying distributions\n- Maintain structured payroll and clean corporate bookkeeping\n\n> Always review entity elections with a qualified CPA before filing Form 2553 so payroll compliance and state taxes are properly modeled.`,
    category: "Tax Strategy & Compliance",
    tags: ["tax planning", "s-corp", "llc", "small business"],
    coverImageUrl:
      "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=1200&auto=format&fit=crop",
    authorName: "Vigilant Editorial Team",
    authorRole: "Senior Accounting & Tax Advisor",
    metaTitle: "S-Corp vs. LLC Tax Savings Guide (2026) | Vigilant Accounting",
    metaDescription:
      "Learn when electing S-Corp status lowers self-employment taxes for LLC owners, including reasonable salary rules and payroll tips.",
    readingTimeMinutes: 3,
    status: "published",
    isFeatured: true,
    publishedAt: "2026-12-10T10:00:00.000Z",
    updatedAt: "2026-12-10T10:00:00.000Z",
  },
  {
    id: "preview-blog-2",
    title: "Monthly Bookkeeping Close Checklist for Fast-Growing Companies",
    slug: "monthly-bookkeeping-close-checklist",
    excerpt:
      "A practical 7-step month-end reconciliation framework to keep your general ledger audit-ready and uncover cash flow leaks early.",
    content: `## Build Predictable Month-End Financial Clarity\n\nWaiting until tax season to clean up your books hides cash flow issues and delays strategic decisions. A disciplined monthly close keeps every statement reliable.\n\n### Core Steps to Complete Every Month\n\n- Reconcile all business bank and credit card accounts\n- Review accounts receivable aging and follow up on overdue invoices\n- Verify vendor bills against purchase orders to prevent duplicate payments\n- Compare actual expenses against your monthly budget`,
    category: "Bookkeeping & Reporting",
    tags: ["bookkeeping", "month-end close", "cash flow"],
    coverImageUrl:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1200&auto=format&fit=crop",
    authorName: "Vigilant Editorial Team",
    authorRole: "Controller & Bookkeeping Lead",
    metaTitle: "Monthly Bookkeeping Close Checklist | Vigilant Accounting",
    metaDescription:
      "Follow our practical monthly bookkeeping close checklist to reconcile accounts, verify vendor invoices, and keep financial statements accurate.",
    readingTimeMinutes: 2,
    status: "draft",
    isFeatured: false,
    publishedAt: null,
    updatedAt: "2026-12-11T08:30:00.000Z",
  },
];

export function slugifyBlogTitle(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function getBlogWordCount(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

export function getBlogReadingTimeMinutes(text: string): number {
  return Math.max(1, Math.ceil(getBlogWordCount(text) / 200));
}

export function loadPreviewBlogs(): BlogPost[] {
  if (typeof window === "undefined") {
    return INITIAL_PREVIEW_BLOGS;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(INITIAL_PREVIEW_BLOGS)
      );
      return INITIAL_PREVIEW_BLOGS;
    }

    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed as BlogPost[];
    }
  } catch {
    // Fall back to default preview blogs if storage is unavailable
  }

  return INITIAL_PREVIEW_BLOGS;
}

export function savePreviewBlogs(blogs: BlogPost[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(blogs));
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

export function upsertPreviewBlog(blog: BlogPost): BlogPost[] {
  const current = loadPreviewBlogs();
  const exists = current.some((item) => item.id === blog.id);
  const updated = exists
    ? current.map((item) => (item.id === blog.id ? blog : item))
    : [blog, ...current];
  savePreviewBlogs(updated);
  return updated;
}

export function deletePreviewBlog(id: string): BlogPost[] {
  const updated = loadPreviewBlogs().filter((item) => item.id !== id);
  savePreviewBlogs(updated);
  return updated;
}

export function findPreviewBlogBySlug(slug: string): BlogPost | undefined {
  const normalized = decodeURIComponent(slug).trim().toLowerCase();
  return loadPreviewBlogs().find(
    (item) => item.slug.toLowerCase() === normalized
  );
}

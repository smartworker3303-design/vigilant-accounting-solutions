export type BlogStatus = "draft" | "published" | "unpublished";

export const BLOG_STATUS_META: Record<
  BlogStatus,
  { label: string; badgeClassName: string; description: string }
> = {
  published: {
    label: "Published",
    badgeClassName: "bg-green-50 text-green-700 border border-green-200",
    description: "Live and visible to readers on /blogs",
  },
  unpublished: {
    label: "Unpublished",
    badgeClassName: "bg-gray-100 text-gray-700 border border-gray-300",
    description: "Taken offline and hidden from /blogs",
  },
  draft: {
    label: "Draft",
    badgeClassName: "bg-amber-50 text-amber-700 border border-amber-200",
    description: "Work in progress, hidden from /blogs",
  },
};

export const BLOG_CATEGORIES = [
  "Tax Strategy & Compliance",
  "Bookkeeping & Reporting",
  "CFO & Growth Advisory",
  "Payroll & Fraud Controls",
  "Business Finance",
] as const;

export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: BlogCategory;
  tags: string[];
  coverImageUrl: string;
  authorName: string;
  authorRole: string;
  metaTitle: string;
  metaDescription: string;
  readingTimeMinutes: number;
  status: BlogStatus;
  isFeatured: boolean;
  publishedAt: string | null;
  updatedAt: string;
}

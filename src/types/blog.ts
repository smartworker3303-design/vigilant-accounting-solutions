export type BlogStatus = "draft" | "published";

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

import { supabase } from "@/lib/supabase";
import {
  BLOG_CATEGORIES,
  type BlogCategory,
  type BlogPost,
  type BlogStatus,
} from "@/types/blog";

interface BlogRow {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  category: string | null;
  tags: string[] | null;
  cover_image_url: string | null;
  author_name: string | null;
  author_role: string | null;
  meta_title: string | null;
  meta_description: string | null;
  reading_time_minutes: number | null;
  status: string;
  is_featured: boolean | null;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface SaveBlogInput {
  id?: string;
  title: string;
  slug?: string;
  excerpt: string;
  content: string;
  category: BlogCategory;
  tags: string[];
  coverImageUrl: string;
  authorName: string;
  authorRole: string;
  metaTitle: string;
  metaDescription: string;
  status: BlogStatus;
  isFeatured: boolean;
  publishedAt?: string | null;
}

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

function normalizeCategory(value: string | null): BlogCategory {
  if (value && (BLOG_CATEGORIES as readonly string[]).includes(value)) {
    return value as BlogCategory;
  }
  return BLOG_CATEGORIES[0];
}

function normalizeStatus(value: string): BlogStatus {
  if (value === "published" || value === "unpublished" || value === "draft") {
    return value;
  }
  return "draft";
}

function mapRowToBlogPost(row: BlogRow): BlogPost {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    excerpt: row.excerpt || "",
    content: row.content,
    category: normalizeCategory(row.category),
    tags: Array.isArray(row.tags) ? row.tags : [],
    coverImageUrl: row.cover_image_url || "",
    authorName: row.author_name || "Vigilant Editorial Team",
    authorRole: row.author_role || "Senior Accounting & Tax Advisor",
    metaTitle: row.meta_title || row.title,
    metaDescription: row.meta_description || row.excerpt || "",
    readingTimeMinutes:
      row.reading_time_minutes || getBlogReadingTimeMinutes(row.content),
    status: normalizeStatus(row.status),
    isFeatured: Boolean(row.is_featured),
    publishedAt: row.published_at,
    updatedAt: row.updated_at || row.created_at,
  };
}

function isMissingBlogsTableError(error: { code?: string; message?: string } | null): boolean {
  if (!error) return false;
  const msg = (error.message || "").toLowerCase();
  return (
    error.code === "42P01" ||
    error.code === "PGRST205" ||
    msg.includes("could not find the table") ||
    (msg.includes("relation") && msg.includes("blogs") && msg.includes("does not exist"))
  );
}

async function ensureUniqueSupabaseSlug(
  rawBase: string,
  excludeId?: string
): Promise<string> {
  const base = slugifyBlogTitle(rawBase) || `blog-${Date.now()}`;
  const { data, error } = await supabase
    .from("blogs")
    .select("id, slug")
    .ilike("slug", `${base}%`);

  if (error || !data) {
    return base;
  }

  const takenSlugs = new Set(
    data
      .filter((row) => row.id !== excludeId)
      .map((row) => String(row.slug).toLowerCase())
  );

  if (!takenSlugs.has(base)) {
    return base;
  }

  let counter = 2;
  while (takenSlugs.has(`${base}-${counter}`)) {
    counter += 1;
  }
  return `${base}-${counter}`;
}

/* ==================== PUBLIC READ QUERIES ==================== */

export async function fetchPublishedBlogs(): Promise<{
  blogs: BlogPost[];
  tableMissing: boolean;
  error: string | null;
}> {
  try {
    const { data, error } = await supabase
      .from("blogs")
      .select("*")
      .eq("status", "published")
      .order("is_featured", { ascending: false })
      .order("published_at", { ascending: false, nullsFirst: false })
      .order("updated_at", { ascending: false });

    if (error) {
      if (isMissingBlogsTableError(error)) {
        return { blogs: [], tableMissing: true, error: null };
      }
      return { blogs: [], tableMissing: false, error: error.message };
    }

    return {
      blogs: (data as BlogRow[]).map(mapRowToBlogPost),
      tableMissing: false,
      error: null,
    };
  } catch (err) {
    return {
      blogs: [],
      tableMissing: false,
      error: err instanceof Error ? err.message : "Failed to load blogs.",
    };
  }
}

export async function fetchPublishedBlogBySlug(
  slug: string
): Promise<BlogPost | null> {
  try {
    const normalizedSlug = decodeURIComponent(slug).trim().toLowerCase();
    const { data, error } = await supabase
      .from("blogs")
      .select("*")
      .eq("slug", normalizedSlug)
      .eq("status", "published")
      .maybeSingle();

    if (error || !data) {
      return null;
    }

    return mapRowToBlogPost(data as BlogRow);
  } catch {
    return null;
  }
}

export async function fetchPublishedBlogSitemapEntries(): Promise<
  { slug: string; lastModified: Date }[]
> {
  try {
    const { data, error } = await supabase
      .from("blogs")
      .select("slug, updated_at, published_at")
      .eq("status", "published");

    if (error || !data) {
      return [];
    }

    return data.map((row) => ({
      slug: String(row.slug),
      lastModified: new Date(row.updated_at || row.published_at || Date.now()),
    }));
  } catch {
    return [];
  }
}

/* ==================== ADMIN QUERIES & MUTATIONS ==================== */

export async function fetchAllBlogsAdmin(): Promise<{
  blogs: BlogPost[];
  tableMissing: boolean;
  error: string | null;
}> {
  try {
    const { data, error } = await supabase
      .from("blogs")
      .select("*")
      .order("updated_at", { ascending: false });

    if (error) {
      if (isMissingBlogsTableError(error)) {
        return { blogs: [], tableMissing: true, error: null };
      }
      return { blogs: [], tableMissing: false, error: error.message };
    }

    return {
      blogs: (data as BlogRow[]).map(mapRowToBlogPost),
      tableMissing: false,
      error: null,
    };
  } catch (err) {
    return {
      blogs: [],
      tableMissing: false,
      error: err instanceof Error ? err.message : "Failed to fetch blogs.",
    };
  }
}

export async function fetchBlogBySlugAdmin(slug: string): Promise<{
  blog: BlogPost | null;
  tableMissing: boolean;
  error: string | null;
}> {
  try {
    const normalizedSlug = decodeURIComponent(slug).trim().toLowerCase();
    const { data, error } = await supabase
      .from("blogs")
      .select("*")
      .eq("slug", normalizedSlug)
      .maybeSingle();

    if (error) {
      if (isMissingBlogsTableError(error)) {
        return { blog: null, tableMissing: true, error: null };
      }
      return { blog: null, tableMissing: false, error: error.message };
    }

    return {
      blog: data ? mapRowToBlogPost(data as BlogRow) : null,
      tableMissing: false,
      error: null,
    };
  } catch (err) {
    return {
      blog: null,
      tableMissing: false,
      error: err instanceof Error ? err.message : "Failed to load blog post.",
    };
  }
}

export async function saveBlogPostAdmin(
  input: SaveBlogInput
): Promise<{ blog: BlogPost | null; error: string | null }> {
  try {
    const trimmedTitle = input.title.trim();
    const trimmedContent = input.content.trim();
    const trimmedExcerpt =
      input.excerpt.trim() ||
      trimmedContent.replace(/[#>*`[\]]/g, "").slice(0, 160).trim();

    const uniqueSlug = input.id && input.slug
      ? input.slug
      : await ensureUniqueSupabaseSlug(input.slug || trimmedTitle, input.id);

    const nowIso = new Date().toISOString();
    const publishedAt =
      input.status === "published"
        ? input.publishedAt || nowIso
        : input.publishedAt || null;

    const payload = {
      title: trimmedTitle,
      slug: uniqueSlug,
      excerpt: trimmedExcerpt,
      content: input.content,
      category: input.category,
      tags: input.tags,
      cover_image_url: input.coverImageUrl.trim(),
      author_name: input.authorName.trim() || "Vigilant Editorial Team",
      author_role: input.authorRole.trim() || "Senior Accounting & Tax Advisor",
      meta_title: input.metaTitle.trim() || trimmedTitle,
      meta_description: input.metaDescription.trim() || trimmedExcerpt,
      reading_time_minutes: getBlogReadingTimeMinutes(input.content),
      status: input.status,
      is_featured: input.isFeatured,
      published_at: publishedAt,
    };

    const query = input.id
      ? supabase
          .from("blogs")
          .update(payload)
          .eq("id", input.id)
          .select("*")
          .single()
      : supabase.from("blogs").insert([payload]).select("*").single();

    const { data, error } = await query;

    if (error) {
      if (isMissingBlogsTableError(error)) {
        return {
          blog: null,
          error:
            "The `blogs` table does not exist yet in Supabase. Run `supabase/blogs_schema.sql` in your Supabase SQL Editor first.",
        };
      }
      if (error.code === "42501") {
        return {
          blog: null,
          error:
            "Permission denied by Supabase Row Level Security. Please sign in with a Supabase Auth admin account (created under Authentication -> Users in Supabase).",
        };
      }
      return { blog: null, error: error.message };
    }

    return {
      blog: mapRowToBlogPost(data as BlogRow),
      error: null,
    };
  } catch (err) {
    return {
      blog: null,
      error: err instanceof Error ? err.message : "Failed to save blog post.",
    };
  }
}

export async function deleteBlogPostAdmin(
  id: string
): Promise<{ success: boolean; error: string | null }> {
  try {
    const { error } = await supabase.from("blogs").delete().eq("id", id);
    if (error) {
      if (error.code === "42501") {
        return {
          success: false,
          error:
            "Permission denied by Supabase Row Level Security. Sign in with your Supabase Auth admin account to delete posts.",
        };
      }
      return { success: false, error: error.message };
    }
    return { success: true, error: null };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Failed to delete blog post.",
    };
  }
}

export async function uploadBlogImageToSupabase(
  file: File
): Promise<{ url: string | null; error: string | null }> {
  try {
    const cleanName = file.name
      .toLowerCase()
      .replace(/[^a-z0-9.-]/g, "-")
      .replace(/-+/g, "-");
    const filePath = `posts/${Date.now()}-${cleanName}`;

    const { error: uploadError } = await supabase.storage
      .from("blog-images")
      .upload(filePath, file, {
        cacheControl: "3600",
        upsert: false,
      });

    if (uploadError) {
      return { url: null, error: uploadError.message };
    }

    const { data } = supabase.storage
      .from("blog-images")
      .getPublicUrl(filePath);

    return { url: data.publicUrl, error: null };
  } catch (err) {
    return {
      url: null,
      error: err instanceof Error ? err.message : "Image upload failed.",
    };
  }
}

"use client";

import React, { useRef, useState } from "react";
import {
  ArrowLeft,
  Bold,
  BookOpen,
  CheckCircle2,
  Clock,
  Edit3,
  Eye,
  FileText,
  Globe,
  Heading2,
  Heading3,
  Image as ImageIcon,
  Info,
  Italic,
  Link2,
  List,
  Plus,
  Quote,
  Search,
  Sparkles,
  Star,
  Tag,
  Trash2,
  X,
} from "lucide-react";
import {
  BLOG_CATEGORIES,
  type BlogCategory,
  type BlogPost,
  type BlogStatus,
} from "@/types/blog";
import BlogArticlePreview from "./BlogArticlePreview";

interface AdminBlogsManagerProps {
  blogs: BlogPost[];
  onCreateBlog: (blog: BlogPost) => void;
  onUpdateBlog: (blog: BlogPost) => void;
  onDeleteBlog: (id: string) => void;
  onToggleStatus: (id: string) => void;
}

interface BlogFormState {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: BlogCategory;
  tagsInput: string;
  coverImageUrl: string;
  authorName: string;
  authorRole: string;
  metaTitle: string;
  metaDescription: string;
  status: BlogStatus;
  isFeatured: boolean;
}

const SAMPLE_COVER_IMAGES = [
  {
    label: "Accounting Desk",
    url: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=1200&auto=format&fit=crop",
  },
  {
    label: "Financial Strategy",
    url: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1200&auto=format&fit=crop",
  },
  {
    label: "Analytics & Growth",
    url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
  },
];

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function getWordCount(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

function getReadingTimeMinutes(text: string): number {
  const words = getWordCount(text);
  return Math.max(1, Math.ceil(words / 200));
}

function createEmptyForm(): BlogFormState {
  return {
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    category: BLOG_CATEGORIES[0],
    tagsInput: "",
    coverImageUrl: "",
    authorName: "Vigilant Editorial Team",
    authorRole: "Senior Accounting & Tax Advisor",
    metaTitle: "",
    metaDescription: "",
    status: "draft",
    isFeatured: false,
  };
}

function blogToFormState(blog: BlogPost): BlogFormState {
  return {
    title: blog.title,
    slug: blog.slug,
    excerpt: blog.excerpt,
    content: blog.content,
    category: blog.category,
    tagsInput: blog.tags.join(", "),
    coverImageUrl: blog.coverImageUrl,
    authorName: blog.authorName,
    authorRole: blog.authorRole,
    metaTitle: blog.metaTitle,
    metaDescription: blog.metaDescription,
    status: blog.status,
    isFeatured: blog.isFeatured,
  };
}

function BlogThumbnail({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const failed = Boolean(src) && failedSrc === src;

  if (!src || failed) {
    return (
      <div className="w-full h-full bg-gray-100 flex items-center justify-center text-gray-400">
        <ImageIcon size={24} />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailedSrc(src)}
      className="w-full h-full object-cover"
    />
  );
}

export default function AdminBlogsManager({
  blogs,
  onCreateBlog,
  onUpdateBlog,
  onDeleteBlog,
  onToggleStatus,
}: AdminBlogsManagerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | BlogStatus>("all");
  const [categoryFilter, setCategoryFilter] = useState<"all" | BlogCategory>("all");

  const [editorMode, setEditorMode] = useState<"list" | "create" | "edit">("list");
  const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);
  const [form, setForm] = useState<BlogFormState>(createEmptyForm);
  const [slugLockedToTitle, setSlugLockedToTitle] = useState(true);
  const [editorTab, setEditorTab] = useState<"write" | "preview">("write");
  const [coverPreviewError, setCoverPreviewError] = useState(false);
  const [formError, setFormError] = useState("");

  const [previewModalBlog, setPreviewModalBlog] = useState<BlogPost | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<BlogPost | null>(null);
  const [toastMessage, setToastMessage] = useState("");

  const contentTextareaRef = useRef<HTMLTextAreaElement | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  const openCreateEditor = () => {
    setEditingBlog(null);
    setForm(createEmptyForm());
    setSlugLockedToTitle(true);
    setEditorTab("write");
    setCoverPreviewError(false);
    setFormError("");
    setEditorMode("create");
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const openEditEditor = (blog: BlogPost) => {
    setEditingBlog(blog);
    setForm(blogToFormState(blog));
    setSlugLockedToTitle(false);
    setEditorTab("write");
    setCoverPreviewError(false);
    setFormError("");
    setEditorMode("edit");
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const closeEditor = () => {
    setEditorMode("list");
    setEditingBlog(null);
    setFormError("");
  };

  const handleTitleChange = (value: string) => {
    setForm((prev) => ({
      ...prev,
      title: value,
      slug: slugLockedToTitle ? slugify(value) : prev.slug,
    }));
  };

  const handleSlugChange = (value: string) => {
    setSlugLockedToTitle(false);
    setForm((prev) => ({
      ...prev,
      slug: slugify(value),
    }));
  };

  const handleInsertSyntax = (
    prefix: string,
    suffix = "",
    placeholder = "text"
  ) => {
    const textarea = contentTextareaRef.current;
    if (!textarea) {
      setForm((prev) => ({
        ...prev,
        content: `${prev.content}${prev.content ? "\n" : ""}${prefix}${placeholder}${suffix}`,
      }));
      return;
    }

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selected = form.content.slice(start, end) || placeholder;
    const updated =
      form.content.slice(0, start) +
      prefix +
      selected +
      suffix +
      form.content.slice(end);

    setForm((prev) => ({ ...prev, content: updated }));

    requestAnimationFrame(() => {
      textarea.focus();
      const cursorStart = start + prefix.length;
      const cursorEnd = cursorStart + selected.length;
      textarea.setSelectionRange(cursorStart, cursorEnd);
    });
  };

  const parsedTags = form.tagsInput
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);

  const wordCount = getWordCount(form.content);
  const readingTimeMinutes = getReadingTimeMinutes(form.content);

  const handleSaveBlog = (overrideStatus?: BlogStatus) => {
    const targetStatus = overrideStatus ?? form.status;
    const trimmedTitle = form.title.trim();
    const cleanSlug = slugify(form.slug || trimmedTitle);
    const trimmedContent = form.content.trim();

    if (!trimmedTitle) {
      setFormError("Please enter a blog title before saving.");
      return;
    }
    if (!cleanSlug) {
      setFormError("Please provide a valid URL slug for this blog post.");
      return;
    }
    if (!trimmedContent) {
      setFormError("Please write some article content before saving.");
      return;
    }

    const duplicateSlug = blogs.some(
      (b) => b.slug === cleanSlug && b.id !== editingBlog?.id
    );
    if (duplicateSlug) {
      setFormError(
        `The slug "/blogs/${cleanSlug}" is already used by another post. Please choose a unique slug.`
      );
      return;
    }

    const nowIso = new Date().toISOString();
    const trimmedExcerpt =
      form.excerpt.trim() ||
      trimmedContent.replace(/[#>*`[\]]/g, "").slice(0, 160).trim();

    const blogPayload: BlogPost = {
      id: editingBlog?.id ?? `blog-${Date.now()}`,
      title: trimmedTitle,
      slug: cleanSlug,
      excerpt: trimmedExcerpt,
      content: form.content,
      category: form.category,
      tags: parsedTags,
      coverImageUrl: form.coverImageUrl.trim(),
      authorName: form.authorName.trim() || "Vigilant Editorial Team",
      authorRole: form.authorRole.trim() || "Accounting & Tax Advisor",
      metaTitle: form.metaTitle.trim() || trimmedTitle,
      metaDescription: form.metaDescription.trim() || trimmedExcerpt,
      readingTimeMinutes,
      status: targetStatus,
      isFeatured: form.isFeatured,
      publishedAt:
        targetStatus === "published"
          ? editingBlog?.publishedAt || nowIso
          : editingBlog?.publishedAt || null,
      updatedAt: nowIso,
    };

    if (editorMode === "edit" && editingBlog) {
      onUpdateBlog(blogPayload);
      showToast(
        targetStatus === "published"
          ? `"${blogPayload.title}" has been updated and published.`
          : `"${blogPayload.title}" has been updated as a draft.`
      );
    } else {
      onCreateBlog(blogPayload);
      showToast(
        targetStatus === "published"
          ? `"${blogPayload.title}" has been added and published.`
          : `"${blogPayload.title}" has been saved to drafts.`
      );
    }

    closeEditor();
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    const deletedTitle = deleteTarget.title;
    onDeleteBlog(deleteTarget.id);
    setDeleteTarget(null);
    showToast(`"${deletedTitle}" has been deleted.`);
  };

  const publishedCount = blogs.filter((b) => b.status === "published").length;
  const draftCount = blogs.filter((b) => b.status === "draft").length;
  const featuredCount = blogs.filter((b) => b.isFeatured).length;

  const filteredBlogs = blogs.filter((blog) => {
    const matchesStatus =
      statusFilter === "all" || blog.status === statusFilter;
    const matchesCategory =
      categoryFilter === "all" || blog.category === categoryFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      blog.title.toLowerCase().includes(q) ||
      blog.slug.toLowerCase().includes(q) ||
      blog.authorName.toLowerCase().includes(q) ||
      blog.tags.some((t) => t.toLowerCase().includes(q));

    return matchesStatus && matchesCategory && matchesSearch;
  });

  /* ==================== CREATE / EDIT VIEW ==================== */
  if (editorMode !== "list") {
    return (
      <div className="space-y-6">
        {/* Editor Top Bar */}
        <div className="bg-white border border-gray-200 rounded-2xl p-4 sm:p-6 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={closeEditor}
              className="p-2.5 rounded-xl border border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-700 transition-colors shrink-0"
              aria-label="Back to blogs list"
            >
              <ArrowLeft size={18} />
            </button>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black text-primary truncate">
                  {editorMode === "edit" ? "Edit Blog Post" : "Write New Blog Post"}
                </h1>
                <span
                  className={`text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                    form.status === "published"
                      ? "bg-green-50 text-green-700 border border-green-200"
                      : "bg-amber-50 text-amber-700 border border-amber-200"
                  }`}
                >
                  {form.status}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-gray-500 font-medium mt-0.5">
                Design and structure your article for vasbpo.net/blogs.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={closeEditor}
              className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl border border-gray-200 text-gray-700 hover:bg-gray-50 font-bold text-sm transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => handleSaveBlog("draft")}
              className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl border border-primary/20 bg-primary/5 hover:bg-primary/10 text-primary font-bold text-sm transition-colors"
            >
              Save Draft
            </button>
            <button
              type="button"
              onClick={() => handleSaveBlog("published")}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-accent hover:bg-accent-hover text-white font-bold text-sm shadow-md shadow-accent/20 transition-all flex items-center justify-center gap-2"
            >
              <CheckCircle2 size={16} />
              {editorMode === "edit" ? "Save & Publish" : "Publish Blog"}
            </button>
          </div>
        </div>

        {/* Validation Error */}
        {formError && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3.5 rounded-xl text-sm font-bold flex items-center justify-between gap-3">
            <span>{formError}</span>
            <button
              type="button"
              onClick={() => setFormError("")}
              className="text-red-500 hover:text-red-700 shrink-0"
              aria-label="Dismiss error"
            >
              <X size={16} />
            </button>
          </div>
        )}

        {/* Two-Column Editor Layout */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
          {/* Left Main Content Column */}
          <div className="xl:col-span-2 space-y-6">
            {/* Title & Slug Card */}
            <div className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-5">
              <div className="space-y-2">
                <label
                  htmlFor="blog-title"
                  className="block text-sm font-bold text-gray-700"
                >
                  Article Title <span className="text-accent">*</span>
                </label>
                <input
                  id="blog-title"
                  type="text"
                  value={form.title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  placeholder="e.g., S-Corp vs LLC Tax Savings Guide for Small Businesses (2026)"
                  className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent font-bold text-base sm:text-lg placeholder-gray-400"
                />
              </div>

              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="blog-slug"
                    className="block text-sm font-bold text-gray-700"
                  >
                    URL Slug <span className="text-accent">*</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setSlugLockedToTitle(true);
                      setForm((prev) => ({
                        ...prev,
                        slug: slugify(prev.title),
                      }));
                    }}
                    className="text-xs font-bold text-accent hover:underline"
                  >
                    Sync from title
                  </button>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center rounded-xl border border-gray-200 bg-gray-50 overflow-hidden focus-within:ring-2 focus-within:ring-accent">
                  <span className="px-3.5 py-2.5 sm:py-3 bg-gray-100 text-gray-500 text-xs sm:text-sm font-mono border-b sm:border-b-0 sm:border-r border-gray-200 shrink-0">
                    vasbpo.net/blogs/
                  </span>
                  <input
                    id="blog-slug"
                    type="text"
                    value={form.slug}
                    onChange={(e) => handleSlugChange(e.target.value)}
                    placeholder="s-corp-vs-llc-tax-savings-guide"
                    className="w-full bg-transparent px-3.5 py-2.5 sm:py-3 text-sm font-mono text-gray-800 focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="blog-excerpt"
                    className="block text-sm font-bold text-gray-700"
                  >
                    Short Excerpt / Summary
                  </label>
                  <span
                    className={`text-xs font-bold ${
                      form.excerpt.length > 220 ? "text-amber-600" : "text-gray-400"
                    }`}
                  >
                    {form.excerpt.length} / 220 chars
                  </span>
                </div>
                <textarea
                  id="blog-excerpt"
                  rows={3}
                  value={form.excerpt}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, excerpt: e.target.value }))
                  }
                  placeholder="Write a compelling 1-2 sentence summary shown on blog listing cards..."
                  className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent text-sm font-medium placeholder-gray-400 resize-y"
                />
              </div>
            </div>

            {/* Content Editor & Live Preview Card */}
            <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
              <div className="border-b border-gray-200 px-4 sm:px-6 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-gray-50/60">
                <div className="inline-flex bg-gray-200/70 p-1 rounded-xl self-start">
                  <button
                    type="button"
                    onClick={() => setEditorTab("write")}
                    className={`px-4 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 ${
                      editorTab === "write"
                        ? "bg-white text-primary shadow-sm"
                        : "text-gray-600 hover:text-primary"
                    }`}
                  >
                    <Edit3 size={14} /> Write
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditorTab("preview")}
                    className={`px-4 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 ${
                      editorTab === "preview"
                        ? "bg-white text-primary shadow-sm"
                        : "text-gray-600 hover:text-primary"
                    }`}
                  >
                    <Eye size={14} /> Live Preview
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-gray-500">
                  <span>{wordCount.toLocaleString()} words</span>
                  <span className="text-gray-300">•</span>
                  <span className="flex items-center gap-1">
                    <Clock size={13} className="text-accent" />
                    {readingTimeMinutes} min read
                  </span>
                </div>
              </div>

              {editorTab === "write" ? (
                <div className="p-4 sm:p-6 space-y-3">
                  {/* Formatting Toolbar */}
                  <div className="flex flex-wrap items-center gap-1.5 p-2 bg-gray-50 border border-gray-200 rounded-xl">
                    <button
                      type="button"
                      onClick={() => handleInsertSyntax("## ", "", "Section Heading")}
                      className="p-2 rounded-lg hover:bg-white hover:shadow-sm text-gray-700 transition-all text-xs font-bold flex items-center gap-1"
                      title="Insert Heading 2"
                    >
                      <Heading2 size={16} />
                      <span className="hidden sm:inline">H2</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleInsertSyntax("### ", "", "Subheading")}
                      className="p-2 rounded-lg hover:bg-white hover:shadow-sm text-gray-700 transition-all text-xs font-bold flex items-center gap-1"
                      title="Insert Heading 3"
                    >
                      <Heading3 size={16} />
                      <span className="hidden sm:inline">H3</span>
                    </button>
                    <div className="w-px h-5 bg-gray-200 mx-1"></div>
                    <button
                      type="button"
                      onClick={() => handleInsertSyntax("**", "**", "bold text")}
                      className="p-2 rounded-lg hover:bg-white hover:shadow-sm text-gray-700 transition-all"
                      title="Bold"
                    >
                      <Bold size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleInsertSyntax("*", "*", "italic text")}
                      className="p-2 rounded-lg hover:bg-white hover:shadow-sm text-gray-700 transition-all"
                      title="Italic"
                    >
                      <Italic size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleInsertSyntax("- ", "", "List item")}
                      className="p-2 rounded-lg hover:bg-white hover:shadow-sm text-gray-700 transition-all"
                      title="Bullet List"
                    >
                      <List size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleInsertSyntax("> ", "", "Key takeaway or quote")}
                      className="p-2 rounded-lg hover:bg-white hover:shadow-sm text-gray-700 transition-all"
                      title="Blockquote"
                    >
                      <Quote size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleInsertSyntax("[", "](https://vasbpo.net/contact)", "link text")
                      }
                      className="p-2 rounded-lg hover:bg-white hover:shadow-sm text-gray-700 transition-all"
                      title="Insert Link"
                    >
                      <Link2 size={16} />
                    </button>
                  </div>

                  <textarea
                    ref={contentTextareaRef}
                    id="blog-content"
                    rows={16}
                    value={form.content}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, content: e.target.value }))
                    }
                    placeholder={`Write your full article using headings and clear sections...\n\n## Why Tax Planning Matters\nExplain practical strategies with clear examples.\n\n- Key takeaway one\n- Key takeaway two`}
                    className="w-full min-h-[320px] sm:min-h-[420px] bg-gray-50 border border-gray-200 text-gray-900 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent text-sm sm:text-base leading-relaxed font-medium placeholder-gray-400 resize-y"
                  />

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1 text-xs font-medium text-gray-500">
                    <span>
                      Supports Markdown formatting (`##`, `###`, `**bold**`, `*italic*`, `- lists`, `&gt; quotes`, `[links](url)`).
                    </span>
                    <span
                      className={`font-bold ${
                        wordCount >= 1200
                          ? "text-green-600"
                          : wordCount >= 500
                          ? "text-amber-600"
                          : "text-gray-500"
                      }`}
                    >
                      {wordCount >= 1200
                        ? "Strong length for SEO & AdSense"
                        : "Tip: 1,200+ words performs best for AdSense"}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="p-4 sm:p-6 bg-gray-50">
                  <BlogArticlePreview
                    title={form.title}
                    slug={form.slug}
                    excerpt={form.excerpt}
                    content={form.content}
                    category={form.category}
                    tags={parsedTags}
                    coverImageUrl={form.coverImageUrl}
                    authorName={form.authorName}
                    authorRole={form.authorRole}
                    readingTimeMinutes={readingTimeMinutes}
                    status={form.status}
                    updatedAt={new Date().toISOString()}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Right Settings Sidebar */}
          <div className="space-y-6">
            {/* Publishing & Author Card */}
            <div className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-5">
              <h2 className="text-base font-extrabold text-primary border-b border-gray-100 pb-3">
                Publishing &amp; Author
              </h2>

              <div className="space-y-2">
                <label
                  htmlFor="blog-status"
                  className="block text-xs font-bold uppercase tracking-wider text-gray-500"
                >
                  Status
                </label>
                <select
                  id="blog-status"
                  value={form.status}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      status: e.target.value as BlogStatus,
                    }))
                  }
                  className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-3.5 py-2.5 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  <option value="draft">Draft (Hidden from public)</option>
                  <option value="published">Published (Visible on /blogs)</option>
                </select>
              </div>

              <label className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-gray-50 border border-gray-200 cursor-pointer">
                <div className="flex items-center gap-2.5">
                  <Star
                    size={18}
                    className={
                      form.isFeatured ? "text-accent fill-accent" : "text-gray-400"
                    }
                  />
                  <div>
                    <p className="text-sm font-bold text-primary">Featured Post</p>
                    <p className="text-xs text-gray-500">
                      Highlight at the top of /blogs
                    </p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={form.isFeatured}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      isFeatured: e.target.checked,
                    }))
                  }
                  className="w-4 h-4 accent-[#f26522] rounded"
                />
              </label>

              <div className="space-y-2">
                <label
                  htmlFor="blog-author"
                  className="block text-xs font-bold uppercase tracking-wider text-gray-500"
                >
                  Author Name
                </label>
                <input
                  id="blog-author"
                  type="text"
                  value={form.authorName}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, authorName: e.target.value }))
                  }
                  placeholder="e.g., Fahad Khan, CPA"
                  className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-3.5 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="blog-author-role"
                  className="block text-xs font-bold uppercase tracking-wider text-gray-500"
                >
                  Author Role / Credentials
                </label>
                <input
                  id="blog-author-role"
                  type="text"
                  value={form.authorRole}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, authorRole: e.target.value }))
                  }
                  placeholder="e.g., Senior Tax Strategist"
                  className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-3.5 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
            </div>

            {/* Category, Tags & Cover Image */}
            <div className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-5">
              <h2 className="text-base font-extrabold text-primary border-b border-gray-100 pb-3">
                Category &amp; Media
              </h2>

              <div className="space-y-2">
                <label
                  htmlFor="blog-category"
                  className="block text-xs font-bold uppercase tracking-wider text-gray-500"
                >
                  Category
                </label>
                <select
                  id="blog-category"
                  value={form.category}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      category: e.target.value as BlogCategory,
                    }))
                  }
                  className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-3.5 py-2.5 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  {BLOG_CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="blog-tags"
                  className="block text-xs font-bold uppercase tracking-wider text-gray-500"
                >
                  Tags (comma separated)
                </label>
                <input
                  id="blog-tags"
                  type="text"
                  value={form.tagsInput}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, tagsInput: e.target.value }))
                  }
                  placeholder="tax planning, quickbooks, llc"
                  className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-3.5 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-accent"
                />
                {parsedTags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {parsedTags.map((tag, idx) => (
                      <span
                        key={`${tag}-${idx}`}
                        className="inline-flex items-center gap-1 bg-gray-100 text-gray-700 text-xs font-bold px-2.5 py-1 rounded-md"
                      >
                        <Tag size={11} className="text-accent" />
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="blog-cover"
                  className="block text-xs font-bold uppercase tracking-wider text-gray-500"
                >
                  Cover Image URL
                </label>
                <input
                  id="blog-cover"
                  type="url"
                  value={form.coverImageUrl}
                  onChange={(e) => {
                    setCoverPreviewError(false);
                    setForm((prev) => ({
                      ...prev,
                      coverImageUrl: e.target.value,
                    }));
                  }}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-3.5 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-accent"
                />
                <div className="flex flex-wrap gap-1.5">
                  {SAMPLE_COVER_IMAGES.map((sample) => (
                    <button
                      key={sample.label}
                      type="button"
                      onClick={() => {
                        setCoverPreviewError(false);
                        setForm((prev) => ({
                          ...prev,
                          coverImageUrl: sample.url,
                        }));
                      }}
                      className="text-[11px] font-bold bg-gray-100 hover:bg-accent/10 hover:text-accent text-gray-600 px-2.5 py-1 rounded-md transition-colors"
                    >
                      Use {sample.label}
                    </button>
                  ))}
                </div>

                {form.coverImageUrl && !coverPreviewError ? (
                  <div className="mt-2 h-36 rounded-xl overflow-hidden border border-gray-200 bg-gray-100">
                    <img
                      src={form.coverImageUrl}
                      alt="Cover preview"
                      onError={() => setCoverPreviewError(true)}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="mt-2 h-28 rounded-xl border border-dashed border-gray-300 bg-gray-50 flex flex-col items-center justify-center text-gray-400 text-xs font-medium px-3 text-center">
                    <ImageIcon size={22} className="mb-1" />
                    {form.coverImageUrl
                      ? "Could not load preview for that URL."
                      : "Paste an image URL or pick a sample above."}
                  </div>
                )}
              </div>
            </div>

            {/* SEO & Google Preview Card */}
            <div className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
                <Globe size={17} className="text-accent" />
                <h2 className="text-base font-extrabold text-primary">
                  SEO &amp; Search Preview
                </h2>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="blog-meta-title"
                    className="block text-xs font-bold uppercase tracking-wider text-gray-500"
                  >
                    Meta Title
                  </label>
                  <span
                    className={`text-xs font-bold ${
                      form.metaTitle.length > 60 ? "text-amber-600" : "text-gray-400"
                    }`}
                  >
                    {form.metaTitle.length}/60
                  </span>
                </div>
                <input
                  id="blog-meta-title"
                  type="text"
                  value={form.metaTitle}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, metaTitle: e.target.value }))
                  }
                  placeholder={form.title || "SEO title shown on Google"}
                  className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-3.5 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="blog-meta-desc"
                    className="block text-xs font-bold uppercase tracking-wider text-gray-500"
                  >
                    Meta Description
                  </label>
                  <span
                    className={`text-xs font-bold ${
                      form.metaDescription.length > 160
                        ? "text-amber-600"
                        : "text-gray-400"
                    }`}
                  >
                    {form.metaDescription.length}/160
                  </span>
                </div>
                <textarea
                  id="blog-meta-desc"
                  rows={3}
                  value={form.metaDescription}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      metaDescription: e.target.value,
                    }))
                  }
                  placeholder={
                    form.excerpt || "Summary snippet shown in search engine results..."
                  }
                  className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-3.5 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-accent resize-y"
                />
              </div>

              {/* Google SERP Preview */}
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-3.5 space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
                  Google Search Preview
                </p>
                <p className="text-xs text-green-700 truncate font-medium">
                  https://vasbpo.net/blogs/{form.slug || "your-article-slug"}
                </p>
                <p className="text-sm font-bold text-blue-700 leading-snug line-clamp-1">
                  {form.metaTitle || form.title || "Your Blog Post Title"}
                </p>
                <p className="text-xs text-gray-600 leading-relaxed line-clamp-2">
                  {form.metaDescription ||
                    form.excerpt ||
                    "Your SEO meta description will appear here to encourage clicks from Google Search."}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Mobile / Tablet Save Bar */}
        <div className="xl:hidden bg-white border border-gray-200 rounded-2xl p-4 shadow-sm flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={() => handleSaveBlog("draft")}
            className="w-full sm:flex-1 px-4 py-3 rounded-xl border border-primary/20 bg-primary/5 text-primary font-bold text-sm"
          >
            Save Draft
          </button>
          <button
            type="button"
            onClick={() => handleSaveBlog("published")}
            className="w-full sm:flex-1 px-5 py-3 rounded-xl bg-accent text-white font-bold text-sm shadow-md shadow-accent/20 flex items-center justify-center gap-2"
          >
            <CheckCircle2 size={16} />
            {editorMode === "edit" ? "Save & Publish" : "Publish Blog"}
          </button>
        </div>
      </div>
    );
  }

  /* ==================== LIST DASHBOARD VIEW ==================== */
  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Page Title & Primary CTA */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-gray-200 pb-6 sm:pb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-primary mb-1.5">
            Blog Management
          </h1>
          <p className="text-gray-500 font-medium text-sm sm:text-base md:text-lg">
            Create, edit, publish, and organize articles for{" "}
            <span className="text-primary font-bold">vasbpo.net/blogs</span>.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreateEditor}
          className="w-full sm:w-auto bg-accent hover:bg-accent-hover text-white px-5 py-3 rounded-xl flex items-center justify-center gap-2 font-bold shadow-lg shadow-accent/20 transition-all hover:-translate-y-0.5 shrink-0"
        >
          <Plus size={18} />
          Write New Blog
        </button>
      </div>

      {/* Frontend Mode Notice */}
      <div className="bg-blue-50/80 border border-blue-200 rounded-2xl p-4 flex items-start gap-3 text-blue-900">
        <Info size={18} className="text-blue-600 shrink-0 mt-0.5" />
        <div className="text-xs sm:text-sm leading-relaxed">
          <span className="font-extrabold">Frontend UI Preview Mode:</span> You can add, edit, preview, publish/unpublish, and delete sample articles right here to test the workflow. Next, we will connect this panel to your Supabase database so posts persist and appear live on{" "}
          <span className="font-bold">/blogs</span>.
        </div>
      </div>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3.5 rounded-xl flex items-center justify-between gap-3 shadow-sm">
          <div className="flex items-center gap-2.5 text-sm font-bold">
            <CheckCircle2 size={18} className="text-green-600 shrink-0" />
            <span>{toastMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setToastMessage("")}
            className="text-green-600 hover:text-green-800 shrink-0"
            aria-label="Close notification"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* Summary Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white border border-gray-200 rounded-2xl p-4 sm:p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
              Total Blogs
            </span>
            <BookOpen size={18} className="text-primary" />
          </div>
          <p className="text-2xl sm:text-3xl font-black text-primary">
            {blogs.length}
          </p>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-4 sm:p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
              Published
            </span>
            <CheckCircle2 size={18} className="text-green-600" />
          </div>
          <p className="text-2xl sm:text-3xl font-black text-green-600">
            {publishedCount}
          </p>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-4 sm:p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
              Drafts
            </span>
            <FileText size={18} className="text-amber-500" />
          </div>
          <p className="text-2xl sm:text-3xl font-black text-amber-600">
            {draftCount}
          </p>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-4 sm:p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
              Featured
            </span>
            <Sparkles size={18} className="text-accent" />
          </div>
          <p className="text-2xl sm:text-3xl font-black text-accent">
            {featuredCount}
          </p>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm flex flex-col lg:flex-row gap-3 items-stretch lg:items-center">
        <div className="relative flex-1 min-w-0">
          <Search
            size={18}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search articles by title, slug, tag, or author..."
            className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-sm font-medium text-gray-800 focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>

        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
          <div className="inline-flex bg-gray-100 p-1 rounded-xl w-full sm:w-auto">
            {(["all", "published", "draft"] as const).map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`flex-1 sm:flex-none px-3.5 py-1.5 rounded-lg text-xs font-bold capitalize transition-all ${
                  statusFilter === status
                    ? "bg-white text-primary shadow-sm"
                    : "text-gray-500 hover:text-primary"
                }`}
              >
                {status === "all" ? "All" : status === "published" ? "Published" : "Drafts"}
              </button>
            ))}
          </div>

          <select
            value={categoryFilter}
            onChange={(e) =>
              setCategoryFilter(e.target.value as "all" | BlogCategory)
            }
            aria-label="Filter blogs by category"
            className="w-full sm:w-56 bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-bold text-gray-700 focus:outline-none focus:ring-2 focus:ring-accent"
          >
            <option value="all">All Categories</option>
            {BLOG_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Blog Articles List */}
      {filteredBlogs.length === 0 ? (
        <div className="text-center py-16 px-4 bg-white border border-dashed border-gray-300 rounded-[2rem] shadow-sm">
          <div className="w-16 h-16 bg-gray-50 text-gray-400 rounded-full flex items-center justify-center mx-auto mb-5 border border-gray-100">
            <BookOpen size={28} />
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-gray-800 mb-2">
            No Blog Articles Found
          </h3>
          <p className="text-gray-500 font-medium text-sm sm:text-base max-w-md mx-auto mb-6">
            {blogs.length === 0
              ? "You haven't created any blog articles yet. Click below to draft your first post."
              : "No articles match your current search or filter settings."}
          </p>
          {blogs.length === 0 ? (
            <button
              type="button"
              onClick={openCreateEditor}
              className="bg-accent hover:bg-accent-hover text-white px-6 py-3 rounded-xl font-bold text-sm inline-flex items-center gap-2 shadow-md shadow-accent/20"
            >
              <Plus size={16} /> Write First Blog
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setStatusFilter("all");
                setCategoryFilter("all");
              }}
              className="bg-gray-100 hover:bg-gray-200 text-primary px-5 py-2.5 rounded-xl font-bold text-sm transition-colors"
            >
              Reset Filters
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredBlogs.map((blog) => {
            const words = getWordCount(blog.content);
            return (
              <div
                key={blog.id}
                className="bg-white border border-gray-200 hover:border-accent/40 rounded-2xl p-4 sm:p-6 shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex flex-col md:flex-row gap-4 sm:gap-5">
                  {/* Cover Thumbnail */}
                  <div className="w-full md:w-44 lg:w-52 h-44 md:h-36 rounded-xl overflow-hidden border border-gray-100 shrink-0 bg-gray-100">
                    <BlogThumbnail src={blog.coverImageUrl} alt={blog.title} />
                  </div>

                  {/* Blog Details */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span
                          className={`text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-md ${
                            blog.status === "published"
                              ? "bg-green-50 text-green-700 border border-green-200"
                              : "bg-amber-50 text-amber-700 border border-amber-200"
                          }`}
                        >
                          {blog.status === "published" ? "Published" : "Draft"}
                        </span>
                        <span className="bg-gray-100 text-gray-700 text-[11px] font-bold px-2.5 py-0.5 rounded-md">
                          {blog.category}
                        </span>
                        {blog.isFeatured && (
                          <span className="bg-accent/10 text-accent text-[11px] font-extrabold px-2.5 py-0.5 rounded-md inline-flex items-center gap-1">
                            <Star size={11} className="fill-accent" /> Featured
                          </span>
                        )}
                      </div>

                      <h3 className="text-lg sm:text-xl font-extrabold text-primary leading-snug mb-1 break-words">
                        {blog.title}
                      </h3>
                      <p className="text-xs font-mono text-gray-400 mb-2 break-all">
                        /blogs/{blog.slug}
                      </p>
                      <p className="text-sm text-gray-600 font-medium line-clamp-2">
                        {blog.excerpt}
                      </p>
                    </div>

                    {/* Metadata & Actions */}
                    <div className="pt-3 border-t border-gray-100 flex flex-col xl:flex-row xl:items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-gray-500">
                        <span>By {blog.authorName}</span>
                        <span>•</span>
                        <span>{words.toLocaleString()} words</span>
                        <span>•</span>
                        <span>{blog.readingTimeMinutes} min read</span>
                        <span>•</span>
                        <span>
                          Updated{" "}
                          {new Date(blog.updatedAt).toLocaleDateString(undefined, {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setPreviewModalBlog(blog)}
                          className="px-3 py-2 rounded-xl border border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-700 text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
                        >
                          <Eye size={14} /> Preview
                        </button>
                        <button
                          type="button"
                          onClick={() => openEditEditor(blog)}
                          className="px-3 py-2 rounded-xl border border-accent/30 bg-accent/10 hover:bg-accent hover:text-white text-accent text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
                        >
                          <Edit3 size={14} /> Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onToggleStatus(blog.id);
                            showToast(
                              blog.status === "published"
                                ? `"${blog.title}" moved to drafts.`
                                : `"${blog.title}" marked as published.`
                            );
                          }}
                          className={`px-3 py-2 rounded-xl border text-xs font-bold transition-colors ${
                            blog.status === "published"
                              ? "border-amber-200 bg-amber-50 hover:bg-amber-100 text-amber-700"
                              : "border-green-200 bg-green-50 hover:bg-green-100 text-green-700"
                          }`}
                        >
                          {blog.status === "published" ? "Unpublish" : "Publish"}
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(blog)}
                          className="px-3 py-2 rounded-xl border border-gray-200 bg-white hover:bg-red-50 hover:border-red-200 text-gray-500 hover:text-red-600 text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
                        >
                          <Trash2 size={14} /> Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Article Preview Modal */}
      {previewModalBlog && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={() => setPreviewModalBlog(null)}
        >
          <div
            className="bg-gray-50 rounded-3xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden border border-gray-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-white px-5 py-4 border-b border-gray-200 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 min-w-0">
                <Eye size={18} className="text-accent shrink-0" />
                <span className="font-extrabold text-primary text-sm sm:text-base truncate">
                  Article Preview
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    const target = previewModalBlog;
                    setPreviewModalBlog(null);
                    openEditEditor(target);
                  }}
                  className="px-3.5 py-2 rounded-xl bg-accent text-white text-xs font-bold hover:bg-accent-hover transition-colors inline-flex items-center gap-1.5"
                >
                  <Edit3 size={14} /> Edit Post
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewModalBlog(null)}
                  className="p-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors"
                  aria-label="Close preview"
                >
                  <X size={18} />
                </button>
              </div>
            </div>
            <div className="p-4 sm:p-6 overflow-y-auto">
              <BlogArticlePreview
                title={previewModalBlog.title}
                slug={previewModalBlog.slug}
                excerpt={previewModalBlog.excerpt}
                content={previewModalBlog.content}
                category={previewModalBlog.category}
                tags={previewModalBlog.tags}
                coverImageUrl={previewModalBlog.coverImageUrl}
                authorName={previewModalBlog.authorName}
                authorRole={previewModalBlog.authorRole}
                readingTimeMinutes={previewModalBlog.readingTimeMinutes}
                status={previewModalBlog.status}
                updatedAt={previewModalBlog.updatedAt}
              />
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setDeleteTarget(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-gray-100 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center">
              <Trash2 size={24} />
            </div>
            <div>
              <h3 className="text-xl font-black text-primary mb-2">
                Delete Blog Post?
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Are you sure you want to delete{" "}
                <strong className="text-primary">&ldquo;{deleteTarget.title}&rdquo;</strong>? This will remove the article from your list.
              </p>
            </div>
            <div className="flex flex-col-reverse sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="w-full sm:flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-gray-700 font-bold text-sm hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                className="w-full sm:flex-1 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm shadow-md shadow-red-600/20"
              >
                Delete Post
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

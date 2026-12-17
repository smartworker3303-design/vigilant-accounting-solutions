"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  Bold,
  CheckCircle2,
  ChevronDown,
  Clock,
  Edit3,
  Eye,
  Globe,
  Heading2,
  Heading3,
  Image as ImageIcon,
  Italic,
  Link2,
  List,
  Lock,
  LogOut,
  Quote,
  Star,
  Tag,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import {
  BLOG_CATEGORIES,
  BLOG_STATUS_META,
  type BlogCategory,
  type BlogPost,
  type BlogStatus,
} from "@/types/blog";
import { supabase } from "@/lib/supabase";
import {
  fetchBlogBySlugAdmin,
  getBlogReadingTimeMinutes,
  getBlogWordCount,
  saveBlogPostAdmin,
  slugifyBlogTitle,
  uploadBlogImageToSupabase,
} from "@/lib/blogs";
import BlogArticlePreview from "./BlogArticlePreview";

interface BlogEditorWorkspaceProps {
  mode: "create" | "edit";
  slug?: string;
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

const STATUS_DROPDOWN_OPTIONS: { value: BlogStatus; label: string }[] = [
  { value: "published", label: "Publish" },
  { value: "unpublished", label: "Unpublish" },
  { value: "draft", label: "Draft" },
];

function prepareDeviceImage(
  file: File
): Promise<{ uploadFile: File; fallbackDataUrl: string }> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith("image/")) {
      reject(
        new Error("Please select a valid image file (PNG, JPG, WebP, or GIF).")
      );
      return;
    }

    const reader = new FileReader();
    reader.onerror = () =>
      reject(new Error("Could not read the selected image file."));
    reader.onload = () => {
      const dataUrl = reader.result;
      if (typeof dataUrl !== "string") {
        reject(new Error("Invalid image data."));
        return;
      }

      if (file.type === "image/svg+xml" || file.size <= 250 * 1024) {
        resolve({ uploadFile: file, fallbackDataUrl: dataUrl });
        return;
      }

      const img = new Image();
      img.onerror = () =>
        resolve({ uploadFile: file, fallbackDataUrl: dataUrl });
      img.onload = () => {
        const maxWidth = 1200;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve({ uploadFile: file, fallbackDataUrl: dataUrl });
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const compressedUrl = canvas.toDataURL("image/jpeg", 0.82);

        canvas.toBlob(
          (blob) => {
            if (!blob) {
              resolve({ uploadFile: file, fallbackDataUrl: compressedUrl });
              return;
            }
            const cleanBaseName = file.name.replace(/\.[^.]+$/, "");
            const compressedFile = new File([blob], `${cleanBaseName}.jpg`, {
              type: "image/jpeg",
            });
            resolve({
              uploadFile: compressedFile,
              fallbackDataUrl: compressedUrl,
            });
          },
          "image/jpeg",
          0.82
        );
      };
      img.src = dataUrl;
    };

    reader.readAsDataURL(file);
  });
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

export default function BlogEditorWorkspace({
  mode,
  slug,
}: BlogEditorWorkspaceProps) {
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [hasSupabaseSession, setHasSupabaseSession] = useState(false);
  const [initialBlog, setInitialBlog] = useState<BlogPost | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [tableMissing, setTableMissing] = useState(false);
  const [notFoundError, setNotFoundError] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadWorkspace() {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      const sessionEmail = (session?.user?.email || "").toLowerCase();
      const isAuth = Boolean(session) && sessionEmail !== "fahad@gmail.com";

      if (!active) return;

      if (!isAuth) {
        setIsAuthenticated(false);
        setHasSupabaseSession(false);
        setLoading(false);
        return;
      }

      setIsAuthenticated(true);
      setHasSupabaseSession(true);

      if (mode === "edit" && slug) {
        const result = await fetchBlogBySlugAdmin(slug);
        if (!active) return;

        if (result.tableMissing) {
          setTableMissing(true);
          setLoading(false);
          return;
        }

        if (result.error) {
          setLoadError(result.error);
          setLoading(false);
          return;
        }

        if (!result.blog) {
          setNotFoundError(true);
          setLoading(false);
          return;
        }

        setInitialBlog(result.blog);
      }

      setLoading(false);
    }

    loadWorkspace();

    return () => {
      active = false;
    };
  }, [mode, slug]);

  if (loading) {
    return (
      <div className="min-h-screen border-t-[8px] border-accent bg-gray-50 flex items-center justify-center p-4">
        <div className="w-12 h-12 border-4 border-gray-200 border-t-accent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen border-t-[8px] border-accent bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl border border-gray-100 p-8 sm:p-10 text-center space-y-5">
          <div className="w-16 h-16 bg-primary rounded-2xl mx-auto flex items-center justify-center text-accent shadow-lg">
            <Lock size={28} />
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-primary">
            Admin Access Required
          </h1>
          <p className="text-gray-600 text-sm sm:text-base font-medium">
            Please sign in through the Secure Admin Portal before creating or editing blog posts.
          </p>
          <Link
            href="/admin-panel"
            className="w-full inline-flex items-center justify-center bg-accent hover:bg-accent-hover text-white font-bold px-6 py-3.5 rounded-xl shadow-md shadow-accent/20 transition-all"
          >
            Go to Admin Login
          </Link>
        </div>
      </div>
    );
  }

  if (tableMissing || loadError) {
    return (
      <div className="min-h-screen border-t-[8px] border-accent bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-lg w-full bg-white rounded-3xl shadow-xl border border-gray-100 p-8 sm:p-10 text-center space-y-5">
          <div className="w-16 h-16 bg-amber-50 text-amber-600 rounded-2xl mx-auto flex items-center justify-center">
            <AlertTriangle size={28} />
          </div>
          <h1 className="text-2xl font-black text-primary">
            {tableMissing ? "Supabase Blogs Table Not Found" : "Unable to Load Blog"}
          </h1>
          <p className="text-gray-600 text-sm sm:text-base font-medium leading-relaxed">
            {tableMissing
              ? "Please run supabase/blogs_schema.sql in your Supabase SQL Editor first to create the blogs table and storage bucket."
              : loadError}
          </p>
          <Link
            href="/admin-panel?tab=blogs"
            className="w-full inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-6 py-3.5 rounded-xl transition-all"
          >
            <ArrowLeft size={18} />
            Back to Blogs List
          </Link>
        </div>
      </div>
    );
  }

  if (mode === "edit" && notFoundError) {
    return (
      <div className="min-h-screen border-t-[8px] border-accent bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl border border-gray-100 p-8 sm:p-10 text-center space-y-5">
          <h1 className="text-2xl sm:text-3xl font-black text-primary">
            Blog Not Found
          </h1>
          <p className="text-gray-600 text-sm sm:text-base font-medium">
            We couldn&apos;t find a blog matching{" "}
            <span className="font-mono text-primary">/blogs/{slug}</span>.
          </p>
          <Link
            href="/admin-panel?tab=blogs"
            className="w-full inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-6 py-3.5 rounded-xl transition-all"
          >
            <ArrowLeft size={18} />
            Back to Blogs List
          </Link>
        </div>
      </div>
    );
  }

  return (
    <BlogEditorForm
      key={initialBlog ? initialBlog.id : "new"}
      mode={mode}
      slug={slug}
      initialBlog={initialBlog}
      hasSupabaseSession={hasSupabaseSession}
    />
  );
}

function BlogEditorForm({
  mode,
  slug,
  initialBlog,
  hasSupabaseSession,
}: BlogEditorWorkspaceProps & {
  initialBlog: BlogPost | null;
  hasSupabaseSession: boolean;
}) {
  const router = useRouter();

  const [existingBlog, setExistingBlog] = useState<BlogPost | null>(initialBlog);
  const [form, setForm] = useState<BlogFormState>(() =>
    initialBlog ? blogToFormState(initialBlog) : createEmptyForm()
  );
  const [editorTab, setEditorTab] = useState<"write" | "preview">("write");
  const [failedCoverUrl, setFailedCoverUrl] = useState<string | null>(null);
  const [selectedImageName, setSelectedImageName] = useState("");
  const [isProcessingImage, setIsProcessingImage] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [saveMessage, setSaveMessage] = useState("");

  const contentTextareaRef = useRef<HTMLTextAreaElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.sessionStorage.removeItem("adminAuth");
    router.push("/admin-panel");
  };

  const handleTitleChange = (value: string) => {
    setForm((prev) => ({
      ...prev,
      title: value,
      slug: mode === "create" ? slugifyBlogTitle(value) : prev.slug,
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

  const wordCount = getBlogWordCount(form.content);
  const readingTimeMinutes = getBlogReadingTimeMinutes(form.content);
  const coverPreviewError =
    Boolean(form.coverImageUrl) && failedCoverUrl === form.coverImageUrl;

  const handleDeviceImageSelect = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFormError("");
    setIsProcessingImage(true);
    try {
      const prepared = await prepareDeviceImage(file);
      let imageUrl = prepared.fallbackDataUrl;

      if (hasSupabaseSession) {
        const uploaded = await uploadBlogImageToSupabase(prepared.uploadFile);
        if (uploaded.url) {
          imageUrl = uploaded.url;
        }
      }

      setFailedCoverUrl(null);
      setSelectedImageName(file.name);
      setForm((prev) => ({
        ...prev,
        coverImageUrl: imageUrl,
      }));
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Failed to load selected image.";
      setFormError(msg);
    } finally {
      setIsProcessingImage(false);
      e.target.value = "";
    }
  };

  const handleSaveBlog = async () => {
    setFormError("");
    setSaveMessage("");

    const targetStatus = form.status;
    const trimmedTitle = form.title.trim();
    const trimmedContent = form.content.trim();

    if (!trimmedTitle) {
      setFormError("Please enter an article title before updating.");
      return;
    }
    if (!trimmedContent) {
      setFormError("Please add article content before updating.");
      return;
    }

    setIsSaving(true);
    const result = await saveBlogPostAdmin({
      id: existingBlog?.id,
      title: trimmedTitle,
      slug:
        mode === "edit" && existingBlog
          ? existingBlog.slug
          : slugifyBlogTitle(trimmedTitle),
      excerpt: form.excerpt,
      content: form.content,
      category: form.category,
      tags: parsedTags,
      coverImageUrl: form.coverImageUrl,
      authorName: form.authorName,
      authorRole: form.authorRole,
      metaTitle: form.metaTitle,
      metaDescription: form.metaDescription,
      status: targetStatus,
      isFeatured: form.isFeatured,
      publishedAt: existingBlog?.publishedAt ?? null,
    });
    setIsSaving(false);

    if (result.error || !result.blog) {
      setFormError(result.error || "Failed to update blog post in Supabase.");
      return;
    }

    const saved = result.blog;
    setExistingBlog(saved);
    setForm(blogToFormState(saved));

    if (mode === "create") {
      router.push(`/blogs/edit/${saved.slug}`);
      return;
    }

    setSaveMessage(
      `Saved to Supabase — Status set to ${BLOG_STATUS_META[targetStatus].label}.`
    );

    if (slug && saved.slug !== slug) {
      router.replace(`/blogs/edit/${saved.slug}`);
    }
  };

  return (
    <div className="min-h-screen border-t-[8px] border-accent flex flex-col bg-gray-50 antialiased">
      {/* Top Admin Header */}
      <header className="bg-primary px-4 sm:px-6 lg:px-8 py-3.5 sm:py-4 flex items-center justify-between gap-3 shadow-md sticky top-0 z-30">
        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
          <Link
            href="/admin-panel?tab=blogs"
            className="bg-white p-1 rounded-md overflow-hidden h-9 sm:h-10 w-24 sm:w-28 flex items-center justify-center transition-transform hover:scale-105 shrink-0"
          >
            <img
              src="/logo.jpg"
              alt="Logo"
              className="w-[120%] mix-blend-darken"
            />
          </Link>
          <div className="h-6 w-px bg-gray-600 hidden sm:block"></div>
          <span className="text-white font-bold tracking-wider text-xs lg:text-sm uppercase hidden sm:block truncate">
            {mode === "edit" ? "Blog Editor" : "New Blog Post"}
          </span>
        </div>

        <div className="flex items-center gap-3 sm:gap-5 shrink-0">
          <Link
            href="/admin-panel?tab=blogs"
            className="text-gray-200 hover:text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 transition-colors"
          >
            <ArrowLeft size={16} />
            <span>All Blogs</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-1.5 bg-red-500/10 hover:bg-red-500 border border-transparent hover:border-red-600 text-red-400 hover:text-white px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all"
          >
            <LogOut size={16} /> Logout
          </button>
        </div>
      </header>

      {/* Main Editor Container */}
      <main className="flex-1 p-4 sm:p-6 md:p-10">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Action Header Card */}
          <div className="bg-white border border-gray-200 rounded-2xl p-4 sm:p-6 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-3 sm:gap-4 min-w-0">
              <Link
                href="/admin-panel?tab=blogs"
                className="p-2.5 rounded-xl border border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-700 transition-colors shrink-0"
                aria-label="Back to blogs list"
              >
                <ArrowLeft size={18} />
              </Link>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl sm:text-2xl font-black text-primary truncate">
                    {mode === "edit" ? "Edit Blog & Settings" : "Write New Blog"}
                  </h1>
                  <span
                    className={`text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${BLOG_STATUS_META[form.status].badgeClassName}`}
                  >
                    {BLOG_STATUS_META[form.status].label}
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-mono text-gray-400 mt-0.5 break-all">
                  vasbpo.net/blogs/edit/{form.slug || "new-blog"}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 sm:gap-3">
              <div className="relative flex-1 sm:flex-none">
                <select
                  id="blog-status-select"
                  aria-label="Blog Status"
                  value={form.status}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      status: e.target.value as BlogStatus,
                    }))
                  }
                  className="w-full sm:w-44 appearance-none bg-gray-50 border border-gray-300 text-primary font-bold text-xs sm:text-sm rounded-xl pl-4 pr-10 py-2.5 focus:outline-none focus:ring-2 focus:ring-accent cursor-pointer"
                >
                  {STATUS_DROPDOWN_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={16}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
                />
              </div>

              <button
                type="button"
                disabled={isSaving}
                onClick={handleSaveBlog}
                className="flex-1 sm:flex-none px-6 py-2.5 rounded-xl bg-accent hover:bg-accent-hover disabled:opacity-60 text-white font-bold text-xs sm:text-sm shadow-md shadow-accent/20 transition-all flex items-center justify-center gap-1.5"
              >
                <CheckCircle2 size={16} />
                {isSaving ? "Updating..." : "Update"}
              </button>
            </div>
          </div>

          {!hasSupabaseSession && (
            <div className="bg-amber-50 border border-amber-200 text-amber-900 px-4 py-3.5 rounded-xl text-xs sm:text-sm font-medium flex items-start gap-2.5">
              <AlertTriangle size={18} className="text-amber-600 shrink-0 mt-0.5" />
              <span>
                You are signed in using legacy portal access without a Supabase Auth session. Create an admin user under{" "}
                <strong>Supabase Authentication &rarr; Users</strong> and sign in again so Supabase Row Level Security allows saving changes.
              </span>
            </div>
          )}

          {/* Error / Success Banners */}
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

          {saveMessage && (
            <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3.5 rounded-xl text-sm font-bold flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-green-600 shrink-0" />
                <span>{saveMessage}</span>
              </div>
              <Link
                href="/admin-panel?tab=blogs"
                className="text-green-700 hover:underline font-extrabold text-xs sm:text-sm shrink-0"
              >
                Return to Blogs List &rarr;
              </Link>
            </div>
          )}

          {/* Main 2-Column Workspace */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
            {/* Left Main Content Column */}
            <div className="xl:col-span-2 space-y-6">
              {/* Article Title, Meta Title & Excerpt */}
              <div className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="blog-title"
                        className="block text-sm font-bold text-gray-700"
                      >
                        Article Title <span className="text-accent">*</span>
                      </label>
                      <span className="text-xs font-medium text-gray-400">
                        Shown on blog page
                      </span>
                    </div>
                    <input
                      id="blog-title"
                      type="text"
                      value={form.title}
                      onChange={(e) => handleTitleChange(e.target.value)}
                      placeholder="e.g., S-Corp vs LLC Tax Savings Guide (2026)"
                      className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent font-bold text-sm sm:text-base placeholder-gray-400"
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="blog-meta-title"
                        className="block text-sm font-bold text-gray-700"
                      >
                        Meta Title
                      </label>
                      <span
                        className={`text-xs font-bold ${
                          form.metaTitle.length > 60
                            ? "text-amber-600"
                            : "text-gray-400"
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
                        setForm((prev) => ({
                          ...prev,
                          metaTitle: e.target.value,
                        }))
                      }
                      placeholder={
                        form.title ||
                        "Optional Google headline (defaults to Article Title)"
                      }
                      className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent font-bold text-sm sm:text-base placeholder-gray-400"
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
                        form.excerpt.length > 220
                          ? "text-amber-600"
                          : "text-gray-400"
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
                    placeholder="Write a concise 1-2 sentence summary shown on the public Blogs page..."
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
                    <div className="flex flex-wrap items-center gap-1.5 p-2 bg-gray-50 border border-gray-200 rounded-xl">
                      <button
                        type="button"
                        onClick={() =>
                          handleInsertSyntax("## ", "", "Section Heading")
                        }
                        className="p-2 rounded-lg hover:bg-white hover:shadow-sm text-gray-700 transition-all text-xs font-bold flex items-center gap-1"
                        title="Insert Heading 2"
                      >
                        <Heading2 size={16} />
                        <span className="hidden sm:inline">H2</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleInsertSyntax("### ", "", "Subheading")
                        }
                        className="p-2 rounded-lg hover:bg-white hover:shadow-sm text-gray-700 transition-all text-xs font-bold flex items-center gap-1"
                        title="Insert Heading 3"
                      >
                        <Heading3 size={16} />
                        <span className="hidden sm:inline">H3</span>
                      </button>
                      <div className="w-px h-5 bg-gray-200 mx-1"></div>
                      <button
                        type="button"
                        onClick={() =>
                          handleInsertSyntax("**", "**", "bold text")
                        }
                        className="p-2 rounded-lg hover:bg-white hover:shadow-sm text-gray-700 transition-all"
                        title="Bold"
                      >
                        <Bold size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleInsertSyntax("*", "*", "italic text")
                        }
                        className="p-2 rounded-lg hover:bg-white hover:shadow-sm text-gray-700 transition-all"
                        title="Italic"
                      >
                        <Italic size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleInsertSyntax("- ", "", "List item")
                        }
                        className="p-2 rounded-lg hover:bg-white hover:shadow-sm text-gray-700 transition-all"
                        title="Bullet List"
                      >
                        <List size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleInsertSyntax(
                            "> ",
                            "",
                            "Key takeaway or quote"
                          )
                        }
                        className="p-2 rounded-lg hover:bg-white hover:shadow-sm text-gray-700 transition-all"
                        title="Blockquote"
                      >
                        <Quote size={16} />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleInsertSyntax(
                            "[",
                            "](https://www.vasbpo.net/contact)",
                            "link text"
                          )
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
                        setForm((prev) => ({
                          ...prev,
                          content: e.target.value,
                        }))
                      }
                      placeholder={`Write your full article using headings and clear sections...\n\n## Why Tax Planning Matters\nExplain practical strategies with clear examples.\n\n- Key takeaway one\n- Key takeaway two`}
                      className="w-full min-h-[320px] sm:min-h-[420px] bg-gray-50 border border-gray-200 text-gray-900 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent text-sm sm:text-base leading-relaxed font-medium placeholder-gray-400 resize-y"
                    />

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1 text-xs font-medium text-gray-500">
                      <span>
                        Supports Markdown formatting (`##`, `###`, `**bold**`,
                        `*italic*`, `- lists`, `&gt; quotes`, `[links](url)`).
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

            {/* Right Settings Sidebar: 1) Category & Blog Image, 2) SEO & Search Preview, 3) Author & Highlight */}
            <div className="space-y-6">
              {/* 1. Category, Tags & Blog Image (End of Article) */}
              <div className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-5">
                <h2 className="text-base font-extrabold text-primary border-b border-gray-100 pb-3">
                  Category &amp; Blog Image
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
                      setForm((prev) => ({
                        ...prev,
                        tagsInput: e.target.value,
                      }))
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

                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="blog-device-image"
                      className="block text-xs font-bold uppercase tracking-wider text-gray-500"
                    >
                      Blog Image
                    </label>
                    <span className="text-[11px] font-semibold text-accent">
                      Shown at end of blog
                    </span>
                  </div>

                  <input
                    ref={fileInputRef}
                    id="blog-device-image"
                    type="file"
                    accept="image/*"
                    onChange={handleDeviceImageSelect}
                    className="hidden"
                  />

                  <button
                    type="button"
                    disabled={isProcessingImage}
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full flex items-center justify-center gap-2 bg-accent/10 hover:bg-accent/15 border border-accent/30 text-accent font-bold text-sm py-3 px-4 rounded-xl transition-colors disabled:opacity-60"
                  >
                    <Upload size={16} />
                    {isProcessingImage
                      ? "Processing Image..."
                      : form.coverImageUrl
                      ? "Change Image from Device"
                      : "Select Image from Device"}
                  </button>

                  {selectedImageName && (
                    <p className="text-xs text-gray-500 font-medium truncate">
                      Selected:{" "}
                      <span className="text-primary font-semibold">
                        {selectedImageName}
                      </span>
                    </p>
                  )}

                  <div className="space-y-1">
                    <label
                      htmlFor="blog-cover"
                      className="block text-[11px] font-bold uppercase tracking-wider text-gray-400"
                    >
                      Or Image URL (Optional)
                    </label>
                    <input
                      id="blog-cover"
                      type="url"
                      value={
                        form.coverImageUrl.startsWith("data:")
                          ? ""
                          : form.coverImageUrl
                      }
                      onChange={(e) => {
                        setFailedCoverUrl(null);
                        setSelectedImageName("");
                        setForm((prev) => ({
                          ...prev,
                          coverImageUrl: e.target.value,
                        }));
                      }}
                      placeholder="https://images.unsplash.com/..."
                      className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-3.5 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>

                  {form.coverImageUrl && !coverPreviewError ? (
                    <div className="space-y-2">
                      <div className="mt-1 h-36 rounded-xl overflow-hidden border border-gray-200 bg-gray-100">
                        <img
                          src={form.coverImageUrl}
                          alt="Blog image preview"
                          onError={() => setFailedCoverUrl(form.coverImageUrl)}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setFailedCoverUrl(null);
                          setSelectedImageName("");
                          setForm((prev) => ({ ...prev, coverImageUrl: "" }));
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-red-600 hover:text-red-700"
                      >
                        <Trash2 size={13} />
                        Remove Image
                      </button>
                    </div>
                  ) : (
                    <div className="mt-1 h-28 rounded-xl border border-dashed border-gray-300 bg-gray-50 flex flex-col items-center justify-center text-gray-400 text-xs font-medium px-3 text-center">
                      <ImageIcon size={22} className="mb-1" />
                      {form.coverImageUrl
                        ? "Could not load preview for that image."
                        : "Image appears at the end of the article after your text."}
                    </div>
                  )}
                </div>
              </div>

              {/* 2. SEO & Google Search Preview */}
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
                      form.excerpt ||
                      "Summary snippet shown in search engine results..."
                    }
                    className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-3.5 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-accent resize-y"
                  />
                </div>

                <div className="bg-gray-50 border border-gray-200 rounded-xl p-3.5 space-y-1">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
                    Google Search Preview
                  </p>
                  <p className="text-xs text-green-700 truncate font-medium">
                    https://www.vasbpo.net/blogs/{form.slug || "your-article-slug"}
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

              {/* 3. Author & Highlight Settings */}
              <div className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-5">
                <h2 className="text-base font-extrabold text-primary border-b border-gray-100 pb-3">
                  Author &amp; Highlight
                </h2>

                <label className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-gray-50 border border-gray-200 cursor-pointer">
                  <div className="flex items-center gap-2.5">
                    <Star
                      size={18}
                      className={
                        form.isFeatured
                          ? "text-accent fill-accent"
                          : "text-gray-400"
                      }
                    />
                    <div>
                      <p className="text-sm font-bold text-primary">
                        Featured Post
                      </p>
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
                      setForm((prev) => ({
                        ...prev,
                        authorName: e.target.value,
                      }))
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
                      setForm((prev) => ({
                        ...prev,
                        authorRole: e.target.value,
                      }))
                    }
                    placeholder="e.g., Senior Tax Strategist"
                    className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-3.5 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

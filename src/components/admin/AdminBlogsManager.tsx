"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Edit3,
  EyeOff,
  FileText,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  X,
} from "lucide-react";
import {
  BLOG_CATEGORIES,
  BLOG_STATUS_META,
  type BlogCategory,
  type BlogPost,
  type BlogStatus,
} from "@/types/blog";

interface AdminBlogsManagerProps {
  blogs: BlogPost[];
  loading: boolean;
  tableMissing: boolean;
  needsAuthSession: boolean;
  errorMessage: string | null;
  onRefresh: () => void;
  onDeleteBlog: (id: string) => Promise<{ success: boolean; error: string | null }>;
}

export default function AdminBlogsManager({
  blogs,
  loading,
  tableMissing,
  needsAuthSession,
  errorMessage,
  onRefresh,
  onDeleteBlog,
}: AdminBlogsManagerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | BlogStatus>("all");
  const [categoryFilter, setCategoryFilter] = useState<"all" | BlogCategory>(
    "all"
  );
  const [deleteTarget, setDeleteTarget] = useState<BlogPost | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [actionError, setActionError] = useState("");

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setActionError("");
    setIsDeleting(true);
    const deletedTitle = deleteTarget.title;
    const result = await onDeleteBlog(deleteTarget.id);
    setIsDeleting(false);

    if (!result.success) {
      setActionError(result.error || "Failed to delete blog post.");
      setDeleteTarget(null);
      return;
    }

    setDeleteTarget(null);
    setToastMessage(`"${deletedTitle}" has been deleted.`);
  };

  const publishedCount = blogs.filter((b) => b.status === "published").length;
  const draftCount = blogs.filter((b) => b.status === "draft").length;
  const unpublishedCount = blogs.filter(
    (b) => b.status === "unpublished"
  ).length;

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
      blog.authorName.toLowerCase().includes(q);

    return matchesStatus && matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Page Title & Primary CTA */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-gray-200 pb-6 sm:pb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-primary mb-1.5">
            Blog Management
          </h1>
          <p className="text-gray-500 font-medium text-sm sm:text-base md:text-lg">
            Select any blog below to edit its content and publish settings.
          </p>
        </div>
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onRefresh}
            disabled={loading}
            className="flex-1 sm:flex-none bg-white hover:bg-gray-50 text-primary border border-gray-200 px-4 py-3 rounded-xl flex items-center justify-center gap-2 font-bold text-sm shadow-sm transition-colors disabled:opacity-60"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
          <Link
            href="/blogs/new"
            className="flex-1 sm:flex-none bg-accent hover:bg-accent-hover text-white px-5 py-3 rounded-xl flex items-center justify-center gap-2 font-bold text-sm shadow-lg shadow-accent/20 transition-all hover:-translate-y-0.5"
          >
            <Plus size={18} />
            Write New Blog
          </Link>
        </div>
      </div>

      {/* Supabase Setup Notice (only shown if SQL table or Supabase Auth user isn't ready yet) */}
      {(tableMissing || needsAuthSession) && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 sm:p-5 flex items-start gap-3 text-amber-900">
          <AlertTriangle size={18} className="text-amber-600 shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm leading-relaxed space-y-1">
            <p className="font-extrabold">Supabase Blogs Setup Needed:</p>
            {tableMissing && (
              <p>
                1. Run <span className="font-mono font-bold">supabase/blogs_schema.sql</span> in your Supabase Dashboard SQL Editor to create the <span className="font-mono font-bold">blogs</span> table and <span className="font-mono font-bold">blog-images</span> bucket.
              </p>
            )}
            {needsAuthSession && (
              <p>
                {tableMissing ? "2." : "1."} Add your admin user inside Supabase <span className="font-bold">Authentication &rarr; Users</span> (matching your portal login) and re-sign in so Supabase Row Level Security permits creating, editing, and deleting drafts.
              </p>
            )}
          </div>
        </div>
      )}

      {(errorMessage || actionError) && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3.5 rounded-xl flex items-center justify-between gap-3 text-sm font-bold">
          <span>{actionError || errorMessage}</span>
          <button
            type="button"
            onClick={() => setActionError("")}
            className="text-red-500 hover:text-red-700 shrink-0"
            aria-label="Close error"
          >
            <X size={16} />
          </button>
        </div>
      )}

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
              Unpublished
            </span>
            <EyeOff size={18} className="text-gray-500" />
          </div>
          <p className="text-2xl sm:text-3xl font-black text-gray-700">
            {unpublishedCount}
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
            placeholder="Search blogs by title or slug..."
            className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-sm font-medium text-gray-800 focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>

        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
          <div className="inline-flex bg-gray-100 p-1 rounded-xl w-full sm:w-auto overflow-x-auto">
            {(["all", "published", "draft", "unpublished"] as const).map(
              (status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`flex-1 sm:flex-none px-3 py-1.5 rounded-lg text-xs font-bold capitalize whitespace-nowrap transition-all ${
                    statusFilter === status
                      ? "bg-white text-primary shadow-sm"
                      : "text-gray-500 hover:text-primary"
                  }`}
                >
                  {status === "all" ? "All" : BLOG_STATUS_META[status].label}
                </button>
              )
            )}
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

      {/* Compact Single-Line Blog List */}
      {loading ? (
        <div className="text-center py-20 flex flex-col items-center justify-center bg-white border border-gray-200 rounded-2xl shadow-sm">
          <div className="w-12 h-12 border-4 border-gray-200 border-t-accent rounded-full animate-spin mb-4"></div>
          <p className="text-gray-500 font-bold text-sm sm:text-base">
            Loading blogs from Supabase...
          </p>
        </div>
      ) : filteredBlogs.length === 0 ? (
        <div className="text-center py-16 px-4 bg-white border border-dashed border-gray-300 rounded-[2rem] shadow-sm">
          <div className="w-16 h-16 bg-gray-50 text-gray-400 rounded-full flex items-center justify-center mx-auto mb-5 border border-gray-100">
            <BookOpen size={28} />
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-gray-800 mb-2">
            No Blog Articles Found
          </h3>
          <p className="text-gray-500 font-medium text-sm sm:text-base max-w-md mx-auto mb-6">
            {blogs.length === 0
              ? "You haven't created any blog articles yet. Click below to write your first blog."
              : "No articles match your current search or filter settings."}
          </p>
          {blogs.length === 0 ? (
            <Link
              href="/blogs/new"
              className="bg-accent hover:bg-accent-hover text-white px-6 py-3 rounded-xl font-bold text-sm inline-flex items-center gap-2 shadow-md shadow-accent/20"
            >
              <Plus size={16} /> Write First Blog
            </Link>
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
        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm divide-y divide-gray-100 overflow-hidden">
          {filteredBlogs.map((blog) => {
            const statusMeta = BLOG_STATUS_META[blog.status];
            return (
              <div
                key={blog.id}
                className="px-4 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between gap-3 sm:gap-4 hover:bg-gray-50/80 transition-colors group"
              >
                <Link
                  href={`/blogs/edit/${blog.slug}`}
                  className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3"
                >
                  <span className="font-bold text-sm sm:text-base text-primary group-hover:text-accent transition-colors truncate">
                    {blog.title}
                  </span>
                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md ${statusMeta.badgeClassName}`}
                    >
                      {statusMeta.label}
                    </span>
                    <span className="hidden md:inline text-xs text-gray-400 font-medium">
                      {blog.category}
                    </span>
                  </div>
                </Link>

                {/* Small Icon Buttons: Edit & Delete Only */}
                <div className="flex items-center gap-1.5 shrink-0">
                  <Link
                    href={`/blogs/edit/${blog.slug}`}
                    aria-label={`Edit ${blog.title}`}
                    title="Edit blog"
                    className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg border border-gray-200 bg-white hover:bg-accent hover:border-accent hover:text-white text-gray-600 flex items-center justify-center transition-colors"
                  >
                    <Edit3 size={15} />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(blog)}
                    aria-label={`Delete ${blog.title}`}
                    title="Delete blog"
                    className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg border border-gray-200 bg-white hover:bg-red-50 hover:border-red-200 text-gray-500 hover:text-red-600 flex items-center justify-center transition-colors"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            );
          })}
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
                <strong className="text-primary">
                  &ldquo;{deleteTarget.title}&rdquo;
                </strong>
                ? This will remove the article from your list.
              </p>
            </div>
            <div className="flex flex-col-reverse sm:flex-row gap-3 pt-2">
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => setDeleteTarget(null)}
                className="w-full sm:flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-gray-700 font-bold text-sm hover:bg-gray-50 disabled:opacity-60"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isDeleting}
                onClick={confirmDelete}
                className="w-full sm:flex-1 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm shadow-md shadow-red-600/20 disabled:opacity-60"
              >
                {isDeleting ? "Deleting..." : "Delete Post"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

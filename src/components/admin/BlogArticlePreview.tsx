"use client";

import React, { useState } from "react";
import { Calendar, Clock, User, Image as ImageIcon } from "lucide-react";
import { SafeMarkdownBody } from "@/components/blogs/BlogMarkdown";
import { BLOG_STATUS_META, type BlogCategory, type BlogStatus } from "@/types/blog";

interface BlogArticlePreviewProps {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: BlogCategory;
  tags: string[];
  coverImageUrl: string;
  authorName: string;
  authorRole: string;
  readingTimeMinutes: number;
  status: BlogStatus;
  updatedAt: string;
}

export default function BlogArticlePreview({
  title,
  slug,
  excerpt,
  content,
  category,
  tags,
  coverImageUrl,
  authorName,
  authorRole,
  readingTimeMinutes,
  status,
  updatedAt,
}: BlogArticlePreviewProps) {
  const [failedImageUrl, setFailedImageUrl] = useState<string | null>(null);
  const imageFailed = Boolean(coverImageUrl) && failedImageUrl === coverImageUrl;

  return (
    <article className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
      <div className="p-5 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="bg-accent/10 text-accent text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full">
            {category}
          </span>
          <span
            className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full ${BLOG_STATUS_META[status].badgeClassName}`}
          >
            {BLOG_STATUS_META[status].label}
          </span>
          <span className="text-xs font-mono text-gray-400 break-all">
            /blogs/{slug || "untitled-post"}
          </span>
        </div>

        <div className="space-y-3">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-primary leading-tight">
            {title || "Untitled Blog Article"}
          </h1>
          {excerpt && (
            <p className="text-gray-600 text-base sm:text-lg font-medium leading-relaxed border-l-4 border-accent pl-4">
              {excerpt}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 py-4 border-y border-gray-100 text-xs sm:text-sm text-gray-500 font-semibold">
          <span className="flex items-center gap-2 text-primary">
            <User size={15} className="text-accent" />
            {authorName || "Vigilant Editorial Team"}
            {authorRole ? ` · ${authorRole}` : ""}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock size={15} className="text-gray-400" />
            {readingTimeMinutes} min read
          </span>
          <span className="flex items-center gap-1.5">
            <Calendar size={15} className="text-gray-400" />
            {new Date(updatedAt).toLocaleDateString(undefined, {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </span>
        </div>

        <SafeMarkdownBody content={content} />

        {/* Blog Image Rendered at the End of the Article */}
        {coverImageUrl && (
          <div className="pt-4">
            {!imageFailed ? (
              <div className="rounded-2xl overflow-hidden border border-gray-200 bg-gray-100">
                <img
                  src={coverImageUrl}
                  alt={title || "Blog article visual"}
                  onError={() => setFailedImageUrl(coverImageUrl)}
                  className="w-full max-h-[460px] object-cover"
                />
              </div>
            ) : (
              <div className="h-40 w-full rounded-2xl bg-gray-100 border border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-400 px-4 text-center">
                <ImageIcon size={28} className="text-accent mb-2" />
                <p className="text-xs sm:text-sm font-medium">
                  Image preview unavailable
                </p>
              </div>
            )}
          </div>
        )}

        {tags.length > 0 && (
          <div className="pt-6 border-t border-gray-100 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="bg-gray-100 text-gray-600 text-xs font-bold px-3 py-1 rounded-lg"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

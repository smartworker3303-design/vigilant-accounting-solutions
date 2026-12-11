"use client";

import React, { useState } from "react";
import { Calendar, Clock, User, Image as ImageIcon } from "lucide-react";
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

function renderInlineFormatting(text: string): React.ReactNode[] {
  const tokenRegex = /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={index} className="font-bold text-gray-900">
          {part.slice(2, -2)}
        </strong>
      );
    }

    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return (
        <em key={index} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }

    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const [, label, rawUrl] = linkMatch;
      const isSafeUrl =
        rawUrl.startsWith("https://") ||
        rawUrl.startsWith("http://") ||
        rawUrl.startsWith("/");
      if (isSafeUrl) {
        return (
          <a
            key={index}
            href={rawUrl}
            target={rawUrl.startsWith("/") ? undefined : "_blank"}
            rel={rawUrl.startsWith("/") ? undefined : "noopener noreferrer"}
            className="text-accent font-semibold underline hover:text-accent-hover"
          >
            {label}
          </a>
        );
      }
      return <span key={index}>{label}</span>;
    }

    return <React.Fragment key={index}>{part}</React.Fragment>;
  });
}

export function SafeMarkdownBody({ content }: { content: string }) {
  if (!content.trim()) {
    return (
      <p className="text-gray-400 italic">
        Start writing your article content to see the live formatted preview here.
      </p>
    );
  }

  const lines = content.split(/\r?\n/);
  const elements: React.ReactNode[] = [];
  let listItems: string[] = [];

  const flushList = (keyPrefix: number) => {
    if (listItems.length === 0) return;
    elements.push(
      <ul
        key={`list-${keyPrefix}`}
        className="list-disc pl-6 space-y-2 text-gray-700 leading-relaxed"
      >
        {listItems.map((item, idx) => (
          <li key={idx}>{renderInlineFormatting(item)}</li>
        ))}
      </ul>
    );
    listItems = [];
  };

  lines.forEach((rawLine, index) => {
    const line = rawLine.trim();

    if (!line) {
      flushList(index);
      return;
    }

    if (line.startsWith("- ") || line.startsWith("* ")) {
      listItems.push(line.slice(2).trim());
      return;
    }

    flushList(index);

    if (line.startsWith("### ")) {
      elements.push(
        <h3
          key={`h3-${index}`}
          className="text-xl md:text-2xl font-extrabold text-primary pt-3"
        >
          {renderInlineFormatting(line.slice(4))}
        </h3>
      );
    } else if (line.startsWith("## ")) {
      elements.push(
        <h2
          key={`h2-${index}`}
          className="text-2xl md:text-3xl font-black text-primary pt-4 border-b border-gray-100 pb-2"
        >
          {renderInlineFormatting(line.slice(3))}
        </h2>
      );
    } else if (line.startsWith("> ")) {
      elements.push(
        <blockquote
          key={`quote-${index}`}
          className="border-l-4 border-accent bg-orange-50/60 px-5 py-4 rounded-r-xl italic text-gray-700 font-medium"
        >
          {renderInlineFormatting(line.slice(2))}
        </blockquote>
      );
    } else {
      elements.push(
        <p key={`p-${index}`} className="text-gray-700 leading-relaxed text-base md:text-lg">
          {renderInlineFormatting(line)}
        </p>
      );
    }
  });

  flushList(lines.length);

  return <div className="space-y-4">{elements}</div>;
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

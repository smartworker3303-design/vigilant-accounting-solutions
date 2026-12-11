"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Calendar, Clock, Search, Star } from "lucide-react";
import { BLOG_CATEGORIES, type BlogCategory, type BlogPost } from "@/types/blog";

interface BlogsFeedClientProps {
  blogs: BlogPost[];
}

export default function BlogsFeedClient({ blogs }: BlogsFeedClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"all" | BlogCategory>(
    "all"
  );

  if (blogs.length === 0) {
    return (
      <div className="bg-gray-50 border border-gray-200 rounded-[2rem] p-10 md:p-16 text-center max-w-4xl mx-auto shadow-sm">
        <div className="w-16 h-16 rounded-2xl bg-accent/10 text-accent flex items-center justify-center mx-auto mb-6">
          <BookOpen size={32} />
        </div>
        <h3 className="text-2xl md:text-3xl font-extrabold text-primary mb-4">
          Our First Articles Are Publishing Soon
        </h3>
        <p className="text-gray-600 text-lg leading-relaxed max-w-2xl mx-auto mb-8">
          We are preparing in-depth, practical guides on corporate tax planning, bookkeeping workflows, payroll compliance, and virtual CFO strategies. Check back shortly for our upcoming releases.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/services"
            className="bg-accent hover:bg-accent-hover text-white px-8 py-3.5 rounded-lg font-bold transition-all shadow-lg shadow-accent/20 inline-flex items-center gap-2"
          >
            Explore Our Services <ArrowRight size={18} />
          </Link>
          <Link
            href="/contact"
            className="bg-white hover:bg-gray-100 text-primary border border-gray-300 px-8 py-3.5 rounded-lg font-bold transition-all"
          >
            Ask an Expert
          </Link>
        </div>
      </div>
    );
  }

  const filteredBlogs = blogs.filter((blog) => {
    const matchesCategory =
      selectedCategory === "all" || blog.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      blog.title.toLowerCase().includes(q) ||
      blog.excerpt.toLowerCase().includes(q) ||
      blog.tags.some((t) => t.toLowerCase().includes(q));

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-10">
      {/* Search & Category Filter Controls */}
      <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between bg-gray-50 border border-gray-200 rounded-2xl p-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              selectedCategory === "all"
                ? "bg-primary text-white shadow-sm"
                : "bg-white text-gray-600 border border-gray-200 hover:border-accent/40 hover:text-primary"
            }`}
          >
            All Topics
          </button>
          {BLOG_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                selectedCategory === category
                  ? "bg-accent text-white shadow-sm"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-accent/40 hover:text-primary"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72 shrink-0">
          <Search
            size={17}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search articles..."
            aria-label="Search blog articles"
            className="w-full bg-white border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-sm font-medium text-gray-800 focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>
      </div>

      {/* Articles Grid */}
      {filteredBlogs.length === 0 ? (
        <div className="text-center py-16 px-4 bg-gray-50 border border-dashed border-gray-300 rounded-3xl">
          <h3 className="text-xl font-extrabold text-primary mb-2">
            No Matching Articles
          </h3>
          <p className="text-gray-600 text-sm mb-5">
            Try clearing your search or selecting another topic.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("all");
            }}
            className="bg-primary text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-primary-dark transition-colors"
          >
            Show All Articles
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredBlogs.map((blog) => (
            <Link
              key={blog.id}
              href={`/blogs/${blog.slug}`}
              className="group bg-white border border-gray-200 hover:border-accent/50 rounded-3xl p-7 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className="bg-accent/10 text-accent text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full">
                    {blog.category}
                  </span>
                  {blog.isFeatured && (
                    <span className="bg-primary text-white text-[11px] font-bold px-2.5 py-1 rounded-full inline-flex items-center gap-1">
                      <Star size={11} className="fill-accent text-accent" />{" "}
                      Featured
                    </span>
                  )}
                </div>

                <h3 className="text-xl sm:text-2xl font-extrabold text-primary group-hover:text-accent transition-colors leading-snug mb-3">
                  {blog.title}
                </h3>

                <p className="text-gray-600 text-sm sm:text-base leading-relaxed font-medium line-clamp-3 mb-6">
                  {blog.excerpt}
                </p>
              </div>

              <div className="pt-5 border-t border-gray-100 space-y-3">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-gray-500">
                  <span className="flex items-center gap-1.5">
                    <Calendar size={13} className="text-gray-400" />
                    {new Date(blog.publishedAt || blog.updatedAt).toLocaleDateString(
                      undefined,
                      {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      }
                    )}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock size={13} className="text-gray-400" />
                    {blog.readingTimeMinutes} min read
                  </span>
                </div>

                <div className="inline-flex items-center gap-2 text-sm font-extrabold text-primary group-hover:text-accent transition-colors">
                  Read Full Article
                  <ArrowRight
                    size={16}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

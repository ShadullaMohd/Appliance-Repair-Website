"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import type { BlogPost } from "@/types";

interface BlogListClientProps {
  posts: BlogPost[];
}

const CATEGORIES: Array<"All" | BlogPost["category"]> = [
  "All",
  "Washing Machine",
  "Refrigerator",
  "Air Conditioner",
  "Microwave Oven",
  "Maintenance Guide",
];

export function BlogListClient({ posts }: BlogListClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | BlogPost["category"]
  >("All");

  const filteredPosts = useMemo(() => {
    if (selectedCategory === "All") return posts;
    return posts.filter((post) => post.category === selectedCategory);
  }, [posts, selectedCategory]);

  return (
    <div>
      {/* Category Filter */}
      <div
        role="group"
        aria-label="Filter repair guides by appliance"
        className="flex flex-wrap gap-2"
      >
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setSelectedCategory(category)}
            className={`rounded-xl px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
              selectedCategory === category
                ? "bg-[#0F2A4A] text-white"
                : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Article Cards */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredPosts.map((post) => (
          <article
            key={post.slug}
            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-shadow hover:shadow-md"
          >
            <Link
              href={`/blog/${post.slug}`}
              className="block overflow-hidden bg-slate-100"
            >
              <Image
                src={post.featuredImage}
                alt={post.featuredImageAlt}
                width={800}
                height={533}
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </Link>

            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#1E40AF]">
                <span className="rounded-full bg-[#EFF6FF] px-2.5 py-0.5">
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-1 text-slate-500 font-normal">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {post.readingTime}
                </span>
              </div>

              <h2 className="mt-3 text-lg font-bold text-[#0F2A4A] sm:text-xl">
                <Link
                  href={`/blog/${post.slug}`}
                  className="hover:text-[#1D4ED8] transition-colors"
                >
                  {post.title}
                </Link>
              </h2>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {post.excerpt}
              </p>

              <div className="mt-auto pt-5 flex items-center justify-between border-t border-slate-100 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  Updated {post.updatedAt}
                </span>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1 font-semibold text-[#1E40AF] hover:underline"
                >
                  <span>Read Guide</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

const CATEGORY_ICONS: Record<string, string> = {
  All: "✨",
  Electronics: "🎧",
  Footwear: "👟",
  Wearables: "⌚",
  Bags: "🎒",
  Eyewear: "🕶️",
  Beauty: "🧴",
  Fitness: "🧘",
  Speakers: "🔊",
};

export function CategoryPills({ categories }: { categories: string[] }) {
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category") ?? "All";
  const search = searchParams.get("search");

  const allCategories = ["All", ...categories];

  return (
    <div className="flex flex-wrap items-center justify-center gap-2.5">
      {allCategories.map((category) => {
        const isActive = category === activeCategory;
        const params = new URLSearchParams();
        if (search) params.set("search", search);
        if (category !== "All") params.set("category", category);
        const href = `/shop${params.toString() ? `?${params.toString()}` : ""}`;

        return (
          <Link
            key={category}
            href={href}
            className={`flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200 ${
              isActive
                ? "border-transparent bg-slate-900 text-white shadow-md dark:bg-white dark:text-slate-900"
                : "border-black/10 bg-white/70 text-slate-600 hover:border-indigo-300 hover:text-indigo-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:text-indigo-400"
            }`}
          >
            <span>{CATEGORY_ICONS[category] ?? "🛍️"}</span>
            {category}
          </Link>
        );
      })}
    </div>
  );
}

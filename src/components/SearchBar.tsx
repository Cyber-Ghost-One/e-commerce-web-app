"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";

interface SearchBarProps {
  variant?: "hero" | "compact";
  placeholder?: string;
  className?: string;
}

export function SearchBar({ variant = "compact", placeholder, className = "" }: SearchBarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("search") ?? "");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) {
      params.set("search", query.trim());
    }
    router.push(`/shop${params.toString() ? `?${params.toString()}` : ""}`);
  };

  const isHero = variant === "hero";

  return (
    <form
      onSubmit={handleSubmit}
      className={`group relative flex w-full items-center gap-2 rounded-full border border-black/10 bg-white/80 shadow-sm transition focus-within:border-indigo-400 focus-within:shadow-lg dark:border-white/10 dark:bg-white/5 ${
        isHero ? "p-2 pl-6" : "p-1.5 pl-4"
      } ${className}`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        className={`shrink-0 text-slate-400 group-focus-within:text-indigo-500 ${isHero ? "h-5 w-5" : "h-4 w-4"}`}
      >
        <circle cx="11" cy="11" r="7" />
        <path strokeLinecap="round" d="m21 21-4.3-4.3" />
      </svg>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder ?? "Search for products, brands, categories..."}
        className={`w-full bg-transparent text-slate-900 placeholder:text-slate-400 outline-none dark:text-white dark:placeholder:text-slate-500 ${
          isHero ? "text-base" : "text-sm"
        }`}
      />
      <button
        type="submit"
        className={`shrink-0 rounded-full bg-slate-900 font-medium text-white transition hover:bg-indigo-600 dark:bg-white dark:text-slate-900 dark:hover:bg-indigo-400 ${
          isHero ? "px-6 py-2.5 text-sm" : "px-4 py-1.5 text-xs"
        }`}
      >
        Search
      </button>
    </form>
  );
}

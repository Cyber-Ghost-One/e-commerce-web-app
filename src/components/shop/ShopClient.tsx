"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { Product, SortOption } from "@/types";
import { ProductCard } from "@/components/ProductCard";
import { formatCurrency } from "@/lib/pricing";

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "popularity", label: "Popularity" },
];

const MAX_PRICE = 250;

export function ShopClient({ categories }: { categories: string[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(searchParams.get("search") ?? "");
  const [category, setCategory] = useState(searchParams.get("category") ?? "All");
  const [sort, setSort] = useState<SortOption>((searchParams.get("sort") as SortOption) ?? "newest");
  const [maxPrice, setMaxPrice] = useState(Number(searchParams.get("maxPrice") ?? MAX_PRICE));
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Keep local state in sync if the user navigates via an external link (e.g. hero search).
  useEffect(() => {
    setSearch(searchParams.get("search") ?? "");
    setCategory(searchParams.get("category") ?? "All");
    setSort((searchParams.get("sort") as SortOption) ?? "newest");
    setMaxPrice(Number(searchParams.get("maxPrice") ?? MAX_PRICE));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams.toString()]);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (search.trim()) params.set("search", search.trim());
    if (category !== "All") params.set("category", category);
    if (maxPrice < MAX_PRICE) params.set("maxPrice", String(maxPrice));
    params.set("sort", sort);

    try {
      const res = await fetch(`/api/products?${params.toString()}`, { cache: "no-store" });
      const data = await res.json();
      setProducts(data.products ?? []);
    } finally {
      setLoading(false);
    }
  }, [search, category, maxPrice, sort]);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      fetchProducts();

      const params = new URLSearchParams();
      if (search.trim()) params.set("search", search.trim());
      if (category !== "All") params.set("category", category);
      if (maxPrice < MAX_PRICE) params.set("maxPrice", String(maxPrice));
      if (sort !== "newest") params.set("sort", sort);
      router.replace(`/shop${params.toString() ? `?${params.toString()}` : ""}`, { scroll: false });
    }, 300);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, category, maxPrice, sort]);

  const resetFilters = () => {
    setSearch("");
    setCategory("All");
    setSort("newest");
    setMaxPrice(MAX_PRICE);
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
          {category !== "All" ? category : "All Products"}
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {loading ? "Searching..." : `${products.length} product${products.length === 1 ? "" : "s"} found`}
          {search && (
            <>
              {" "}
              for <span className="font-medium text-slate-700 dark:text-slate-200">&ldquo;{search}&rdquo;</span>
            </>
          )}
        </p>
      </div>

      <div className="flex flex-col gap-8 lg:flex-row">
        {/* Filters sidebar */}
        <aside className="lg:w-64 lg:shrink-0">
          <div className="flex items-center justify-between lg:hidden">
            <button
              onClick={() => setMobileFiltersOpen((v) => !v)}
              className="mb-4 flex items-center gap-2 rounded-full border border-black/10 px-4 py-2 text-sm font-medium dark:border-white/10"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4">
                <path strokeLinecap="round" d="M4 6h16M7 12h10M10 18h4" />
              </svg>
              Filters
            </button>
          </div>

          <div className={`${mobileFiltersOpen ? "block" : "hidden"} space-y-6 rounded-2xl border border-black/5 bg-white/70 p-5 lg:block lg:sticky lg:top-24 dark:border-white/10 dark:bg-white/[0.03]`}>
            <div>
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Search</h3>
              </div>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="w-full rounded-lg border border-black/10 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-400 dark:border-white/10 dark:bg-white/5 dark:text-white"
              />
            </div>

            <div>
              <h3 className="mb-3 text-sm font-semibold text-slate-900 dark:text-white">Category</h3>
              <div className="flex flex-col gap-1.5">
                {["All", ...categories].map((c) => (
                  <label key={c} className="flex cursor-pointer items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                    <input
                      type="radio"
                      name="category"
                      checked={category === c}
                      onChange={() => setCategory(c)}
                      className="accent-indigo-600"
                    />
                    {c}
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-3 text-sm font-semibold text-slate-900 dark:text-white">
                Max Price: {formatCurrency(maxPrice)}
              </h3>
              <input
                type="range"
                min={10}
                max={MAX_PRICE}
                step={5}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
              <div className="mt-1 flex justify-between text-xs text-slate-400">
                <span>$10</span>
                <span>${MAX_PRICE}+</span>
              </div>
            </div>

            <button
              onClick={resetFilters}
              className="w-full rounded-full border border-black/10 py-2 text-sm font-medium text-slate-600 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-white/10 dark:text-slate-300"
            >
              Reset Filters
            </button>
          </div>
        </aside>

        {/* Products */}
        <section className="flex-1">
          <div className="mb-6 flex items-center justify-end">
            <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
              Sort by:
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortOption)}
                className="rounded-lg border border-black/10 bg-white px-3 py-1.5 text-sm outline-none focus:border-indigo-400 dark:border-white/10 dark:bg-white/5 dark:text-white"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 xl:grid-cols-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="aspect-[3/4] animate-pulse rounded-3xl bg-slate-200 dark:bg-white/5" />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-black/10 py-24 text-center dark:border-white/10">
              <span className="text-4xl">🔍</span>
              <p className="text-slate-600 dark:text-slate-300">No products match your filters.</p>
              <button
                onClick={resetFilters}
                className="rounded-full bg-slate-900 px-5 py-2 text-sm font-medium text-white dark:bg-white dark:text-slate-900"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 xl:grid-cols-4">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

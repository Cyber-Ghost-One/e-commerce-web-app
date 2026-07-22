import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { db } from "@/db";
import { products } from "@/db/schema";
import { desc, eq, sql } from "drizzle-orm";
import { serializeProduct } from "@/lib/serialize";
import { ProductCard } from "@/components/ProductCard";
import { CategoryPills } from "@/components/CategoryPills";
import { SearchBar } from "@/components/SearchBar";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Nimbus — Shop",
  description: "Browse featured products, new arrivals and more at Nimbus.",
};

const PERKS = [
  { icon: "🚚", title: "Free Shipping", desc: "On all orders over $75" },
  { icon: "↩️", title: "Easy Returns", desc: "30-day hassle-free returns" },
  { icon: "🔒", title: "Secure Checkout", desc: "256-bit encrypted payments" },
  { icon: "⭐", title: "Top Rated", desc: "Loved by 50,000+ customers" },
];

export default async function StorePage() {
  const [featured, newArrivals, categoryRows] = await Promise.all([
    db.select().from(products).where(eq(products.isFeatured, true)).limit(8),
    db.select().from(products).orderBy(desc(products.createdAt)).limit(4),
    db.selectDistinct({ category: products.category }).from(products).orderBy(sql`${products.category} asc`),
  ]);

  const featuredProducts = featured.map(serializeProduct);
  const newArrivalProducts = newArrivals.map(serializeProduct);
  const categories = categoryRows.map((r) => r.category);

  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/images/hero/hero-banner.jpg"
            alt="Featured products"
            fill
            priority
            className="object-cover opacity-30 dark:opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white via-white/90 to-slate-50 dark:from-slate-950 dark:via-slate-950/90 dark:to-slate-950" />
        </div>

        <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-4 py-24 text-center sm:px-6 lg:px-8">
          <span className="animate-fade-in-up rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-indigo-600 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300">
            New Season Collection
          </span>
          <h1 className="animate-fade-in-up text-balance text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl dark:text-white">
            Discover products that
            <span className="bg-gradient-to-r from-indigo-500 to-fuchsia-500 bg-clip-text text-transparent"> fit your life.</span>
          </h1>
          <p className="max-w-xl animate-fade-in-up text-balance text-base text-slate-600 dark:text-slate-300">
            Curated electronics, footwear, wearables, and lifestyle essentials — shipped fast,
            backed by real reviews, and priced fairly.
          </p>
          <div className="w-full max-w-xl animate-fade-in-up">
            <Suspense fallback={<div className="h-14 w-full rounded-full bg-slate-100 dark:bg-white/5" />}>
              <SearchBar variant="hero" />
            </Suspense>
          </div>
          <div className="mt-2 animate-fade-in-up">
            <Suspense fallback={null}>
              <CategoryPills categories={categories} />
            </Suspense>
          </div>
        </div>
      </section>

      {/* Perks */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 rounded-3xl border border-black/5 bg-white/70 p-6 shadow-sm md:grid-cols-4 dark:border-white/10 dark:bg-white/[0.03]">
          {PERKS.map((perk) => (
            <div key={perk.title} className="flex flex-col items-center gap-1 text-center">
              <span className="text-2xl">{perk.icon}</span>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">{perk.title}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{perk.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">Featured Products</h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Hand-picked favorites this week</p>
          </div>
          <Link href="/shop" className="hidden text-sm font-semibold text-indigo-600 hover:underline sm:block dark:text-indigo-400">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="mt-8 text-center sm:hidden">
          <Link href="/shop" className="text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
            View all products →
          </Link>
        </div>
      </section>

      {/* New arrivals */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">New Arrivals</h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Fresh drops, just landed</p>
          </div>
          <Link href="/shop?sort=newest" className="hidden text-sm font-semibold text-indigo-600 hover:underline sm:block dark:text-indigo-400">
            Shop new →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {newArrivalProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* CTA banner */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-fuchsia-950 px-8 py-14 text-center shadow-2xl">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">Get 15% off your first order</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-300">
            Use code <span className="font-semibold text-white">WELCOME15</span> at checkout on any purchase.
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-block rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-indigo-100"
          >
            Start Shopping
          </Link>
        </div>
      </section>
    </main>
  );
}

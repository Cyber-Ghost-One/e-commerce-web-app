import { Suspense } from "react";
import { db } from "@/db";
import { products } from "@/db/schema";
import { sql } from "drizzle-orm";
import { ShopClient } from "@/components/shop/ShopClient";

export const dynamic = "force-dynamic";

export default async function ShopPage() {
  const categoryRows = await db
    .selectDistinct({ category: products.category })
    .from(products)
    .orderBy(sql`${products.category} asc`);

  const categories = categoryRows.map((r) => r.category);

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="h-10 w-48 animate-pulse rounded-full bg-slate-200 dark:bg-white/10" />
        </div>
      }
    >
      <ShopClient categories={categories} />
    </Suspense>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/db";
import { products } from "@/db/schema";
import { and, eq, ne } from "drizzle-orm";
import { serializeProduct } from "@/lib/serialize";
import { Gallery } from "@/components/product/Gallery";
import { PurchasePanel } from "@/components/product/PurchasePanel";
import { StarRating } from "@/components/StarRating";
import { ProductCard } from "@/components/ProductCard";

export const dynamic = "force-dynamic";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const isNumeric = /^\d+$/.test(id);

  const [row] = await db
    .select()
    .from(products)
    .where(isNumeric ? eq(products.id, Number(id)) : eq(products.slug, id))
    .limit(1);

  if (!row) {
    notFound();
  }

  const product = serializeProduct(row);

  const relatedRows = await db
    .select()
    .from(products)
    .where(and(eq(products.category, product.category), ne(products.id, product.id)))
    .limit(4);
  const related = relatedRows.map(serializeProduct);

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <nav className="mb-6 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
        <Link href="/" className="hover:text-indigo-500">Home</Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-indigo-500">Shop</Link>
        <span>/</span>
        <Link href={`/shop?category=${encodeURIComponent(product.category)}`} className="hover:text-indigo-500">
          {product.category}
        </Link>
        <span>/</span>
        <span className="line-clamp-1 text-slate-700 dark:text-slate-200">{product.title}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        <Gallery images={product.images} title={product.title} seed={product.slug} />

        <div>
          <span className="text-xs font-semibold uppercase tracking-wide text-indigo-500 dark:text-indigo-400">
            {product.brand}
          </span>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">{product.title}</h1>
          <div className="mt-2">
            <StarRating rating={product.rating} reviewCount={product.reviewCount} size="md" />
          </div>

          <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{product.description}</p>

          <div className="mt-6 border-t border-black/5 pt-6 dark:border-white/10">
            <PurchasePanel product={product} />
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3 border-t border-black/5 pt-6 text-center dark:border-white/10">
            <div>
              <p className="text-lg">🚚</p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Free shipping over $75</p>
            </div>
            <div>
              <p className="text-lg">↩️</p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">30-day returns</p>
            </div>
            <div>
              <p className="text-lg">🔒</p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Secure checkout</p>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="mb-6 text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">You may also like</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

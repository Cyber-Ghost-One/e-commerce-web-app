"use client";

import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/types";
import { StarRating } from "./StarRating";
import { getImageFilter } from "@/lib/imageFilter";
import { useCartStore } from "@/store/cart";
import { formatCurrency } from "@/lib/pricing";

export function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((state) => state.addItem);

  const handleQuickAdd = (event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    addItem(
      {
        productId: product.id,
        slug: product.slug,
        title: product.title,
        image: product.images[0] ?? "",
        price: product.price,
        quantity: 1,
        color: product.colors[0],
        size: product.sizes[0],
        stock: product.stock,
      },
      1,
    );
  };

  return (
    <Link
      href={`/product/${product.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-black/5 bg-white/70 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-white/[0.04]"
    >
      <div className="relative aspect-square w-full overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900">
        {product.images[0] && (
          <Image
            src={product.images[0]}
            alt={product.title}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            style={{ filter: getImageFilter(product.slug) }}
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        )}
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {product.isNew && (
            <span className="rounded-full bg-emerald-500 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white shadow">
              New
            </span>
          )}
          {product.compareAtPrice && (
            <span className="rounded-full bg-rose-500 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white shadow">
              Sale
            </span>
          )}
        </div>
        <button
          onClick={handleQuickAdd}
          className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-2 text-xs font-semibold text-slate-900 opacity-0 shadow-lg backdrop-blur transition duration-300 group-hover:opacity-100 hover:bg-slate-900 hover:text-white"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4">
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
          Add
        </button>
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <span className="text-[11px] font-medium uppercase tracking-wide text-indigo-500 dark:text-indigo-400">
          {product.category}
        </span>
        <h3 className="line-clamp-1 text-sm font-semibold text-slate-900 dark:text-white">{product.title}</h3>
        <StarRating rating={product.rating} reviewCount={product.reviewCount} />
        <div className="mt-1 flex items-center gap-2">
          <span className="text-base font-bold text-slate-900 dark:text-white">
            {formatCurrency(product.price)}
          </span>
          {product.compareAtPrice && (
            <span className="text-xs text-slate-400 line-through">
              {formatCurrency(product.compareAtPrice)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}

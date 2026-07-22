"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import type { Product } from "@/types";
import { useCartStore } from "@/store/cart";
import { formatCurrency } from "@/lib/pricing";

export function PurchasePanel({ product }: { product: Product }) {
  const router = useRouter();
  const addItem = useCartStore((state) => state.addItem);

  const [color, setColor] = useState(product.colors[0]);
  const [size, setSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const stockLabel = useMemo(() => {
    if (product.stock <= 0) return { text: "Out of stock", color: "text-rose-500" };
    if (product.stock <= 10) return { text: `Only ${product.stock} left in stock`, color: "text-amber-500" };
    return { text: "In stock", color: "text-emerald-500" };
  }, [product.stock]);

  const buildCartItem = () => ({
    productId: product.id,
    slug: product.slug,
    title: product.title,
    image: product.images[0] ?? "",
    price: product.price,
    quantity,
    color,
    size,
    stock: product.stock,
  });

  const handleAddToCart = () => {
    addItem(buildCartItem(), quantity);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  const handleBuyNow = () => {
    addItem(buildCartItem(), quantity);
    router.push("/checkout");
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-baseline gap-3">
        <span className="text-3xl font-bold text-slate-900 dark:text-white">{formatCurrency(product.price)}</span>
        {product.compareAtPrice && (
          <span className="text-lg text-slate-400 line-through">{formatCurrency(product.compareAtPrice)}</span>
        )}
        {product.compareAtPrice && (
          <span className="rounded-full bg-rose-100 px-2.5 py-1 text-xs font-semibold text-rose-600 dark:bg-rose-500/10 dark:text-rose-400">
            Save {Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)}%
          </span>
        )}
      </div>

      <p className={`text-sm font-medium ${stockLabel.color}`}>● {stockLabel.text}</p>

      {product.colors.length > 0 && (
        <div>
          <h3 className="mb-2 text-sm font-semibold text-slate-900 dark:text-white">
            Color: <span className="font-normal text-slate-500 dark:text-slate-400">{color}</span>
          </h3>
          <div className="flex flex-wrap gap-2">
            {product.colors.map((c) => (
              <button
                key={c}
                onClick={() => setColor(c)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                  color === c
                    ? "border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-900"
                    : "border-black/10 text-slate-600 hover:border-indigo-400 dark:border-white/10 dark:text-slate-300"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      )}

      {product.sizes.length > 0 && (
        <div>
          <h3 className="mb-2 text-sm font-semibold text-slate-900 dark:text-white">
            Size: <span className="font-normal text-slate-500 dark:text-slate-400">{size}</span>
          </h3>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={`min-w-11 rounded-lg border px-3 py-2 text-sm font-medium transition ${
                  size === s
                    ? "border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-900"
                    : "border-black/10 text-slate-600 hover:border-indigo-400 dark:border-white/10 dark:text-slate-300"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      <div>
        <h3 className="mb-2 text-sm font-semibold text-slate-900 dark:text-white">Quantity</h3>
        <div className="inline-flex items-center rounded-full border border-black/10 dark:border-white/10">
          <button
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="flex h-10 w-10 items-center justify-center text-lg text-slate-600 dark:text-slate-300"
          >
            −
          </button>
          <span className="w-10 text-center text-sm font-semibold text-slate-900 dark:text-white">{quantity}</span>
          <button
            onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
            className="flex h-10 w-10 items-center justify-center text-lg text-slate-600 dark:text-slate-300"
          >
            +
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          onClick={handleAddToCart}
          disabled={product.stock <= 0}
          className="flex-1 rounded-full border-2 border-slate-900 py-3.5 text-sm font-semibold text-slate-900 transition hover:bg-slate-900 hover:text-white disabled:cursor-not-allowed disabled:opacity-40 dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-slate-900"
        >
          {justAdded ? "Added ✓" : "Add to Cart"}
        </button>
        <button
          onClick={handleBuyNow}
          disabled={product.stock <= 0}
          className="flex-1 rounded-full bg-slate-900 py-3.5 text-sm font-semibold text-white transition hover:bg-indigo-600 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-white dark:text-slate-900 dark:hover:bg-indigo-400"
        >
          Buy Now
        </button>
      </div>
    </div>
  );
}

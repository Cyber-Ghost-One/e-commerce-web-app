"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect } from "react";
import { useCartStore } from "@/store/cart";
import { formatCurrency } from "@/lib/pricing";
import { getImageFilter } from "@/lib/imageFilter";

export function CartDrawer() {
  const { items, isOpen, closeCart, updateQuantity, removeItem, subtotal } = useCartStore();

  useEffect(() => {
    if (!isOpen) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button
        aria-label="Close cart"
        onClick={closeCart}
        className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm"
      />
      <div className="relative flex h-full w-full max-w-md animate-slide-in-right flex-col bg-white shadow-2xl dark:bg-slate-950">
        <div className="flex items-center justify-between border-b border-black/5 px-6 py-5 dark:border-white/10">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            Your Cart ({items.reduce((n, i) => n + i.quantity, 0)})
          </h2>
          <button
            onClick={closeCart}
            className="flex h-9 w-9 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-5 w-5">
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
              <span className="text-4xl">🛒</span>
              <p className="text-sm text-slate-500 dark:text-slate-400">Your cart is empty.</p>
              <Link
                href="/shop"
                onClick={closeCart}
                className="mt-2 rounded-full bg-slate-900 px-5 py-2 text-sm font-medium text-white dark:bg-white dark:text-slate-900"
              >
                Browse products
              </Link>
            </div>
          ) : (
            <ul className="flex flex-col gap-4">
              {items.map((item) => (
                <li
                  key={`${item.productId}-${item.color}-${item.size}`}
                  className="flex gap-3 rounded-2xl border border-black/5 bg-slate-50/60 p-3 dark:border-white/10 dark:bg-white/5"
                >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-slate-200 dark:bg-slate-800">
                    {item.image && (
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="80px"
                        style={{ filter: getImageFilter(item.slug) }}
                        className="object-cover"
                      />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link
                          href={`/product/${item.slug}`}
                          onClick={closeCart}
                          className="line-clamp-1 text-sm font-semibold text-slate-900 hover:underline dark:text-white"
                        >
                          {item.title}
                        </Link>
                        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                          {[item.color, item.size].filter(Boolean).join(" / ")}
                        </p>
                      </div>
                      <button
                        onClick={() => removeItem(item.productId, item.color, item.size)}
                        className="text-slate-400 transition hover:text-rose-500"
                        aria-label="Remove item"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4">
                          <path strokeLinecap="round" d="M3 6h18M8 6V4h8v2m-9 0 1 14h8l1-14" />
                        </svg>
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center rounded-full border border-black/10 dark:border-white/10">
                        <button
                          onClick={() => updateQuantity(item.productId, item.quantity - 1, item.color, item.size)}
                          className="flex h-7 w-7 items-center justify-center text-slate-600 dark:text-slate-300"
                        >
                          −
                        </button>
                        <span className="w-6 text-center text-sm font-medium text-slate-800 dark:text-slate-100">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.productId, item.quantity + 1, item.color, item.size)}
                          className="flex h-7 w-7 items-center justify-center text-slate-600 dark:text-slate-300"
                        >
                          +
                        </button>
                      </div>
                      <span className="text-sm font-semibold text-slate-900 dark:text-white">
                        {formatCurrency(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-black/5 px-6 py-5 dark:border-white/10">
            <div className="mb-4 flex items-center justify-between text-sm text-slate-600 dark:text-slate-300">
              <span>Subtotal</span>
              <span className="text-lg font-bold text-slate-900 dark:text-white">
                {formatCurrency(subtotal())}
              </span>
            </div>
            <p className="mb-4 text-xs text-slate-400">Taxes and shipping calculated at checkout.</p>
            <Link
              href="/checkout"
              onClick={closeCart}
              className="block w-full rounded-full bg-slate-900 py-3 text-center text-sm font-semibold text-white transition hover:bg-indigo-600 dark:bg-white dark:text-slate-900 dark:hover:bg-indigo-400"
            >
              Proceed to Checkout
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

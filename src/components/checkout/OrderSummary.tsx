"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import type { CartItem } from "@/types";
import { calculateTotals, formatCurrency, lookupDiscountCode } from "@/lib/pricing";
import { getImageFilter } from "@/lib/imageFilter";

interface OrderSummaryProps {
  items: CartItem[];
  discountCode: string | null;
  onApplyDiscount: (code: string | null) => void;
  onBack: () => void;
  onContinue: () => void;
}

export function OrderSummary({ items, discountCode, onApplyDiscount, onBack, onContinue }: OrderSummaryProps) {
  const [codeInput, setCodeInput] = useState(discountCode ?? "");
  const [error, setError] = useState<string | null>(null);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totals = useMemo(() => calculateTotals(subtotal, discountCode), [subtotal, discountCode]);

  const handleApply = () => {
    if (!codeInput.trim()) {
      onApplyDiscount(null);
      setError(null);
      return;
    }
    const found = lookupDiscountCode(codeInput);
    if (!found) {
      setError("Invalid or expired discount code");
      return;
    }
    setError(null);
    onApplyDiscount(codeInput.trim().toUpperCase());
  };

  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Order Summary</h2>

      <ul className="flex flex-col gap-3">
        {items.map((item) => (
          <li
            key={`${item.productId}-${item.color}-${item.size}`}
            className="flex items-center gap-3 rounded-2xl border border-black/5 bg-white/60 p-3 dark:border-white/10 dark:bg-white/[0.03]"
          >
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-slate-200 dark:bg-slate-800">
              {item.image && (
                <Image src={item.image} alt={item.title} fill sizes="64px" style={{ filter: getImageFilter(item.slug) }} className="object-cover" />
              )}
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">{item.title}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {[item.color, item.size].filter(Boolean).join(" / ")} · Qty {item.quantity}
              </p>
            </div>
            <span className="text-sm font-semibold text-slate-900 dark:text-white">
              {formatCurrency(item.price * item.quantity)}
            </span>
          </li>
        ))}
      </ul>

      <div>
        <label className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-300">Discount Code</label>
        <div className="flex gap-2">
          <input
            value={codeInput}
            onChange={(e) => setCodeInput(e.target.value)}
            placeholder="e.g. SAVE10, WELCOME15, FREESHIP"
            className="w-full rounded-xl border border-black/10 bg-white px-4 py-2.5 text-sm uppercase outline-none focus:border-indigo-400 dark:border-white/10 dark:bg-white/5 dark:text-white"
          />
          <button
            onClick={handleApply}
            type="button"
            className="shrink-0 rounded-xl border border-black/10 px-4 text-sm font-medium text-slate-700 transition hover:border-indigo-400 hover:text-indigo-600 dark:border-white/10 dark:text-slate-200"
          >
            Apply
          </button>
        </div>
        {error && <p className="mt-1.5 text-xs text-rose-500">{error}</p>}
        {!error && totals.discountLabel && (
          <p className="mt-1.5 text-xs font-medium text-emerald-500">Applied: {totals.discountLabel}</p>
        )}
        <p className="mt-1.5 text-xs text-slate-400">Try SAVE10, WELCOME15, FLAT20, or FREESHIP</p>
      </div>

      <div className="space-y-2 rounded-2xl border border-black/5 bg-slate-50/70 p-5 text-sm dark:border-white/10 dark:bg-white/[0.03]">
        <div className="flex justify-between text-slate-600 dark:text-slate-300">
          <span>Subtotal</span>
          <span>{formatCurrency(totals.subtotal)}</span>
        </div>
        <div className="flex justify-between text-slate-600 dark:text-slate-300">
          <span>Estimated Tax</span>
          <span>{formatCurrency(totals.tax)}</span>
        </div>
        <div className="flex justify-between text-slate-600 dark:text-slate-300">
          <span>Shipping</span>
          <span>{totals.shippingCost === 0 ? "Free" : formatCurrency(totals.shippingCost)}</span>
        </div>
        {totals.discount > 0 && (
          <div className="flex justify-between text-emerald-500">
            <span>Discount</span>
            <span>-{formatCurrency(totals.discount)}</span>
          </div>
        )}
        <div className="mt-2 flex justify-between border-t border-black/10 pt-2 text-base font-bold text-slate-900 dark:border-white/10 dark:text-white">
          <span>Total</span>
          <span>{formatCurrency(totals.total)}</span>
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={onBack}
          type="button"
          className="flex-1 rounded-full border border-black/10 py-3 text-sm font-semibold text-slate-700 transition hover:border-indigo-400 dark:border-white/10 dark:text-slate-200"
        >
          Back
        </button>
        <button
          onClick={onContinue}
          type="button"
          className="flex-1 rounded-full bg-slate-900 py-3 text-sm font-semibold text-white transition hover:bg-indigo-600 dark:bg-white dark:text-slate-900 dark:hover:bg-indigo-400"
        >
          Continue to Payment
        </button>
      </div>
    </div>
  );
}

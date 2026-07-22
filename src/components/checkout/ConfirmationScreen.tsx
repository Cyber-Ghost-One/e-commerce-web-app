"use client";

import Image from "next/image";
import Link from "next/link";
import type { OrderDetails } from "@/types";
import { formatCurrency } from "@/lib/pricing";
import { getImageFilter } from "@/lib/imageFilter";

export function ConfirmationScreen({ order }: { order: OrderDetails }) {
  return (
    <div className="mx-auto max-w-2xl">
      <div className="flex flex-col items-center gap-3 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-3xl dark:bg-emerald-500/10">
          ✅
        </div>
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">Order Confirmed!</h1>
        <p className="max-w-md text-sm text-slate-500 dark:text-slate-400">
          Thank you, {order.fullName.split(" ")[0]}! Your order has been placed successfully. A confirmation
          email has been sent to {order.email}.
        </p>
        <div className="rounded-full bg-slate-100 px-5 py-2 text-sm font-semibold text-slate-800 dark:bg-white/10 dark:text-white">
          Order ID: {order.orderNumber}
        </div>
      </div>

      <div className="mt-8 rounded-2xl border border-black/5 bg-white/70 p-6 dark:border-white/10 dark:bg-white/[0.03]">
        <h2 className="mb-4 text-sm font-semibold text-slate-900 dark:text-white">Item Breakdown</h2>
        <ul className="flex flex-col gap-3">
          {order.items.map((item, index) => (
            <li key={`${item.productId}-${index}`} className="flex items-center gap-3">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-slate-200 dark:bg-slate-800">
                {item.image && (
                  <Image src={item.image} alt={item.title} fill sizes="56px" style={{ filter: getImageFilter(item.slug) }} className="object-cover" />
                )}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-900 dark:text-white">{item.title}</p>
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

        <div className="mt-5 space-y-1.5 border-t border-black/10 pt-4 text-sm dark:border-white/10">
          <div className="flex justify-between text-slate-600 dark:text-slate-300">
            <span>Subtotal</span>
            <span>{formatCurrency(order.subtotal)}</span>
          </div>
          <div className="flex justify-between text-slate-600 dark:text-slate-300">
            <span>Tax</span>
            <span>{formatCurrency(order.tax)}</span>
          </div>
          <div className="flex justify-between text-slate-600 dark:text-slate-300">
            <span>Shipping</span>
            <span>{order.shippingCost === 0 ? "Free" : formatCurrency(order.shippingCost)}</span>
          </div>
          {order.discount > 0 && (
            <div className="flex justify-between text-emerald-500">
              <span>Discount {order.discountCode ? `(${order.discountCode})` : ""}</span>
              <span>-{formatCurrency(order.discount)}</span>
            </div>
          )}
          <div className="flex justify-between border-t border-black/10 pt-2 text-base font-bold text-slate-900 dark:border-white/10 dark:text-white">
            <span>Total Paid</span>
            <span>{formatCurrency(order.total)}</span>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-4 border-t border-black/10 pt-4 text-xs text-slate-500 dark:border-white/10 dark:text-slate-400">
          <div>
            <p className="font-semibold text-slate-700 dark:text-slate-200">Shipping Address</p>
            <p>{order.address}</p>
            <p>{order.city}, {order.state} {order.zip}</p>
            <p>{order.country}</p>
          </div>
          <div>
            <p className="font-semibold text-slate-700 dark:text-slate-200">Payment Method</p>
            <p className="capitalize">{order.paymentBrand} ending in {order.paymentLast4}</p>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/shop"
          className="flex-1 rounded-full border border-black/10 py-3 text-center text-sm font-semibold text-slate-700 transition hover:border-indigo-400 dark:border-white/10 dark:text-slate-200"
        >
          Continue Shopping
        </Link>
        <Link
          href="/"
          className="flex-1 rounded-full bg-slate-900 py-3 text-center text-sm font-semibold text-white transition hover:bg-indigo-600 dark:bg-white dark:text-slate-900 dark:hover:bg-indigo-400"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}

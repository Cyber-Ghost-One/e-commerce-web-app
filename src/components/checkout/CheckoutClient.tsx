"use client";

import Link from "next/link";
import { useState } from "react";
import { useCartStore } from "@/store/cart";
import { Stepper } from "./Stepper";
import { ShippingForm } from "./ShippingForm";
import { OrderSummary } from "./OrderSummary";
import { PaymentForm } from "./PaymentForm";
import { ConfirmationScreen } from "./ConfirmationScreen";
import type { OrderDetails, PaymentInfo, ShippingInfo } from "@/types";
import { calculateTotals, formatCurrency } from "@/lib/pricing";

const EMPTY_SHIPPING: ShippingInfo = {
  fullName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  zip: "",
  country: "United States",
};

export function CheckoutClient() {
  const { items, subtotal, clearCart } = useCartStore();
  const [step, setStep] = useState(1);
  const [shipping, setShipping] = useState<ShippingInfo>(EMPTY_SHIPPING);
  const [discountCode, setDiscountCode] = useState<string | null>(null);
  const [order, setOrder] = useState<OrderDetails | null>(null);

  const totals = calculateTotals(subtotal(), discountCode);

  const handlePayment = async (payment: PaymentInfo) => {
    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: items.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
          color: item.color,
          size: item.size,
        })),
        shipping,
        payment,
        discountCode,
      }),
    });

    if (!res.ok) {
      throw new Error("Order failed");
    }

    const data = await res.json();
    setOrder(data.order);
    clearCart();
    setStep(4);
  };

  if (step !== 4 && items.length === 0) {
    return (
      <main className="mx-auto flex max-w-2xl flex-col items-center gap-4 px-4 py-24 text-center">
        <span className="text-5xl">🛒</span>
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">Your cart is empty</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Add some products before checking out.</p>
        <Link href="/shop" className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white dark:bg-white dark:text-slate-900">
          Browse Products
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      {step !== 4 && (
        <>
          <h1 className="mb-6 text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">Checkout</h1>
          <Stepper currentStep={step} />
        </>
      )}

      <div className="rounded-3xl border border-black/5 bg-white/70 p-6 shadow-sm sm:p-8 dark:border-white/10 dark:bg-white/[0.03]">
        {step === 1 && (
          <ShippingForm
            initialValues={shipping}
            onSubmit={(values) => {
              setShipping(values);
              setStep(2);
            }}
          />
        )}

        {step === 2 && (
          <OrderSummary
            items={items}
            discountCode={discountCode}
            onApplyDiscount={setDiscountCode}
            onBack={() => setStep(1)}
            onContinue={() => setStep(3)}
          />
        )}

        {step === 3 && (
          <PaymentForm
            amountLabel={formatCurrency(totals.total)}
            onBack={() => setStep(2)}
            onSubmit={handlePayment}
          />
        )}

        {step === 4 && order && <ConfirmationScreen order={order} />}
      </div>
    </main>
  );
}

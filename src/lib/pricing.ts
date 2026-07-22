export const TAX_RATE = 0.08;
export const FREE_SHIPPING_THRESHOLD = 75;
export const STANDARD_SHIPPING = 9.99;

export type DiscountCode = {
  code: string;
  type: "percent" | "flat" | "freeship";
  value: number;
  label: string;
};

export const DISCOUNT_CODES: Record<string, DiscountCode> = {
  SAVE10: { code: "SAVE10", type: "percent", value: 10, label: "10% off order" },
  WELCOME15: { code: "WELCOME15", type: "percent", value: 15, label: "15% off for new customers" },
  FREESHIP: { code: "FREESHIP", type: "freeship", value: 0, label: "Free shipping" },
  FLAT20: { code: "FLAT20", type: "flat", value: 20, label: "$20 off order" },
};

export function lookupDiscountCode(code: string | null | undefined): DiscountCode | null {
  if (!code) return null;
  const normalized = code.trim().toUpperCase();
  return DISCOUNT_CODES[normalized] ?? null;
}

export interface OrderTotals {
  subtotal: number;
  tax: number;
  shippingCost: number;
  discount: number;
  total: number;
  discountLabel: string | null;
}

export function calculateTotals(
  subtotal: number,
  discountCodeInput?: string | null,
): OrderTotals {
  const discountCode = lookupDiscountCode(discountCodeInput);
  let shippingCost = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : STANDARD_SHIPPING;
  let discount = 0;

  if (discountCode) {
    if (discountCode.type === "percent") {
      discount = round(subtotal * (discountCode.value / 100));
    } else if (discountCode.type === "flat") {
      discount = Math.min(discountCode.value, subtotal);
    } else if (discountCode.type === "freeship") {
      shippingCost = 0;
    }
  }

  const taxableAmount = Math.max(subtotal - discount, 0);
  const tax = round(taxableAmount * TAX_RATE);
  const total = round(Math.max(subtotal - discount, 0) + tax + shippingCost);

  return {
    subtotal: round(subtotal),
    tax,
    shippingCost: round(shippingCost),
    discount: round(discount),
    total,
    discountLabel: discountCode?.label ?? null,
  };
}

function round(value: number): number {
  return Math.round(value * 100) / 100;
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}

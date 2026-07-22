import { db } from "@/db";
import { orders, products } from "@/db/schema";
import { calculateTotals } from "@/lib/pricing";
import { detectCardBrand, luhnCheck, maskCardNumber } from "@/lib/card";
import { inArray } from "drizzle-orm";
import { NextRequest } from "next/server";
import type { OrderDetails } from "@/types";

export const dynamic = "force-dynamic";

interface OrderRequestBody {
  items: Array<{
    productId: number;
    quantity: number;
    color?: string;
    size?: string;
  }>;
  shipping: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    zip: string;
    country: string;
  };
  payment: {
    cardNumber: string;
    cardName: string;
    expiry: string;
    cvc: string;
  };
  discountCode?: string | null;
}

function generateOrderNumber(): string {
  const timePart = Date.now().toString(36).toUpperCase();
  const randPart = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `ORD-${timePart}-${randPart}`;
}

function serializeOrder(row: typeof orders.$inferSelect): OrderDetails {
  return {
    id: row.id,
    orderNumber: row.orderNumber,
    email: row.email,
    fullName: row.fullName,
    phone: row.phone,
    address: row.address,
    city: row.city,
    state: row.state,
    zip: row.zip,
    country: row.country,
    items: row.items,
    subtotal: Number(row.subtotal),
    tax: Number(row.tax),
    shippingCost: Number(row.shippingCost),
    discount: Number(row.discount),
    discountCode: row.discountCode,
    total: Number(row.total),
    paymentBrand: row.paymentBrand,
    paymentLast4: row.paymentLast4,
    status: row.status,
    createdAt: row.createdAt.toISOString(),
  };
}

export async function POST(request: NextRequest) {
  let body: OrderRequestBody;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (!body.items || body.items.length === 0) {
    return Response.json({ error: "Cart is empty" }, { status: 400 });
  }

  const { shipping, payment } = body;
  if (!shipping?.fullName || !shipping?.email || !shipping?.address || !shipping?.city) {
    return Response.json({ error: "Missing shipping information" }, { status: 400 });
  }

  if (!payment?.cardNumber || !luhnCheck(payment.cardNumber)) {
    return Response.json({ error: "Invalid card number" }, { status: 400 });
  }

  const productIds = body.items.map((item) => item.productId);
  const rows = await db.select().from(products).where(inArray(products.id, productIds));

  if (rows.length === 0) {
    return Response.json({ error: "No matching products found" }, { status: 400 });
  }

  const productMap = new Map(rows.map((row) => [row.id, row]));

  const snapshot = body.items.map((item) => {
    const product = productMap.get(item.productId);
    if (!product) {
      throw new Error(`Product ${item.productId} not found`);
    }
    return {
      productId: product.id,
      slug: product.slug,
      title: product.title,
      image: product.images?.[0] ?? "",
      price: Number(product.price),
      quantity: Math.max(1, Math.min(item.quantity, product.stock)),
      color: item.color,
      size: item.size,
    };
  });

  const subtotal = snapshot.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totals = calculateTotals(subtotal, body.discountCode);
  const brand = detectCardBrand(payment.cardNumber);
  const last4 = maskCardNumber(payment.cardNumber);

  const [inserted] = await db
    .insert(orders)
    .values({
      orderNumber: generateOrderNumber(),
      email: shipping.email,
      fullName: shipping.fullName,
      phone: shipping.phone,
      address: shipping.address,
      city: shipping.city,
      state: shipping.state,
      zip: shipping.zip,
      country: shipping.country,
      items: snapshot,
      subtotal: totals.subtotal.toFixed(2),
      tax: totals.tax.toFixed(2),
      shippingCost: totals.shippingCost.toFixed(2),
      discount: totals.discount.toFixed(2),
      discountCode: body.discountCode ?? null,
      total: totals.total.toFixed(2),
      paymentBrand: brand,
      paymentLast4: last4,
      status: "paid",
    })
    .returning();

  return Response.json({ order: serializeOrder(inserted) }, { status: 201 });
}

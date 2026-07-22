import { db } from "@/db";
import { orders } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextRequest } from "next/server";
import type { OrderDetails } from "@/types";

export const dynamic = "force-dynamic";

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

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ orderNumber: string }> },
) {
  const { orderNumber } = await context.params;
  const [row] = await db.select().from(orders).where(eq(orders.orderNumber, orderNumber)).limit(1);

  if (!row) {
    return Response.json({ error: "Order not found" }, { status: 404 });
  }

  return Response.json({ order: serializeOrder(row) });
}

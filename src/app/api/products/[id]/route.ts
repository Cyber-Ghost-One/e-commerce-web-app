import { db } from "@/db";
import { products } from "@/db/schema";
import { serializeProduct } from "@/lib/serialize";
import { eq, ne, and } from "drizzle-orm";
import { NextRequest } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const isNumeric = /^\d+$/.test(id);

  const [row] = await db
    .select()
    .from(products)
    .where(isNumeric ? eq(products.id, Number(id)) : eq(products.slug, id))
    .limit(1);

  if (!row) {
    return Response.json({ error: "Product not found" }, { status: 404 });
  }

  const related = await db
    .select()
    .from(products)
    .where(and(eq(products.category, row.category), ne(products.id, row.id)))
    .limit(4);

  return Response.json({
    product: serializeProduct(row),
    related: related.map(serializeProduct),
  });
}

import { db } from "@/db";
import { products } from "@/db/schema";
import { sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  const rows = await db
    .selectDistinct({ category: products.category })
    .from(products)
    .orderBy(sql`${products.category} asc`);

  return Response.json({ categories: rows.map((r) => r.category) });
}

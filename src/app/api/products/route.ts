import { db } from "@/db";
import { products } from "@/db/schema";
import { serializeProduct } from "@/lib/serialize";
import { and, asc, desc, gte, ilike, lte, or, eq, SQL } from "drizzle-orm";
import { NextRequest } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search")?.trim();
  const category = searchParams.get("category")?.trim();
  const minPrice = searchParams.get("minPrice");
  const maxPrice = searchParams.get("maxPrice");
  const sort = searchParams.get("sort") ?? "newest";
  const featured = searchParams.get("featured");
  const limit = Number(searchParams.get("limit") ?? "60");

  const conditions: SQL[] = [];

  if (search) {
    const term = `%${search}%`;
    const searchCondition = or(
      ilike(products.title, term),
      ilike(products.description, term),
      ilike(products.category, term),
      ilike(products.brand, term),
    );
    if (searchCondition) conditions.push(searchCondition);
  }

  if (category && category !== "All") {
    conditions.push(eq(products.category, category));
  }

  if (minPrice) {
    conditions.push(gte(products.price, minPrice));
  }

  if (maxPrice) {
    conditions.push(lte(products.price, maxPrice));
  }

  if (featured === "true") {
    conditions.push(eq(products.isFeatured, true));
  }

  let orderBy;
  switch (sort) {
    case "price-asc":
      orderBy = asc(products.price);
      break;
    case "price-desc":
      orderBy = desc(products.price);
      break;
    case "popularity":
      orderBy = desc(products.popularity);
      break;
    case "newest":
    default:
      orderBy = desc(products.createdAt);
      break;
  }

  const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

  const rows = await db
    .select()
    .from(products)
    .where(whereClause)
    .orderBy(orderBy)
    .limit(Math.min(limit, 100));

  return Response.json({
    products: rows.map(serializeProduct),
    total: rows.length,
  });
}

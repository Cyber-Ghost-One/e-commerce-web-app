import type { products } from "@/db/schema";
import type { Product } from "@/types";

type ProductRow = typeof products.$inferSelect;

export function serializeProduct(row: ProductRow): Product {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    description: row.description,
    price: Number(row.price),
    compareAtPrice: row.compareAtPrice ? Number(row.compareAtPrice) : null,
    category: row.category,
    brand: row.brand,
    images: row.images ?? [],
    colors: row.colors ?? [],
    sizes: row.sizes ?? [],
    rating: Number(row.rating),
    reviewCount: row.reviewCount,
    stock: row.stock,
    popularity: row.popularity,
    isFeatured: row.isFeatured,
    isNew: row.isNew,
    createdAt: row.createdAt.toISOString(),
  };
}

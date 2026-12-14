import { CATEGORIES, CUSTOMER_REVIEWS, PRODUCTS } from "@/data/catalog";
import type { Category, CustomerReview, Product } from "@/types/store";

export interface ProductQueryOptions {
  category?: string;
  search?: string;
  sale?: boolean;
  isNew?: boolean;
  featured?: boolean;
  sort?: "popular" | "newest" | "price-asc" | "price-desc";
}

/**
 * Data-center query: list products with optional filtering and sorting.
 */
export function getAllProducts(options: ProductQueryOptions = {}): Product[] {
  let result = [...PRODUCTS];

  if (options.category && options.category !== "all") {
    result = result.filter((p) => p.categorySlug === options.category);
  }

  if (options.sale) {
    result = result.filter((p) => Boolean(p.isSale));
  }

  if (options.isNew) {
    result = result.filter((p) => Boolean(p.isNew));
  }

  if (options.featured) {
    result = result.filter((p) => Boolean(p.isFeatured));
  }

  if (options.search) {
    const q = options.search.trim().toLowerCase();
    if (q) {
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q)
      );
    }
  }

  switch (options.sort) {
    case "price-asc":
      result.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      result.sort((a, b) => b.price - a.price);
      break;
    case "popular":
      result.sort((a, b) => b.rating * b.reviewCount - a.rating * a.reviewCount);
      break;
    case "newest":
      result.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
      break;
    default:
      break;
  }

  return result;
}

/**
 * Data-center lookup: get a single product by its URL slug.
 */
export function getProductBySlug(slug: string): Product | null {
  return PRODUCTS.find((p) => p.slug === slug) ?? null;
}

/**
 * Data-center lookup: get all categories.
 */
export function getAllCategories(): Category[] {
  return CATEGORIES;
}

/**
 * Data-center query: get curated related products for a given product.
 * Prioritizes same category, then fills with featured/bestsellers.
 */
export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = PRODUCTS.filter(
    (p) => p.id !== product.id && p.categorySlug === product.categorySlug
  );
  const others = PRODUCTS.filter(
    (p) => p.id !== product.id && p.categorySlug !== product.categorySlug
  );

  return [...sameCategory, ...others].slice(0, limit);
}

/**
 * Data-center query: get reviews for a specific product slug, falling back
 * to general store reviews if none match directly.
 */
export function getReviewsForProduct(slug: string): CustomerReview[] {
  const direct = CUSTOMER_REVIEWS.filter((r) => r.productSlug === slug);
  if (direct.length > 0) return direct;
  return CUSTOMER_REVIEWS.slice(0, 2);
}

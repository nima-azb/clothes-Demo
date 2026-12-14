import { NextResponse } from "next/server";
import { getAllCategories, getAllProducts } from "@/lib/products";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const category = searchParams.get("category") ?? undefined;
  const search = searchParams.get("search") ?? undefined;
  const sale = searchParams.get("sale") === "true";
  const isNew = searchParams.get("new") === "true";
  const featured = searchParams.get("featured") === "true";
  const sortParam = searchParams.get("sort");
  const sort =
    sortParam === "popular" ||
    sortParam === "newest" ||
    sortParam === "price-asc" ||
    sortParam === "price-desc"
      ? sortParam
      : undefined;

  const products = getAllProducts({
    category,
    search,
    sale,
    isNew,
    featured,
    sort,
  });

  return NextResponse.json({
    total: products.length,
    categories: getAllCategories(),
    products,
  });
}

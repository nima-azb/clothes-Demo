import { NextResponse } from "next/server";
import {
  getProductBySlug,
  getRelatedProducts,
  getReviewsForProduct,
} from "@/lib/products";

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const product = getProductBySlug(slug);

  if (!product) {
    return NextResponse.json(
      { error: "محصول مورد نظر یافت نشد." },
      { status: 404 }
    );
  }

  return NextResponse.json({
    product,
    relatedProducts: getRelatedProducts(product, 4),
    reviews: getReviewsForProduct(slug),
  });
}

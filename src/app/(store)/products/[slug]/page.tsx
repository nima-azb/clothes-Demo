import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/design-system";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductInfoPanel } from "@/components/product/ProductInfoPanel";
import { ProductReviewsSection } from "@/components/product/ProductReviewsSection";
import { RelatedProductsSection } from "@/components/product/RelatedProductsSection";
import {
  getAllProducts,
  getProductBySlug,
  getRelatedProducts,
  getReviewsForProduct,
} from "@/lib/products";

export async function generateStaticParams() {
  return getAllProducts().map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "محصول یافت نشد | استور",
    };
  }

  return {
    title: `${product.title} | استور`,
    description: product.description,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product, 4);
  const reviews = getReviewsForProduct(slug);

  return (
    <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-14 sm:space-y-20">
      <Breadcrumb
        items={[
          { label: "خانه", href: "/" },
          { label: "فروشگاه", href: "/shop" },
          {
            label: product.categoryName,
            href: `/shop?category=${product.categorySlug}`,
          },
          { label: product.title },
        ]}
      />

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-6 xl:col-span-7">
          <ProductGallery
            title={product.title}
            images={product.gallery}
            isNew={product.isNew}
            isSale={product.isSale}
          />
        </div>

        <div className="lg:col-span-6 xl:col-span-5">
          <ProductInfoPanel product={product} />
        </div>
      </section>

      <ProductReviewsSection
        rating={product.rating}
        reviewCount={product.reviewCount}
        reviews={reviews}
      />

      <RelatedProductsSection products={relatedProducts} />
    </main>
  );
}

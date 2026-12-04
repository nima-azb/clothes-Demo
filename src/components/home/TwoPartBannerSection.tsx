import Link from "next/link";

const BANNERS = [
  {
    id: "outerwear",
    alt: "کالکشن کت و پالتو",
    imageSrc: "/images/products/editorial-camel.jpg",
    href: "/shop?category=jackets-outerwear",
  },
  {
    id: "essentials",
    alt: "کالکشن استایل روزمره",
    imageSrc: "/images/products/green-hoodie.jpg",
    href: "/shop?category=hoodies-sweatshirts",
  },
];

/**
 * 7. Two-Part Split Banner Section (image-only, no text overlay)
 */
export function TwoPartBannerSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {BANNERS.map((banner) => (
          <Link
            key={banner.id}
            href={banner.href}
            aria-label={banner.alt}
            className="group relative aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden border border-border bg-surface-muted block"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={banner.imageSrc}
              alt={banner.alt}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </Link>
        ))}
      </div>
    </section>
  );
}

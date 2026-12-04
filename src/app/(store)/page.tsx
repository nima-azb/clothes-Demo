import { ShowcaseHeroSection } from "@/components/home/ShowcaseHeroSection";
import { CategoryGridSection } from "@/components/home/CategoryGridSection";
import { SpecialSalesSection } from "@/components/home/SpecialSalesSection";
import { EditorialNewArrivalsSection } from "@/components/home/EditorialNewArrivalsSection";
import { HeroSection } from "@/components/home/HeroSection";
import { NewDropsSection } from "@/components/home/NewDropsSection";
import { TwoPartBannerSection } from "@/components/home/TwoPartBannerSection";
import { ShirtsCarouselSection } from "@/components/home/ShirtsCarouselSection";
import { BestSellersSection } from "@/components/home/BestSellersSection";
import { OfferBannerSection } from "@/components/home/OfferBannerSection";
import { ShoesCarouselSection } from "@/components/home/ShoesCarouselSection";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { FaqSection } from "@/components/home/FaqSection";

export default function HomePage() {
  return (
    <main id="main-content">
      <ShowcaseHeroSection />
      <CategoryGridSection />
      <SpecialSalesSection />
      <EditorialNewArrivalsSection />
      <HeroSection />
      <NewDropsSection />
      <TwoPartBannerSection />
      <ShirtsCarouselSection />
      <BestSellersSection />
      <OfferBannerSection />
      <ShoesCarouselSection />
      <ReviewsSection />
      <FaqSection />
    </main>
  );
}

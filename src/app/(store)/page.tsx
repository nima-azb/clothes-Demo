import { HeroSection } from "@/components/home/HeroSection";
import { ShowcaseHeroSection } from "@/components/home/ShowcaseHeroSection";
import {
  BestSellersSection,
  CategoryGridSection,
  CloserLookSection,
  DiscoverPromoSection,
  EditorialNewArrivalsSection,
  NewDropsSection,
  OfferBannerSection,
  PillarsSection,
  ReviewsSection,
  SpotlightSection,
} from "@/components/home/HomeSections";

export default function HomePage() {
  return (
    <main id="main-content">
      <ShowcaseHeroSection />
      <HeroSection />
      <PillarsSection />
      <EditorialNewArrivalsSection />
      <CategoryGridSection />
      <NewDropsSection />
      <OfferBannerSection />
      <BestSellersSection />
      <SpotlightSection />
      <CloserLookSection />
      <ReviewsSection />
      <DiscoverPromoSection />
    </main>
  );
}

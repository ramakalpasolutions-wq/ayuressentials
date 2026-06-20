import HeroSection from '@/sections/HeroSection';
import WhyAarshadhaatu from '@/sections/WhyAarshadhaatu';
import FeaturedProducts from '@/sections/FeaturedProducts';
import ProductCategories from '@/sections/ProductCategories';
import AyurvedicJourney from '@/sections/AyurvedicJourney';
import TestimonialsSection from '@/sections/TestimonialsSection';
import StatsSection from '@/sections/StatsSection';
import WellnessBlog from '@/sections/WellnessBlog';
import NewsletterSection from '@/sections/NewsletterSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <WhyAarshadhaatu />
      <FeaturedProducts />
      <ProductCategories />
      <StatsSection />
      <AyurvedicJourney />
      <TestimonialsSection />
      <WellnessBlog />
      <NewsletterSection />
    </>
  );
}

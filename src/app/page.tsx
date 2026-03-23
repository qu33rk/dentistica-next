import { HeroSection } from "@/components/sections/hero";
import { ServicesSection } from "@/components/sections/services";
import { AboutSection } from "@/components/sections/about";
import { ProcessSection } from "@/components/sections/process";
import { GallerySection } from "@/components/sections/gallery";
import { CTABannerSection } from "@/components/sections/cta-banner";
import { StorySection } from "@/components/sections/story";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { ContactMapSection } from "@/components/sections/contact-map";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <ProcessSection />
      <GallerySection />
      <CTABannerSection />
      <StorySection />
      <TestimonialsSection />
      <ContactMapSection />
    </>
  );
}

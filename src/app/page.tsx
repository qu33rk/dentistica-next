import dynamic from "next/dynamic";
import { HeroSection } from "@/components/sections/hero";

const ServicesSection = dynamic(() => import("@/components/sections/services").then(m => m.ServicesSection));
const AboutSection = dynamic(() => import("@/components/sections/about").then(m => m.AboutSection));
const ProcessSection = dynamic(() => import("@/components/sections/process").then(m => m.ProcessSection));
const GallerySection = dynamic(() => import("@/components/sections/gallery").then(m => m.GallerySection));
const CTABannerSection = dynamic(() => import("@/components/sections/cta-banner").then(m => m.CTABannerSection));
const StorySection = dynamic(() => import("@/components/sections/story").then(m => m.StorySection));
const TestimonialsSection = dynamic(() => import("@/components/sections/testimonials").then(m => m.TestimonialsSection));
const ContactMapSection = dynamic(() => import("@/components/sections/contact-map").then(m => m.ContactMapSection));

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

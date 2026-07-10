import { Hero } from "@/components/landing/hero";
import { AboutSummary } from "@/components/landing/about-summary";
import { PrincipalMessage } from "@/components/landing/principal-message";
import { VisionMission } from "@/components/landing/vision-mission";
import { Features } from "@/components/landing/features";
import { AdmissionInfo } from "@/components/landing/admission-info";
import { NewsEvents } from "@/components/landing/news-events";
import { Testimonials } from "@/components/landing/testimonials";
import { CTASection } from "@/components/landing/cta-section";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSummary />
      <PrincipalMessage />
      <VisionMission />
      <Features />
      <AdmissionInfo />
      <NewsEvents />
      <Testimonials />
      <CTASection />
    </>
  );
}

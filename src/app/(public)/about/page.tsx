import { AboutSummary } from "@/components/landing/about-summary";
import { PrincipalMessage } from "@/components/landing/principal-message";
import { VisionMission } from "@/components/landing/vision-mission";

export default function AboutPage() {
  return (
    <>
      <div className="bg-gradient-to-r from-blue-600 to-indigo-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
          <p className="text-blue-100 text-lg">Learn more about our school and values</p>
        </div>
      </div>
      <AboutSummary />
      <PrincipalMessage />
      <VisionMission />
    </>
  );
}

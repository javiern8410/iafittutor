import dynamic from "next/dynamic";
import { HeroSection } from "@/components/landing/HeroSection";
import { ProblemSection } from "@/components/landing/ProblemSection";
import { SolutionSection } from "@/components/landing/SolutionSection";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { PricingSection } from "@/components/landing/PricingSection";
import { Footer } from "@/components/landing/Footer";

const Navbar = dynamic(() => import("@/components/landing/Navbar").then((m) => m.Navbar), {
  ssr: true,
});

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen font-sans selection:bg-[#FFA32A]/30 bg-white overflow-x-hidden">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
        <HowItWorksSection />
        <PricingSection />
      </main>
      <Footer />

      {/* Fallback CSS for animation injected dynamically */}
      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}} />
    </div>
  );
}

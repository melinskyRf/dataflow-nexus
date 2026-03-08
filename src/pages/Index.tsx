import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import TechnologiesSection from "@/components/TechnologiesSection";
import SecuritySection from "@/components/SecuritySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import PricingSection from "@/components/PricingSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <HeroSection />
      {/* Extra space for overlapping dashboard */}
      <div className="pt-40 md:pt-56">
        {/* Social proof */}
        <div className="text-center pb-16">
          <p className="text-xs text-muted-foreground mb-5 uppercase tracking-wider">Usado por equipes de engenharia em</p>
          <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-4 text-muted-foreground/30">
            {["Vercel", "Stripe", "Linear", "Notion", "Figma", "GitLab"].map((name) => (
              <span key={name} className="text-lg font-semibold tracking-tight">{name}</span>
            ))}
          </div>
        </div>
        <FeaturesSection />
        <HowItWorksSection />
        <TechnologiesSection />
        <SecuritySection />
        <TestimonialsSection />
        <PricingSection />
        <CTASection />
      </div>
      <Footer />
    </div>
  );
};

export default Index;

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import DemoPreviewSection from "@/components/DemoPreviewSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import TechnologiesSection from "@/components/TechnologiesSection";
import SecuritySection from "@/components/SecuritySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import PricingSection from "@/components/PricingSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const SocialProof = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      className="text-center pb-16"
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <p className="text-xs text-muted-foreground mb-5 uppercase tracking-wider">Usado por equipes de engenharia em</p>
      <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-4 text-muted-foreground/25">
        {["Vercel", "Stripe", "Linear", "Notion", "Figma", "GitLab"].map((name, i) => (
          <motion.span
            key={name}
            className="text-lg font-semibold tracking-tight"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.4, delay: i * 0.08 }}
          >
            {name}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
};

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <HeroSection />
      <div className="pt-40 md:pt-56">
        <SocialProof />
        <FeaturesSection />
        <DemoPreviewSection />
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

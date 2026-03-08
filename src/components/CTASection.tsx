import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Calendar } from "lucide-react";

const CTASection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-32 relative" ref={ref}>
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-neon-blue/10 rounded-full blur-[150px]" />
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="glass-card p-12 md:p-20 text-center max-w-4xl mx-auto neon-glow"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Start Managing Your Databases{" "}
            <span className="neon-gradient-text">Smarter Today</span>
          </h2>
          <p className="text-muted-foreground mb-10 max-w-xl mx-auto">
            Join thousands of developers and teams who trust DataFlow for their database management needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="inline-flex items-center gap-2 px-8 py-4 rounded-lg font-semibold text-primary-foreground transition-all duration-300 hover:scale-105 neon-glow" style={{ backgroundImage: 'var(--gradient-neon)' }}>
              Start Free Trial
              <ArrowRight className="w-5 h-5" />
            </button>
            <button className="inline-flex items-center gap-2 px-8 py-4 rounded-lg font-semibold glass-card text-foreground hover:border-neon-blue/40 transition-all duration-300 hover:scale-105">
              <Calendar className="w-5 h-5 text-neon-cyan" />
              Book a Demo
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;

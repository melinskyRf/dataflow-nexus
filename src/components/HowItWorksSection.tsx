import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link2, BarChart3, Gauge } from "lucide-react";

const steps = [
  {
    icon: Link2,
    step: "01",
    title: "Connect Your Databases",
    description: "Securely connect all your databases in minutes with encrypted connections and auto-discovery.",
    color: "text-neon-blue",
  },
  {
    icon: BarChart3,
    step: "02",
    title: "Analyze Queries & Performance",
    description: "Get deep insights into query execution, resource usage, and bottlenecks across all databases.",
    color: "text-neon-cyan",
  },
  {
    icon: Gauge,
    step: "03",
    title: "Optimize & Monitor",
    description: "Apply AI-powered recommendations and set up real-time alerts to keep everything running smoothly.",
    color: "text-neon-purple",
  },
];

const HowItWorksSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-32 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-sm font-mono text-neon-cyan tracking-wider uppercase">How it works</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">
            Up and Running in{" "}
            <span className="neon-gradient-text">Three Steps</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-24 left-[20%] right-[20%] h-px bg-gradient-to-r from-neon-blue via-neon-cyan to-neon-purple opacity-30" />
          
          {steps.map((step, i) => (
            <motion.div
              key={step.step}
              className="text-center relative"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.2 }}
            >
              <div className="relative inline-flex items-center justify-center w-20 h-20 rounded-2xl glass-card mb-6">
                <step.icon className={`w-8 h-8 ${step.color}`} />
                <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-muted flex items-center justify-center text-xs font-mono font-bold text-neon-blue">
                  {step.step}
                </span>
              </div>
              <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-xs mx-auto">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;

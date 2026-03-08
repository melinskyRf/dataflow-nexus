import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const steps = [
  {
    step: "1",
    title: "Connect your databases",
    description: "Add your database credentials through our secure connection wizard. We support all major database engines out of the box.",
  },
  {
    step: "2",
    title: "Analyze performance",
    description: "DataFlow automatically profiles your queries, tracks slow operations, and identifies bottlenecks across your infrastructure.",
  },
  {
    step: "3",
    title: "Optimize & monitor",
    description: "Apply AI-driven recommendations, set up alerts, and keep your databases running at peak performance around the clock.",
  },
];

const HowItWorksSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="section-padding border-t border-border" ref={ref} id="how-it-works">
      <div className="container mx-auto px-6">
        <motion.div
          className="max-w-xl mb-14"
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
        >
          <p className="text-xs font-medium text-brand uppercase tracking-wider mb-2">How it works</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            From setup to insights in minutes.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <div className="text-4xl font-bold text-border mb-4 font-mono">{s.step}</div>
              <h3 className="text-base font-semibold text-foreground mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;

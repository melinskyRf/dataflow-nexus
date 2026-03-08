import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Check, ArrowRight } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "$0",
    period: "forever",
    description: "Perfect for personal projects and learning.",
    features: [
      "Up to 3 database connections",
      "Basic query analytics",
      "Community support",
      "7-day data retention",
    ],
    cta: "Get Started Free",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$49",
    period: "/month",
    description: "For teams that need advanced monitoring and insights.",
    features: [
      "Unlimited connections",
      "AI-powered query optimization",
      "Advanced analytics & alerts",
      "30-day data retention",
      "Priority support",
      "Team collaboration",
    ],
    cta: "Start Free Trial",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For organizations with compliance and scale requirements.",
    features: [
      "Everything in Pro",
      "SSO & SAML",
      "Unlimited data retention",
      "Dedicated support engineer",
      "Custom SLAs",
      "On-premise deployment",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
];

const PricingSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-32 relative" ref={ref}>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon-purple/5 rounded-full blur-[200px]" />
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-sm font-mono text-neon-cyan tracking-wider uppercase">Pricing</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">
            Simple, Transparent{" "}
            <span className="neon-gradient-text">Pricing</span>
          </h2>
          <p className="text-muted-foreground">Start free, scale as you grow.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              className={`rounded-xl p-8 relative transition-all duration-300 hover:scale-[1.02] ${
                plan.highlighted
                  ? "border-2 border-neon-blue/50 bg-surface-elevated neon-glow"
                  : "glass-card"
              }`}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-semibold text-primary-foreground" style={{ backgroundImage: 'var(--gradient-neon)' }}>
                  Most Popular
                </div>
              )}
              <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
              <div className="mb-4">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-muted-foreground text-sm">{plan.period}</span>
              </div>
              <p className="text-sm text-muted-foreground mb-6">{plan.description}</p>
              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-neon-cyan shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-3 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-300 ${
                  plan.highlighted
                    ? "text-primary-foreground hover:opacity-90"
                    : "glass-card hover:border-neon-blue/40 text-foreground"
                }`}
                style={plan.highlighted ? { backgroundImage: 'var(--gradient-neon)' } : {}}
              >
                {plan.cta}
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;

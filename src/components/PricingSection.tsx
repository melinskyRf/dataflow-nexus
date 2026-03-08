import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "$0",
    period: "/month",
    description: "For personal projects and learning.",
    features: ["3 database connections", "Basic query analytics", "7-day data retention", "Community support"],
    cta: "Get started free",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$49",
    period: "/month",
    description: "For teams that need full visibility.",
    features: ["Unlimited connections", "AI query optimization", "30-day data retention", "Advanced alerts", "Team collaboration", "Priority support"],
    cta: "Start free trial",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For organizations with scale and compliance needs.",
    features: ["Everything in Pro", "SSO & SAML", "Unlimited retention", "Dedicated engineer", "Custom SLAs", "On-premise option"],
    cta: "Contact sales",
    highlighted: false,
  },
];

const PricingSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="section-padding border-t border-border" ref={ref} id="pricing">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center max-w-xl mx-auto mb-14"
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
        >
          <p className="text-xs font-medium text-brand uppercase tracking-wider mb-2">Pricing</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-3">
            Simple, predictable pricing.
          </h2>
          <p className="text-muted-foreground text-sm">Start free. Upgrade when you're ready.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-px bg-border rounded-xl overflow-hidden border border-border max-w-4xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              className={`p-6 ${plan.highlighted ? 'bg-foreground text-background' : 'bg-background'}`}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.3, delay: i * 0.08 }}
            >
              {plan.highlighted && (
                <div className="text-[10px] font-medium uppercase tracking-wider text-background/60 mb-3">Most popular</div>
              )}
              <h3 className="text-base font-semibold mb-1">{plan.name}</h3>
              <div className="flex items-baseline gap-0.5 mb-2">
                <span className="text-3xl font-bold">{plan.price}</span>
                <span className={`text-sm ${plan.highlighted ? 'text-background/50' : 'text-muted-foreground'}`}>{plan.period}</span>
              </div>
              <p className={`text-sm mb-5 ${plan.highlighted ? 'text-background/60' : 'text-muted-foreground'}`}>{plan.description}</p>

              <ul className="space-y-2 mb-6">
                {plan.features.map((f) => (
                  <li key={f} className={`flex items-center gap-2 text-sm ${plan.highlighted ? 'text-background/80' : 'text-muted-foreground'}`}>
                    <Check className={`w-3.5 h-3.5 shrink-0 ${plan.highlighted ? 'text-background/60' : 'text-muted-foreground'}`} />
                    {f}
                  </li>
                ))}
              </ul>

              <button className={`w-full py-2 rounded-md text-sm font-medium transition-colors ${
                plan.highlighted
                  ? 'bg-background text-foreground hover:bg-background/90'
                  : 'border border-border hover:bg-secondary'
              }`}>
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;

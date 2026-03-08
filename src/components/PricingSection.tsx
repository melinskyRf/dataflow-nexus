import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "Grátis",
    period: "",
    description: "Para projetos pessoais e aprendizado.",
    features: ["3 conexões de banco", "Analytics básico", "Retenção de 7 dias", "Suporte da comunidade"],
    cta: "Começar grátis",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "R$199",
    period: "/mês",
    description: "Para equipes que precisam de visibilidade total.",
    features: ["Conexões ilimitadas", "Otimização com IA", "Retenção de 30 dias", "Alertas avançados", "Colaboração", "Suporte prioritário"],
    cta: "Iniciar teste grátis",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Sob consulta",
    period: "",
    description: "Para organizações com necessidades de escala.",
    features: ["Tudo do Pro", "SSO & SAML", "Retenção ilimitada", "Engenheiro dedicado", "SLAs customizados", "Deploy on-premise"],
    cta: "Falar com vendas",
    highlighted: false,
  },
];

const PricingSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="section-padding" ref={ref} id="pricing">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center max-w-xl mx-auto mb-14"
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
        >
          <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-2">Planos</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-3">
            Preço simples e transparente.
          </h2>
          <p className="text-muted-foreground text-sm">Comece grátis. Escale quando precisar.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              className={`rounded-xl p-6 border transition-shadow hover:shadow-md ${
                plan.highlighted
                  ? 'bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/10'
                  : 'bg-card border-border'
              }`}
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.3, delay: i * 0.08 }}
            >
              {plan.highlighted && (
                <div className="text-[10px] font-semibold uppercase tracking-wider text-primary-foreground/70 mb-3">Mais popular</div>
              )}
              <h3 className="text-base font-semibold mb-1">{plan.name}</h3>
              <div className="flex items-baseline gap-0.5 mb-2">
                <span className="text-3xl font-bold">{plan.price}</span>
                <span className={`text-sm ${plan.highlighted ? 'text-primary-foreground/60' : 'text-muted-foreground'}`}>{plan.period}</span>
              </div>
              <p className={`text-sm mb-5 ${plan.highlighted ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>{plan.description}</p>

              <ul className="space-y-2 mb-6">
                {plan.features.map((f) => (
                  <li key={f} className={`flex items-center gap-2 text-sm ${plan.highlighted ? 'text-primary-foreground/85' : 'text-muted-foreground'}`}>
                    <Check className={`w-3.5 h-3.5 shrink-0 ${plan.highlighted ? 'text-primary-foreground/60' : 'text-primary/60'}`} />
                    {f}
                  </li>
                ))}
              </ul>

              <button className={`w-full py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                plan.highlighted
                  ? 'bg-primary-foreground text-primary hover:opacity-90'
                  : 'bg-primary text-primary-foreground hover:opacity-90'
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

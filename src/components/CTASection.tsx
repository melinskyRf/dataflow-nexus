import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";

const CTASection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="section-padding border-t border-border" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          className="max-w-2xl mx-auto text-center"
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
            Comece a gerenciar seus bancos de dados de forma mais inteligente.
          </h2>
          <p className="text-muted-foreground mb-8">
            Junte-se a milhares de equipes que usam o DataFlow para monitorar, otimizar e escalar sua infraestrutura de dados.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="#" className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
              Comece grátis agora
              <ArrowRight className="w-4 h-4" />
            </a>
            <a href="#" className="inline-flex items-center justify-center gap-2 border border-border bg-card text-foreground px-6 py-3 rounded-lg text-sm font-medium hover:bg-secondary transition-colors">
              Agendar demonstração
            </a>
          </div>
          <p className="text-xs text-muted-foreground mt-3">Sem cartão de crédito necessário</p>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;

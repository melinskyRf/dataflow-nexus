import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";

const CTASection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="section-padding" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          className="card-elevated p-10 md:p-16 text-center max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
            Comece a gerenciar seus bancos de forma mais inteligente.
          </h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Junte-se a milhares de equipes que usam o DataFlow para monitorar, otimizar e escalar sua infraestrutura.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="#" className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-7 py-3 rounded-lg text-sm font-semibold hover:opacity-90 transition-all duration-300 hover:translate-y-[-1px] shadow-md shadow-primary/15">
              Comece grátis
              <ArrowRight className="w-4 h-4" />
            </a>
            <a href="#" className="inline-flex items-center justify-center gap-2 border border-border/60 text-foreground px-7 py-3 rounded-lg text-sm font-semibold hover:bg-secondary transition-all duration-300 hover:translate-y-[-1px]">
              Agendar demonstração
            </a>
          </div>
          <p className="text-xs text-muted-foreground mt-4">Sem cartão de crédito necessário</p>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;

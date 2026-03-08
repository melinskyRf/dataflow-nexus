import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import aiWorkflowImg from "@/assets/ai-workflow.jpg";

const steps = [
  {
    step: "01",
    title: "Conecte seus bancos de dados",
    description: "Adicione suas credenciais de forma segura. Suportamos PostgreSQL, MySQL, MongoDB, MariaDB, SQLite e SQL Server.",
  },
  {
    step: "02",
    title: "A IA analisa automaticamente",
    description: "Nossa inteligência artificial identifica queries lentas, gargalos e padrões de uso em tempo real.",
  },
  {
    step: "03",
    title: "Otimize e monitore",
    description: "Receba sugestões de índices, alertas automáticos e recomendações de otimização contínuas.",
  },
];

const HowItWorksSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="section-padding" ref={ref} id="how-it-works">
      <div className="container mx-auto px-6">
        <motion.div
          className="max-w-xl mb-12"
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
        >
          <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-2">Como funciona</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-3">
            Da configuração aos insights em minutos.
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Três passos simples para ter visibilidade total sobre seus bancos de dados.
          </p>
        </motion.div>

        {/* AI Workflow Image */}
        <motion.div
          className="mb-14 card-elevated overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <img src={aiWorkflowImg} alt="Fluxo de trabalho da IA" className="w-full h-auto block" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((s, i) => (
            <motion.div
              key={s.step}
              className="relative"
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
            >
              <div className="text-3xl font-bold text-primary/20 mb-3 font-mono">{s.step}</div>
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

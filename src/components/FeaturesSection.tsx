import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Activity, Zap, Database, Brain, GitBranch, Shield } from "lucide-react";

const features = [
  {
    icon: Activity,
    title: "Monitoramento em tempo real",
    description: "Dashboards ao vivo com throughput de queries, pools de conexão e uso de recursos em todos os seus bancos.",
  },
  {
    icon: Zap,
    title: "Análise de queries",
    description: "Identifique consultas lentas, revise planos de execução e receba sugestões de otimização automaticamente.",
  },
  {
    icon: Database,
    title: "Suporte multi-banco",
    description: "Conecte PostgreSQL, MySQL, MongoDB, MariaDB, SQLite e SQL Server — tudo numa única interface.",
  },
  {
    icon: Brain,
    title: "Insights com IA",
    description: "Recomendações de índices, detecção de anomalias e geração de queries em linguagem natural.",
  },
  {
    icon: GitBranch,
    title: "Explorador de schema",
    description: "Visualize relacionamentos entre tabelas, acompanhe mudanças e gere scripts de migração.",
  },
  {
    icon: Shield,
    title: "Backups automáticos",
    description: "Agende backups com um clique. Restaure qualquer banco para qualquer estado anterior em segundos.",
  },
];

const FeaturesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="section-padding" ref={ref} id="features">
      <div className="container mx-auto px-6">
        <motion.div
          className="max-w-xl mb-12"
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
        >
          <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-2">Funcionalidades</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-3">
            Tudo que você precisa para gerenciar seus dados.
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Ferramentas criadas para desenvolvedores e DBAs que precisam de clareza, velocidade e controle.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              className="card-elevated p-6 hover:shadow-md transition-shadow group"
              initial={{ opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.3, delay: i * 0.06 }}
            >
              <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/15 transition-colors">
                <feature.icon className="w-[18px] h-[18px] text-primary" />
              </div>
              <h3 className="text-sm font-semibold text-foreground mb-1.5">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;

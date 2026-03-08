import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Activity, Zap, Database, Brain, GitBranch, Shield } from "lucide-react";

const features = [
  {
    icon: Activity,
    title: "Monitoramento em tempo real",
    description: "Dashboards ao vivo com throughput de queries, pools de conexão, replication lag e uso de recursos em todos os seus bancos.",
  },
  {
    icon: Zap,
    title: "Análise de queries",
    description: "Identifique consultas lentas, revise planos de execução e receba sugestões de otimização de forma automática.",
  },
  {
    icon: Database,
    title: "Suporte multi-banco",
    description: "Conecte PostgreSQL, MySQL, MongoDB, MariaDB, SQLite e SQL Server — tudo em uma única interface.",
  },
  {
    icon: Brain,
    title: "Insights com IA",
    description: "Recomendações inteligentes de índices, detecção de anomalias e geração de queries em linguagem natural.",
  },
  {
    icon: GitBranch,
    title: "Explorador de schema",
    description: "Visualize relacionamentos entre tabelas, acompanhe mudanças no schema e gere scripts de migração.",
  },
  {
    icon: Shield,
    title: "Backups automáticos",
    description: "Agende backups point-in-time com um clique. Restaure qualquer banco para qualquer estado anterior em segundos.",
  },
];

const FeaturesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="section-padding border-t border-border" ref={ref} id="features">
      <div className="container mx-auto px-6">
        <motion.div
          className="max-w-xl mb-14"
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
        >
          <p className="text-xs font-medium text-brand uppercase tracking-wider mb-2">Funcionalidades</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-3">
            Tudo que você precisa para gerenciar seus dados.
          </h2>
          <p className="text-muted-foreground">
            Ferramentas criadas para desenvolvedores e DBAs que precisam de clareza, velocidade e controle.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border rounded-xl overflow-hidden border border-border">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              className="bg-card p-6 hover:bg-surface-subtle transition-colors group"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.3, delay: i * 0.06 }}
            >
              <feature.icon className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors mb-4" />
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

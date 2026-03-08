import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Activity, Zap, Database, Brain, GitBranch, Shield } from "lucide-react";

const features = [
  {
    icon: Activity,
    title: "Real-time monitoring",
    description: "Live dashboards for query throughput, connection pools, replication lag, and resource usage across all your databases.",
  },
  {
    icon: Zap,
    title: "Query analysis",
    description: "Identify slow queries, review execution plans, and get actionable optimization suggestions automatically.",
  },
  {
    icon: Database,
    title: "Multi-database support",
    description: "Connect PostgreSQL, MySQL, MongoDB, MariaDB, SQLite, and SQL Server — all from a single interface.",
  },
  {
    icon: Brain,
    title: "AI-powered insights",
    description: "Get intelligent index recommendations, anomaly detection, and natural language query generation.",
  },
  {
    icon: GitBranch,
    title: "Schema explorer",
    description: "Visualize table relationships, track schema changes over time, and generate migration scripts.",
  },
  {
    icon: Shield,
    title: "Automated backups",
    description: "Schedule point-in-time backups with one click. Restore any database to any previous state in seconds.",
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
          <p className="text-xs font-medium text-brand uppercase tracking-wider mb-2">Features</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-3">
            Everything you need to manage your data.
          </h2>
          <p className="text-muted-foreground">
            Built for developers and DBAs who want clarity, speed, and control over their database infrastructure.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border rounded-xl overflow-hidden border border-border">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              className="bg-background p-6 hover:bg-surface-subtle transition-colors group"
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

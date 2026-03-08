import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Activity, Zap, Database, Brain, GitBranch, Shield
} from "lucide-react";

const features = [
  {
    icon: Activity,
    title: "Real-time Monitoring",
    description: "Track database health, connections, and query throughput with live dashboards.",
    color: "text-neon-blue",
    borderColor: "hover:border-neon-blue/40",
  },
  {
    icon: Zap,
    title: "Query Performance",
    description: "Identify slow queries, analyze execution plans, and optimize performance.",
    color: "text-neon-cyan",
    borderColor: "hover:border-neon-cyan/40",
  },
  {
    icon: Database,
    title: "Multi-Database Support",
    description: "Connect MySQL, PostgreSQL, MongoDB, and more from a single interface.",
    color: "text-neon-purple",
    borderColor: "hover:border-neon-purple/40",
  },
  {
    icon: Brain,
    title: "AI-Powered Insights",
    description: "Get intelligent SQL suggestions, anomaly detection, and auto-optimization.",
    color: "text-neon-blue",
    borderColor: "hover:border-neon-blue/40",
  },
  {
    icon: GitBranch,
    title: "Visual Schema Explorer",
    description: "Navigate and edit your database schema with an interactive visual editor.",
    color: "text-neon-cyan",
    borderColor: "hover:border-neon-cyan/40",
  },
  {
    icon: Shield,
    title: "Automated Backups",
    description: "Schedule automated backups with point-in-time recovery and encryption.",
    color: "text-neon-purple",
    borderColor: "hover:border-neon-purple/40",
  },
];

const FeaturesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-32 relative" ref={ref}>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-neon-purple/5 rounded-full blur-[150px]" />
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-sm font-mono text-neon-cyan tracking-wider uppercase">Features</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">
            Everything You Need to{" "}
            <span className="neon-gradient-text">Master Your Data</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Powerful tools designed for developers and DBAs who demand performance and reliability.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              className={`glass-card-hover p-6 group cursor-default ${feature.borderColor}`}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className={`w-12 h-12 rounded-lg bg-muted/50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className={`w-6 h-6 ${feature.color}`} />
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;

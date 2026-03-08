import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const databases = [
  { name: "PostgreSQL", abbr: "PG" },
  { name: "MySQL", abbr: "My" },
  { name: "MongoDB", abbr: "Mo" },
  { name: "MariaDB", abbr: "Ma" },
  { name: "SQLite", abbr: "SL" },
  { name: "SQL Server", abbr: "SS" },
];

const TechnologiesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="section-padding border-t border-border bg-surface-subtle" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center max-w-xl mx-auto mb-12"
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
        >
          <p className="text-xs font-medium text-brand uppercase tracking-wider mb-2">Integrations</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-3">
            Works with every database you use.
          </h2>
          <p className="text-muted-foreground text-sm">
            First-class connectors for all major engines. More added every month.
          </p>
        </motion.div>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-4 max-w-2xl mx-auto">
          {databases.map((db, i) => (
            <motion.div
              key={db.name}
              className="flex flex-col items-center gap-2 p-4 rounded-lg border border-border bg-background hover:shadow-sm transition-shadow"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.3, delay: i * 0.05 }}
            >
              <div className="w-10 h-10 rounded-md bg-secondary flex items-center justify-center">
                <span className="text-sm font-semibold font-mono text-foreground">{db.abbr}</span>
              </div>
              <span className="text-[11px] text-muted-foreground text-center leading-tight">{db.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechnologiesSection;

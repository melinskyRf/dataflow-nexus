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
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center max-w-xl mx-auto mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-2">Integrações</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-3">
            Compatível com os bancos que você já usa.
          </h2>
          <p className="text-muted-foreground text-sm">
            Conectores nativos para os principais engines. Novos sendo adicionados todo mês.
          </p>
        </motion.div>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-3 max-w-2xl mx-auto">
          {databases.map((db, i) => (
            <motion.div
              key={db.name}
              className="card-elevated flex flex-col items-center gap-2 p-5 hover:shadow-md hover:border-primary/20 transition-all duration-300 group"
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: i * 0.06, ease: "easeOut" }}
            >
              <div className="w-10 h-10 rounded-lg bg-primary/8 flex items-center justify-center group-hover:bg-primary/12 transition-colors duration-300">
                <span className="text-sm font-bold font-mono text-primary">{db.abbr}</span>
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

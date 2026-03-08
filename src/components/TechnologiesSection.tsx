import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const techs = [
  { name: "MySQL", color: "#00758f" },
  { name: "PostgreSQL", color: "#336791" },
  { name: "MongoDB", color: "#47A248" },
  { name: "MariaDB", color: "#003545" },
  { name: "SQLite", color: "#003B57" },
  { name: "SQL Server", color: "#CC2927" },
];

const TechnologiesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-32 relative" ref={ref}>
      <div className="absolute inset-0 dot-pattern opacity-20" />
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-sm font-mono text-neon-cyan tracking-wider uppercase">Integrations</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">
            Works With Your{" "}
            <span className="neon-gradient-text">Favorite Databases</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            First-class support for all major database engines with more being added regularly.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {techs.map((tech, i) => (
            <motion.div
              key={tech.name}
              className="glass-card-hover p-6 text-center group cursor-default"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <div className="w-14 h-14 rounded-xl bg-muted/50 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300">
                <span className="text-2xl font-bold font-mono" style={{ color: tech.color }}>
                  {tech.name.slice(0, 2)}
                </span>
              </div>
              <span className="text-sm font-medium">{tech.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechnologiesSection;

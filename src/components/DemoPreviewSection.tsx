import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import demoPreview from "@/assets/demo-preview.png";

const DemoPreviewSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding" ref={ref} id="demo">
      <div className="container mx-auto px-6">
        <motion.div
          className="max-w-xl mb-10"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-2">Demo interativa</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-3">
            Explore o painel sem criar conta.
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Navegue pelo dashboard com dados simulados e veja como o DataFlow funciona na prática.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
        >
          <Link to="/demo" className="group block relative">
            <div className="card-elevated overflow-hidden shadow-xl shadow-foreground/5 transition-all duration-300 group-hover:shadow-2xl group-hover:shadow-primary/10 group-hover:border-primary/30">
              {/* Window chrome */}
              <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border/60 bg-surface-subtle">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-destructive/40" />
                  <div className="w-2.5 h-2.5 rounded-full bg-warning/40" />
                  <div className="w-2.5 h-2.5 rounded-full bg-success/40" />
                </div>
                <span className="text-[11px] text-muted-foreground font-mono ml-2">app.dataflow.io — Dashboard</span>
                <div className="ml-auto">
                  <span className="text-[10px] text-muted-foreground bg-secondary px-2 py-0.5 rounded font-mono">DEMO</span>
                </div>
              </div>
              <div className="relative">
                <img src={demoPreview} alt="Preview do dashboard DataFlow" className="w-full h-auto block" />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/5 transition-colors duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-y-0 translate-y-2">
                    <span className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg text-sm font-semibold shadow-lg shadow-primary/20">
                      Explorar demo
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        </motion.div>

        <motion.p
          className="text-center text-xs text-muted-foreground mt-5"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          Dados simulados para demonstração · Clique para explorar o painel completo
        </motion.p>
      </div>
    </section>
  );
};

export default DemoPreviewSection;

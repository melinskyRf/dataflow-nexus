import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-[100vh] flex flex-col justify-center overflow-hidden">
      {/* Gradient mesh background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-primary/[0.07] blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-primary/[0.05] blur-[100px]" />
        <div className="absolute top-[30%] right-[10%] w-[30%] h-[30%] rounded-full bg-accent/[0.04] blur-[80px]" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
            backgroundSize: "64px 64px",
          }}
        />
        {/* Fade to background at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 pt-28 pb-20 md:pt-36 md:pb-28">
        <div className="container mx-auto px-6">
          <motion.div
            className="max-w-3xl mx-auto text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {/* Badge */}
            <motion.a
              href="#"
              className="inline-flex items-center gap-2 border border-border/60 rounded-full px-4 py-1.5 text-xs font-button text-muted-foreground mb-8 bg-card/60 backdrop-blur-sm hover:border-primary/30 hover:bg-card/80 transition-all duration-300 group"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <span>Versão 2.4 disponível</span>
              <ArrowRight className="w-3 h-3 opacity-40 group-hover:opacity-70 group-hover:translate-x-0.5 transition-all duration-200" />
            </motion.a>

            {/* Heading */}
            <motion.h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-heading font-bold tracking-[-0.03em] leading-[1.05] text-foreground mb-6"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Gerencie seus dados
              <br />
              com{" "}
              <span className="relative">
                <span className="bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
                  inteligência
                </span>
              </span>{" "}
              total
            </motion.h1>

            {/* Subheading */}
            <motion.p
              className="text-base md:text-lg text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
            >
              Monitore performance, otimize consultas e gerencie todos os seus bancos em um único painel — com insights de IA em tempo real.
            </motion.p>

            {/* CTAs */}
            <motion.div
              className="flex flex-col sm:flex-row gap-3 justify-center"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <a
                href="#"
                className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-7 py-3 rounded-lg text-sm font-button font-semibold hover:bg-primary/90 transition-all duration-200 hover:translate-y-[-1px] shadow-lg shadow-primary/20"
              >
                Comece grátis
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="/demo"
                className="inline-flex items-center justify-center gap-2 bg-card/70 backdrop-blur-sm border border-border/60 text-foreground px-7 py-3 rounded-lg text-sm font-button font-semibold hover:bg-card hover:border-border transition-all duration-200 hover:translate-y-[-1px]"
              >
                Ver demonstração
              </a>
            </motion.div>

            {/* Subtext */}
            <motion.p
              className="text-xs text-muted-foreground/60 mt-5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.7 }}
            >
              Sem cartão de crédito · Grátis para até 3 bancos de dados
            </motion.p>
          </motion.div>

          {/* Dashboard preview card */}
          <motion.div
            className="max-w-4xl mx-auto mt-16 md:mt-20"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative rounded-xl border border-border/50 bg-card/80 backdrop-blur-sm shadow-2xl shadow-foreground/[0.04] overflow-hidden">
              {/* Window chrome */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border/40 bg-surface-subtle/50">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-foreground/10" />
                  <div className="w-2.5 h-2.5 rounded-full bg-foreground/10" />
                  <div className="w-2.5 h-2.5 rounded-full bg-foreground/10" />
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="px-8 py-1 rounded-md bg-background/60 text-[11px] font-mono text-muted-foreground/60">
                    app.datacore.io/dashboard
                  </div>
                </div>
                <div className="w-16" />
              </div>

              {/* Dashboard mockup content */}
              <div className="p-6 md:p-8 space-y-6">
                {/* Top stats row */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[
                    { label: "Queries/s", value: "12.4k", change: "+14%" },
                    { label: "Latência", value: "23ms", change: "-8%" },
                    { label: "Uptime", value: "99.98%", change: "+0.02%" },
                    { label: "Conexões", value: "847", change: "+23" },
                  ].map((stat, i) => (
                    <motion.div
                      key={stat.label}
                      className="p-4 rounded-lg border border-border/30 bg-background/50"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.9 + i * 0.08 }}
                    >
                      <div className="text-[11px] text-muted-foreground/60 font-mono uppercase tracking-wider">{stat.label}</div>
                      <div className="text-xl md:text-2xl font-heading font-bold text-foreground mt-1">{stat.value}</div>
                      <div className="text-[11px] text-success font-mono mt-1">{stat.change}</div>
                    </motion.div>
                  ))}
                </div>

                {/* Chart placeholder */}
                <motion.div
                  className="h-40 md:h-52 rounded-lg border border-border/30 bg-background/50 flex items-end p-4 gap-1 overflow-hidden"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 1.2 }}
                >
                  {Array.from({ length: 32 }).map((_, i) => {
                    const h = 20 + Math.sin(i * 0.4) * 30 + Math.random() * 25;
                    return (
                      <motion.div
                        key={i}
                        className="flex-1 rounded-sm bg-primary/20 min-w-[4px]"
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ duration: 0.5, delay: 1.3 + i * 0.03, ease: "easeOut" }}
                      />
                    );
                  })}
                </motion.div>

                {/* Bottom row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {[
                    { label: "PostgreSQL — produção", status: "Online", color: "bg-success" },
                    { label: "Redis — cache cluster", status: "Online", color: "bg-success" },
                    { label: "MongoDB — analytics", status: "Syncing", color: "bg-warning" },
                  ].map((db, i) => (
                    <motion.div
                      key={db.label}
                      className="flex items-center justify-between p-3 rounded-lg border border-border/30 bg-background/50"
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 1.5 + i * 0.1 }}
                    >
                      <span className="text-[12px] font-mono text-muted-foreground">{db.label}</span>
                      <span className="flex items-center gap-1.5 text-[11px] text-muted-foreground/70">
                        <span className={`w-1.5 h-1.5 rounded-full ${db.color}`} />
                        {db.status}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Glow effect under the card */}
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-3/4 h-16 bg-primary/[0.06] blur-[60px] rounded-full" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

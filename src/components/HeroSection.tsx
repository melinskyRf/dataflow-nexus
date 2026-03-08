import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import dashboardImg from "@/assets/dashboard-preview.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex flex-col">
      {/* Spline 3D Background */}
      <div className="absolute inset-0 z-0">
        {/* @ts-ignore */}
        <spline-viewer
          url="https://prod.spline.design/74v8BpONy6OROvwd/scene.splinecode"
          style={{ width: '100%', height: '100%' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col justify-center pt-20 pb-16 md:pt-24 md:pb-20">
        <div className="container mx-auto px-6">
          <motion.div
            className="max-w-2xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div
              className="inline-flex items-center gap-2 border border-border/60 rounded-full px-4 py-1.5 text-xs text-muted-foreground mb-8 bg-card/80 backdrop-blur-sm"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
              Versão 2.4 disponível — Veja as novidades
            </motion.div>

            <motion.h1
              className="text-4xl md:text-5xl lg:text-[56px] font-bold tracking-tight leading-[1.1] text-foreground mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              Gerencie seus bancos de dados com inteligência e controle total
            </motion.h1>

            <motion.p
              className="text-base md:text-lg text-muted-foreground max-w-lg mx-auto mb-10 leading-relaxed"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
            >
              Monitore performance, otimize consultas e gerencie todos os seus bancos em um único painel — com insights de IA em tempo real.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-3 justify-center"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <a href="#" className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-7 py-3 rounded-lg text-sm font-semibold hover:opacity-90 transition-all duration-300 hover:translate-y-[-1px] shadow-md shadow-primary/15">
                Comece grátis
                <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#" className="inline-flex items-center justify-center gap-2 bg-card/80 backdrop-blur-sm border border-border/60 text-foreground px-7 py-3 rounded-lg text-sm font-semibold hover:bg-card transition-all duration-300 hover:translate-y-[-1px]">
                <Play className="w-4 h-4" />
                Ver demonstração
              </a>
            </motion.div>

            <motion.p
              className="text-xs text-muted-foreground mt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              Sem cartão de crédito · Grátis para até 3 bancos de dados
            </motion.p>
          </motion.div>
        </div>
      </div>

      {/* Dashboard preview */}
      <div className="relative z-10 -mb-32 md:-mb-48">
        <div className="container mx-auto px-6">
          <motion.div
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: "easeOut" }}
          >
            <div className="card-elevated overflow-hidden shadow-2xl shadow-foreground/5">
              <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border/60 bg-surface-subtle">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-destructive/40" />
                  <div className="w-2.5 h-2.5 rounded-full bg-warning/40" />
                  <div className="w-2.5 h-2.5 rounded-full bg-success/40" />
                </div>
                <span className="text-[11px] text-muted-foreground font-mono ml-2">DataFlow — Painel de Controle</span>
              </div>
              <img src={dashboardImg} alt="Dashboard do DataFlow" className="w-full h-auto block" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

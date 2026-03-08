import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ArrowRight, Play, X } from "lucide-react";
import demoPreview from "@/assets/demo-preview.png";

const HeroSection = () => {
  const [videoOpen, setVideoOpen] = useState(false);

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
              <button
                onClick={() => setVideoOpen(true)}
                className="inline-flex items-center justify-center gap-2 bg-card/80 backdrop-blur-sm border border-border/60 text-foreground px-7 py-3 rounded-lg text-sm font-semibold hover:bg-card transition-all duration-300 hover:translate-y-[-1px]"
              >
                <Play className="w-4 h-4" />
                Ver demonstração
              </button>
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

          {/* Video preview thumbnail */}
          <motion.div
            className="max-w-3xl mx-auto mt-12"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease: "easeOut" }}
          >
            <button
              onClick={() => setVideoOpen(true)}
              className="group relative w-full block card-elevated overflow-hidden shadow-xl shadow-foreground/5 hover:shadow-2xl hover:shadow-primary/10 hover:border-primary/30 transition-all duration-300"
            >
              <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border/60 bg-surface-subtle">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-destructive/40" />
                  <div className="w-2.5 h-2.5 rounded-full bg-warning/40" />
                  <div className="w-2.5 h-2.5 rounded-full bg-success/40" />
                </div>
                <span className="text-[11px] text-muted-foreground font-mono ml-2">DataFlow — Demonstração</span>
              </div>
              <div className="relative">
                <img src={demoPreview} alt="Preview do dashboard DataFlow" className="w-full h-auto block" />
                {/* Play overlay */}
                <div className="absolute inset-0 bg-foreground/10 group-hover:bg-foreground/20 transition-colors duration-300 flex items-center justify-center">
                  <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-primary/90 backdrop-blur-sm flex items-center justify-center shadow-xl shadow-primary/30 group-hover:scale-110 transition-transform duration-300">
                    <Play className="w-7 h-7 md:w-8 md:h-8 text-primary-foreground ml-1" fill="currentColor" />
                  </div>
                </div>
                {/* Duration badge */}
                <div className="absolute bottom-3 right-3 bg-foreground/70 backdrop-blur-sm text-primary-foreground text-[11px] font-mono px-2 py-0.5 rounded">
                  2:34
                </div>
              </div>
            </button>
          </motion.div>
        </div>
      </div>

      {/* Video modal */}
      <AnimatePresence>
        {videoOpen && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-foreground/60 backdrop-blur-sm"
              onClick={() => setVideoOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* Video container */}
            <motion.div
              className="relative w-full max-w-4xl card-elevated overflow-hidden shadow-2xl z-10"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-border/60 bg-surface-subtle">
                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-destructive/40" />
                    <div className="w-2.5 h-2.5 rounded-full bg-warning/40" />
                    <div className="w-2.5 h-2.5 rounded-full bg-success/40" />
                  </div>
                  <span className="text-[11px] text-muted-foreground font-mono">DataFlow — Demonstração em vídeo</span>
                </div>
                <button
                  onClick={() => setVideoOpen(false)}
                  className="w-7 h-7 rounded-md hover:bg-secondary flex items-center justify-center transition-colors"
                >
                  <X className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>

              {/* Video placeholder content */}
              <div className="bg-foreground/95 aspect-video flex flex-col items-center justify-center text-primary-foreground p-8">
                <motion.div
                  className="text-center"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="w-20 h-20 rounded-full bg-primary/20 border-2 border-primary/40 flex items-center justify-center mx-auto mb-6">
                    <Play className="w-8 h-8 text-primary ml-1" fill="currentColor" />
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold mb-3">Veja o DataFlow em ação</h3>
                  <p className="text-sm text-primary-foreground/60 max-w-md mx-auto mb-6">
                    Em 2 minutos, descubra como monitorar seus bancos de dados, otimizar queries e configurar alertas automáticos.
                  </p>

                  {/* Simulated timeline */}
                  <div className="max-w-sm mx-auto space-y-3 text-left">
                    {[
                      { time: "0:00", label: "Conectando seu primeiro banco" },
                      { time: "0:45", label: "Dashboard em tempo real" },
                      { time: "1:20", label: "Análise de queries com IA" },
                      { time: "2:00", label: "Configurando alertas" },
                    ].map((item, i) => (
                      <motion.div
                        key={item.time}
                        className="flex items-center gap-3 text-xs"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + i * 0.1 }}
                      >
                        <span className="font-mono text-primary/80 w-8 shrink-0">{item.time}</span>
                        <div className="h-px flex-1 bg-primary-foreground/10" />
                        <span className="text-primary-foreground/70">{item.label}</span>
                      </motion.div>
                    ))}
                  </div>

                  <motion.p
                    className="text-[11px] text-primary-foreground/40 mt-8"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                  >
                    Vídeo em breve · Enquanto isso, experimente a demo interativa
                  </motion.p>
                </motion.div>
              </div>

              {/* Progress bar */}
              <div className="h-1 bg-border/30">
                <motion.div
                  className="h-full bg-primary"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 15, ease: "linear" }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default HeroSection;

import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import dashboardImg from "@/assets/dashboard-preview.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex flex-col">
      {/* Spline 3D Background — full screen */}
      <div className="absolute inset-0 z-0">
        {/* @ts-ignore */}
        <spline-viewer
          url="https://prod.spline.design/74v8BpONy6OROvwd/scene.splinecode"
          style={{ width: '100%', height: '100%' }}
        />
        {/* Gradient overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col justify-center pt-20 pb-16 md:pt-24 md:pb-20">
        <div className="container mx-auto px-6">
          <motion.div
            className="max-w-2xl mx-auto text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 border border-border/80 rounded-full px-4 py-1.5 text-xs text-muted-foreground mb-8 bg-card/90 backdrop-blur-sm shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-success" />
              Versão 2.4 disponível — Veja as novidades
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-[56px] font-bold tracking-tight leading-[1.1] text-foreground mb-6">
              Gerencie seus bancos de dados com inteligência e controle total
            </h1>

            <p className="text-base md:text-lg text-muted-foreground max-w-lg mx-auto mb-10 leading-relaxed">
              Monitore performance, otimize consultas e gerencie todos os seus bancos em um único painel — com insights de IA em tempo real.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="#" className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-7 py-3 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity shadow-md shadow-primary/20">
                Comece grátis
                <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#" className="inline-flex items-center justify-center gap-2 bg-card/90 backdrop-blur-sm border border-border text-foreground px-7 py-3 rounded-lg text-sm font-semibold hover:bg-card transition-colors shadow-sm">
                <Play className="w-4 h-4" />
                Ver demonstração
              </a>
            </div>

            <p className="text-xs text-muted-foreground mt-4">
              Sem cartão de crédito · Grátis para até 3 bancos de dados
            </p>
          </motion.div>
        </div>
      </div>

      {/* Dashboard preview — overlaps next section */}
      <div className="relative z-10 -mb-32 md:-mb-48">
        <div className="container mx-auto px-6">
          <motion.div
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div className="card-elevated overflow-hidden shadow-2xl shadow-foreground/8">
              <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border bg-surface-subtle">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-destructive/50" />
                  <div className="w-2.5 h-2.5 rounded-full bg-warning/50" />
                  <div className="w-2.5 h-2.5 rounded-full bg-success/50" />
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

import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import dashboardImg from "@/assets/dashboard-preview.jpg";

const HeroSection = () => {
  return (
    <section className="relative pt-28 pb-12 md:pt-36 md:pb-20 min-h-screen">
      {/* Spline 3D Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* @ts-ignore */}
        <spline-viewer
          url="https://prod.spline.design/74v8BpONy6OROvwd/scene.splinecode"
          style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }}
        />
        <div className="absolute inset-0 bg-background/60" />
      </div>
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="max-w-3xl mx-auto text-center"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 border border-border rounded-full px-3 py-1 text-xs text-muted-foreground mb-6 bg-card">
            <span className="w-1.5 h-1.5 rounded-full bg-success" />
            Versão 2.4 disponível — Veja as novidades
          </div>

          <h1 className="text-4xl md:text-[52px] font-bold tracking-tight leading-[1.12] text-foreground mb-5">
            Gerencie seus bancos de dados com inteligência e controle total
          </h1>

          <p className="text-base md:text-lg text-muted-foreground max-w-xl mx-auto mb-8 leading-relaxed">
            Monitore a performance, otimize consultas SQL e gerencie todos os seus bancos de dados em um único painel — com insights gerados por IA em tempo real.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="#" className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
              Comece grátis agora
              <ArrowRight className="w-4 h-4" />
            </a>
            <a href="#" className="inline-flex items-center justify-center gap-2 border border-border bg-card text-foreground px-6 py-3 rounded-lg text-sm font-medium hover:bg-secondary transition-colors">
              <Play className="w-4 h-4" />
              Ver demonstração
            </a>
          </div>

          <p className="text-xs text-muted-foreground mt-3">
            Sem cartão de crédito · Grátis para até 3 bancos de dados
          </p>
        </motion.div>

        {/* Database network image */}
        <motion.div
          className="mt-12 max-w-4xl mx-auto rounded-xl overflow-hidden shadow-lg shadow-foreground/5"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <img src={databaseImg} alt="Rede de bancos de dados interconectados" className="w-full h-auto" />
        </motion.div>

        {/* Dashboard preview */}
        <motion.div
          className="mt-10 max-w-5xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="border border-border rounded-xl overflow-hidden shadow-xl shadow-foreground/5 bg-card">
            <div className="flex items-center gap-2 px-4 py-2 border-b border-border bg-secondary/50">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-destructive/40" />
                <div className="w-2.5 h-2.5 rounded-full bg-warning/40" />
                <div className="w-2.5 h-2.5 rounded-full bg-success/40" />
              </div>
              <span className="text-[11px] text-muted-foreground font-mono ml-2">DataFlow — Painel de Controle</span>
            </div>
            <img src={dashboardImg} alt="Dashboard do DataFlow mostrando analytics de queries e performance" className="w-full h-auto" />
          </div>
        </motion.div>

        {/* Social proof */}
        <div className="mt-14 text-center">
          <p className="text-xs text-muted-foreground mb-5 uppercase tracking-wider">Usado por equipes de engenharia em</p>
          <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-4 text-muted-foreground/30">
            {["Vercel", "Stripe", "Linear", "Notion", "Figma", "GitLab"].map((name) => (
              <span key={name} className="text-lg font-semibold tracking-tight">{name}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

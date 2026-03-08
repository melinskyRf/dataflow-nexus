import { motion } from "framer-motion";
import { Database, ArrowRight, Play } from "lucide-react";

const DataParticle = ({ delay, x }: { delay: number; x: number }) => (
  <motion.div
    className="absolute w-1 h-1 rounded-full bg-neon-blue"
    style={{ left: `${x}%` }}
    animate={{
      y: [600, -100],
      opacity: [0, 1, 1, 0],
      scale: [0, 1, 1, 0],
    }}
    transition={{
      duration: 4,
      delay,
      repeat: Infinity,
      ease: "linear",
    }}
  />
);

const HeroSection = () => {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    delay: i * 0.3,
    x: Math.random() * 100,
  }));

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-blue/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-purple/10 rounded-full blur-[120px]" />
      
      {/* Data flow particles */}
      <div className="absolute inset-0 overflow-hidden">
        {particles.map((p, i) => (
          <DataParticle key={i} delay={p.delay} x={p.x} />
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 glass-card px-4 py-2 mb-8 text-sm text-muted-foreground">
            <Database className="w-4 h-4 text-neon-cyan" />
            <span>Next-Gen Database Management Platform</span>
          </div>
        </motion.div>

        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 leading-[1.1]"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          Control, Analyze and{" "}
          <br className="hidden md:block" />
          <span className="neon-gradient-text">Optimize Your Databases</span>
          <br />
          in Real Time.
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          A unified platform for monitoring, querying, and optimizing all your databases
          with AI-powered insights and real-time analytics.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <button className="inline-flex items-center gap-2 px-8 py-4 rounded-lg font-semibold text-primary-foreground transition-all duration-300 hover:scale-105 neon-glow" style={{ backgroundImage: 'var(--gradient-neon)' }}>
            Start Free Trial
            <ArrowRight className="w-5 h-5" />
          </button>
          <button className="inline-flex items-center gap-2 px-8 py-4 rounded-lg font-semibold glass-card text-foreground hover:border-neon-blue/40 transition-all duration-300 hover:scale-105">
            <Play className="w-5 h-5 text-neon-cyan" />
            View Demo
          </button>
        </motion.div>

        {/* Dashboard Preview */}
        <motion.div
          className="mt-16 max-w-5xl mx-auto"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <div className="glass-card p-1 neon-glow-lg">
            <div className="bg-surface rounded-lg overflow-hidden">
              {/* Title bar */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-destructive/60" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                  <div className="w-3 h-3 rounded-full bg-green-500/60" />
                </div>
                <span className="text-xs text-muted-foreground font-mono ml-2">DataFlow — Dashboard</span>
              </div>
              {/* Dashboard content */}
              <div className="grid grid-cols-12 gap-3 p-4">
                {/* Sidebar */}
                <div className="col-span-3 hidden md:block space-y-2">
                  {["Overview", "Queries", "Performance", "Connections", "Schema"].map((item, i) => (
                    <div key={item} className={`px-3 py-2 rounded-md text-xs font-mono ${i === 0 ? 'bg-neon-blue/10 text-neon-blue' : 'text-muted-foreground'}`}>
                      {item}
                    </div>
                  ))}
                </div>
                {/* Main area */}
                <div className="col-span-12 md:col-span-9 space-y-3">
                  {/* Metric cards */}
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: "Queries/sec", value: "12,847", color: "text-neon-blue" },
                      { label: "Avg Latency", value: "2.4ms", color: "text-neon-cyan" },
                      { label: "Connections", value: "342", color: "text-neon-purple" },
                    ].map((m) => (
                      <div key={m.label} className="bg-muted/30 rounded-lg p-3">
                        <div className="text-[10px] text-muted-foreground">{m.label}</div>
                        <div className={`text-lg font-bold font-mono ${m.color}`}>{m.value}</div>
                      </div>
                    ))}
                  </div>
                  {/* Chart area */}
                  <div className="bg-muted/30 rounded-lg p-4 h-32 flex items-end gap-1">
                    {Array.from({ length: 24 }, (_, i) => (
                      <motion.div
                        key={i}
                        className="flex-1 rounded-t bg-neon-blue/60"
                        initial={{ height: 0 }}
                        animate={{ height: `${20 + Math.random() * 80}%` }}
                        transition={{ duration: 0.8, delay: 0.6 + i * 0.03 }}
                      />
                    ))}
                  </div>
                  {/* SQL Editor */}
                  <div className="bg-muted/30 rounded-lg p-3">
                    <div className="text-[10px] text-muted-foreground mb-2">SQL Editor</div>
                    <div className="font-mono text-xs space-y-0.5">
                      <div><span className="text-neon-purple">SELECT</span> <span className="text-neon-cyan">users.name</span>, <span className="text-neon-cyan">COUNT</span>(*)</div>
                      <div><span className="text-neon-purple">FROM</span> users <span className="text-neon-purple">JOIN</span> orders</div>
                      <div><span className="text-neon-purple">GROUP BY</span> users.name <span className="text-neon-purple">LIMIT</span> <span className="text-accent">100</span>;</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;

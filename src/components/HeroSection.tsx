import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="container mx-auto px-6">
        <motion.div
          className="max-w-3xl mx-auto text-center"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 border border-border rounded-full px-3 py-1 text-xs text-muted-foreground mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-success" />
            Now in public beta — v2.4 released
          </div>

          <h1 className="text-4xl md:text-[56px] font-bold tracking-tight leading-[1.1] text-foreground mb-5">
            Database management
            <br />
            that actually works.
          </h1>

          <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-8 leading-relaxed">
            Monitor performance, optimize queries, and manage all your databases from a single dashboard. Built for teams that care about their data.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="#" className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-2.5 rounded-md text-sm font-medium hover:opacity-90 transition-opacity">
              Start free trial
              <ArrowRight className="w-4 h-4" />
            </a>
            <a href="#" className="inline-flex items-center justify-center gap-2 border border-border text-foreground px-6 py-2.5 rounded-md text-sm font-medium hover:bg-secondary transition-colors">
              View live demo
            </a>
          </div>

          <p className="text-xs text-muted-foreground mt-4">
            No credit card required · Free for up to 3 databases
          </p>
        </motion.div>

        {/* Dashboard preview */}
        <motion.div
          className="mt-16 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="border border-border rounded-xl overflow-hidden shadow-xl shadow-foreground/5 bg-background">
            {/* Window chrome */}
            <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border bg-secondary/50">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-border" />
                <div className="w-2.5 h-2.5 rounded-full bg-border" />
                <div className="w-2.5 h-2.5 rounded-full bg-border" />
              </div>
              <span className="text-[11px] text-muted-foreground font-mono ml-2">DataFlow — Dashboard</span>
            </div>

            <div className="grid grid-cols-12 min-h-[340px]">
              {/* Sidebar */}
              <div className="col-span-3 hidden md:block border-r border-border p-3 bg-surface-subtle">
                {["Overview", "Queries", "Performance", "Connections", "Schema", "Backups"].map((item, i) => (
                  <div key={item} className={`px-2.5 py-1.5 rounded text-xs mb-0.5 ${i === 0 ? 'bg-primary text-primary-foreground font-medium' : 'text-muted-foreground hover:text-foreground'}`}>
                    {item}
                  </div>
                ))}
              </div>

              {/* Main */}
              <div className="col-span-12 md:col-span-9 p-4 space-y-3">
                {/* Metrics */}
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: "Queries / sec", value: "12,847", change: "+12%" },
                    { label: "Avg latency", value: "2.4 ms", change: "-8%" },
                    { label: "Active connections", value: "342", change: "+3%" },
                  ].map((m) => (
                    <div key={m.label} className="border border-border rounded-lg p-3">
                      <div className="text-[10px] text-muted-foreground uppercase tracking-wide">{m.label}</div>
                      <div className="text-lg font-semibold font-mono text-foreground mt-0.5">{m.value}</div>
                      <div className={`text-[10px] font-mono mt-0.5 ${m.change.startsWith('+') ? 'text-success' : 'text-brand'}`}>{m.change} vs last week</div>
                    </div>
                  ))}
                </div>

                {/* Chart */}
                <div className="border border-border rounded-lg p-4">
                  <div className="text-xs text-muted-foreground mb-3">Query throughput — last 24h</div>
                  <div className="flex items-end gap-[3px] h-24">
                    {Array.from({ length: 48 }, (_, i) => {
                      const h = 15 + Math.sin(i * 0.3) * 30 + Math.random() * 25;
                      return (
                        <motion.div
                          key={i}
                          className="flex-1 rounded-sm bg-primary/15"
                          initial={{ height: 0 }}
                          animate={{ height: `${h}%` }}
                          transition={{ duration: 0.4, delay: 0.3 + i * 0.015 }}
                        />
                      );
                    })}
                  </div>
                </div>

                {/* SQL */}
                <div className="border border-border rounded-lg p-3 bg-surface-subtle">
                  <div className="text-[10px] text-muted-foreground mb-1.5 uppercase tracking-wide">Query editor</div>
                  <div className="font-mono text-xs leading-5 text-foreground">
                    <span className="text-brand">SELECT</span> u.name, <span className="text-brand">COUNT</span>(o.id) <span className="text-brand">AS</span> total_orders
                    <br />
                    <span className="text-brand">FROM</span> users u <span className="text-brand">JOIN</span> orders o <span className="text-brand">ON</span> u.id = o.user_id
                    <br />
                    <span className="text-brand">GROUP BY</span> u.name <span className="text-brand">ORDER BY</span> total_orders <span className="text-brand">DESC</span>;
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Social proof */}
        <div className="mt-14 text-center">
          <p className="text-xs text-muted-foreground mb-5 uppercase tracking-wider">Trusted by engineering teams at</p>
          <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-4 text-muted-foreground/40">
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

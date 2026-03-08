import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  Activity, Database, Cpu, HardDrive, Search, Bell, Settings,
  ChevronDown, ArrowUpRight, ArrowDownRight, BarChart3, Layers,
  Shield, Users, Zap, Clock, CheckCircle2, AlertTriangle, XCircle
} from "lucide-react";

const sidebarItems = [
  { icon: BarChart3, label: "Dashboard", active: true },
  { icon: Database, label: "Bancos de dados" },
  { icon: Layers, label: "Schemas" },
  { icon: Activity, label: "Queries" },
  { icon: Shield, label: "Segurança" },
  { icon: Users, label: "Equipe" },
  { icon: Settings, label: "Configurações" },
];

const databases = [
  { name: "prod-primary", engine: "PostgreSQL", status: "healthy", queries: "2.4k/s", latency: "3.2ms", cpu: 42, memory: 67, connections: 128, maxConn: 200 },
  { name: "prod-replica", engine: "PostgreSQL", status: "healthy", queries: "1.8k/s", latency: "2.1ms", cpu: 31, memory: 54, connections: 89, maxConn: 200 },
  { name: "analytics-db", engine: "MongoDB", status: "warning", queries: "890/s", latency: "12.4ms", cpu: 78, memory: 82, connections: 45, maxConn: 100 },
  { name: "cache-store", engine: "MySQL", status: "healthy", queries: "5.1k/s", latency: "0.8ms", cpu: 23, memory: 41, connections: 67, maxConn: 150 },
  { name: "staging-db", engine: "PostgreSQL", status: "error", queries: "0/s", latency: "—", cpu: 0, memory: 12, connections: 0, maxConn: 50 },
];

const recentQueries = [
  { query: "SELECT * FROM users WHERE active = true LIMIT 100", duration: "12ms", rows: "100", status: "ok" },
  { query: "UPDATE orders SET status = 'shipped' WHERE id = 4521", duration: "8ms", rows: "1", status: "ok" },
  { query: "SELECT COUNT(*) FROM analytics WHERE date > '2026-03-01'", duration: "2.4s", rows: "1", status: "slow" },
  { query: "INSERT INTO logs (event, timestamp) VALUES (...)", duration: "3ms", rows: "1", status: "ok" },
  { query: "SELECT p.*, o.total FROM products p JOIN orders o ON...", duration: "890ms", rows: "12.4k", status: "slow" },
];

const alerts = [
  { type: "warning", message: "analytics-db: CPU acima de 75% há 15 minutos", time: "2min atrás" },
  { type: "error", message: "staging-db: Conexão perdida — tentando reconectar", time: "8min atrás" },
  { type: "info", message: "Backup automático de prod-primary concluído", time: "1h atrás" },
];

const StatusDot = ({ status }: { status: string }) => {
  const colors: Record<string, string> = {
    healthy: "bg-success",
    warning: "bg-warning",
    error: "bg-destructive",
  };
  return <span className={`w-2 h-2 rounded-full ${colors[status] || "bg-muted"} inline-block`} />;
};

const ProgressBar = ({ value, max, color = "bg-primary" }: { value: number; max?: number; color?: string }) => {
  const pct = max ? (value / max) * 100 : value;
  const barColor = pct > 80 ? "bg-destructive" : pct > 60 ? "bg-warning" : color;
  return (
    <div className="w-full h-1.5 bg-border/50 rounded-full overflow-hidden">
      <div className={`h-full rounded-full ${barColor} transition-all duration-700`} style={{ width: `${pct}%` }} />
    </div>
  );
};

const DemoSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [activeTab, setActiveTab] = useState<"overview" | "queries" | "alerts">("overview");
  const [selectedDb, setSelectedDb] = useState<string | null>(null);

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
          className="card-elevated overflow-hidden shadow-xl shadow-foreground/5"
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
        >
          {/* Window chrome */}
          <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border/60 bg-surface-subtle">
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-destructive/40" />
              <div className="w-2.5 h-2.5 rounded-full bg-warning/40" />
              <div className="w-2.5 h-2.5 rounded-full bg-success/40" />
            </div>
            <span className="text-[11px] text-muted-foreground font-mono ml-2">app.dataflow.io — Dashboard</span>
            <div className="ml-auto flex items-center gap-2">
              <span className="text-[10px] text-muted-foreground bg-secondary px-2 py-0.5 rounded font-mono">DEMO</span>
            </div>
          </div>

          <div className="flex min-h-[520px]">
            {/* Sidebar */}
            <div className="hidden md:flex flex-col w-52 border-r border-border/40 bg-card py-3 shrink-0">
              <div className="px-4 mb-4 flex items-center gap-2">
                <Database className="w-4 h-4 text-primary" />
                <span className="text-sm font-semibold text-foreground">DataFlow</span>
              </div>
              <nav className="flex-1 space-y-0.5 px-2">
                {sidebarItems.map((item) => (
                  <button
                    key={item.label}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs transition-colors duration-200 ${
                      item.active
                        ? "bg-primary/10 text-primary font-medium"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                    }`}
                  >
                    <item.icon className="w-3.5 h-3.5" />
                    {item.label}
                  </button>
                ))}
              </nav>
              <div className="px-4 pt-3 border-t border-border/40 mt-2">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-primary/15 flex items-center justify-center">
                    <span className="text-[10px] font-semibold text-primary">JD</span>
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-foreground">João Demo</div>
                    <div className="text-[10px] text-muted-foreground">Admin</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Main content */}
            <div className="flex-1 bg-background/50 overflow-hidden">
              {/* Top bar */}
              <div className="flex items-center justify-between px-5 py-3 border-b border-border/40">
                <div className="flex items-center gap-3">
                  {(["overview", "queries", "alerts"] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`text-xs px-3 py-1.5 rounded-md transition-all duration-200 ${
                        activeTab === tab
                          ? "bg-primary/10 text-primary font-medium"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {tab === "overview" ? "Visão geral" : tab === "queries" ? "Queries" : "Alertas"}
                      {tab === "alerts" && (
                        <span className="ml-1.5 bg-destructive/15 text-destructive text-[10px] px-1.5 py-0.5 rounded-full font-medium">2</span>
                      )}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground bg-secondary/50 px-2.5 py-1 rounded-md">
                    <Search className="w-3 h-3" />
                    <span className="hidden sm:inline">Buscar...</span>
                  </div>
                  <button className="relative p-1.5 rounded-md hover:bg-secondary transition-colors">
                    <Bell className="w-3.5 h-3.5 text-muted-foreground" />
                    <span className="absolute top-0.5 right-0.5 w-1.5 h-1.5 bg-destructive rounded-full" />
                  </button>
                </div>
              </div>

              <div className="p-5 overflow-y-auto max-h-[460px]">
                {activeTab === "overview" && (
                  <motion.div
                    key="overview"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Metrics row */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
                      {[
                        { label: "Queries/s", value: "10.2k", change: "+12%", up: true, icon: Zap },
                        { label: "Latência média", value: "4.6ms", change: "-8%", up: false, icon: Clock },
                        { label: "Bancos ativos", value: "4/5", change: "", up: true, icon: Database },
                        { label: "Conexões", value: "329", change: "+3%", up: true, icon: Activity },
                      ].map((m) => (
                        <div key={m.label} className="bg-card border border-border/40 rounded-lg p-3.5">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[11px] text-muted-foreground">{m.label}</span>
                            <m.icon className="w-3.5 h-3.5 text-muted-foreground/50" />
                          </div>
                          <div className="flex items-baseline gap-2">
                            <span className="text-lg font-bold text-foreground">{m.value}</span>
                            {m.change && (
                              <span className={`text-[10px] font-medium flex items-center gap-0.5 ${m.up ? (m.label === "Latência média" ? "text-success" : "text-success") : "text-success"}`}>
                                {m.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                                {m.change}
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Database list */}
                    <div className="bg-card border border-border/40 rounded-lg overflow-hidden">
                      <div className="px-4 py-3 border-b border-border/40 flex items-center justify-between">
                        <span className="text-xs font-semibold text-foreground">Bancos de dados</span>
                        <button className="text-[11px] text-primary hover:underline">+ Adicionar</button>
                      </div>
                      <div className="divide-y divide-border/30">
                        {databases.map((db) => (
                          <button
                            key={db.name}
                            onClick={() => setSelectedDb(selectedDb === db.name ? null : db.name)}
                            className="w-full text-left px-4 py-3 hover:bg-secondary/30 transition-colors duration-200"
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <StatusDot status={db.status} />
                                <div>
                                  <span className="text-xs font-medium text-foreground">{db.name}</span>
                                  <span className="text-[10px] text-muted-foreground ml-2">{db.engine}</span>
                                </div>
                              </div>
                              <div className="hidden sm:flex items-center gap-6 text-[11px] text-muted-foreground">
                                <span>{db.queries}</span>
                                <span>{db.latency}</span>
                                <span className="w-16">
                                  <ProgressBar value={db.cpu} />
                                </span>
                                <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${selectedDb === db.name ? "rotate-180" : ""}`} />
                              </div>
                            </div>
                            {selectedDb === db.name && (
                              <motion.div
                                className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-3"
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                transition={{ duration: 0.2 }}
                              >
                                <div className="bg-background/80 rounded-md p-2.5">
                                  <div className="text-[10px] text-muted-foreground mb-1 flex items-center gap-1"><Cpu className="w-3 h-3" /> CPU</div>
                                  <div className="text-xs font-semibold text-foreground mb-1">{db.cpu}%</div>
                                  <ProgressBar value={db.cpu} />
                                </div>
                                <div className="bg-background/80 rounded-md p-2.5">
                                  <div className="text-[10px] text-muted-foreground mb-1 flex items-center gap-1"><HardDrive className="w-3 h-3" /> Memória</div>
                                  <div className="text-xs font-semibold text-foreground mb-1">{db.memory}%</div>
                                  <ProgressBar value={db.memory} />
                                </div>
                                <div className="bg-background/80 rounded-md p-2.5">
                                  <div className="text-[10px] text-muted-foreground mb-1">Conexões</div>
                                  <div className="text-xs font-semibold text-foreground">{db.connections}/{db.maxConn}</div>
                                </div>
                                <div className="bg-background/80 rounded-md p-2.5">
                                  <div className="text-[10px] text-muted-foreground mb-1">Status</div>
                                  <div className={`text-xs font-semibold ${db.status === "healthy" ? "text-success" : db.status === "warning" ? "text-warning" : "text-destructive"}`}>
                                    {db.status === "healthy" ? "Saudável" : db.status === "warning" ? "Atenção" : "Offline"}
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "queries" && (
                  <motion.div
                    key="queries"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="bg-card border border-border/40 rounded-lg overflow-hidden">
                      <div className="px-4 py-3 border-b border-border/40 flex items-center justify-between">
                        <span className="text-xs font-semibold text-foreground">Queries recentes</span>
                        <span className="text-[10px] text-muted-foreground">Últimas 24h</span>
                      </div>
                      <div className="divide-y divide-border/30">
                        {recentQueries.map((q, i) => (
                          <div key={i} className="px-4 py-3 hover:bg-secondary/30 transition-colors duration-200">
                            <div className="flex items-start justify-between gap-4">
                              <code className="text-[11px] font-mono text-foreground/80 break-all leading-relaxed flex-1">{q.query}</code>
                              <div className="flex items-center gap-3 shrink-0">
                                <span className={`text-[11px] font-mono font-medium ${q.status === "slow" ? "text-warning" : "text-muted-foreground"}`}>
                                  {q.duration}
                                </span>
                                <span className="text-[10px] text-muted-foreground">{q.rows} rows</span>
                                {q.status === "slow" ? (
                                  <AlertTriangle className="w-3 h-3 text-warning" />
                                ) : (
                                  <CheckCircle2 className="w-3 h-3 text-success" />
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "alerts" && (
                  <motion.div
                    key="alerts"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="space-y-2">
                      {alerts.map((a, i) => (
                        <div
                          key={i}
                          className={`bg-card border rounded-lg p-4 flex items-start gap-3 ${
                            a.type === "error" ? "border-destructive/30" : a.type === "warning" ? "border-warning/30" : "border-border/40"
                          }`}
                        >
                          {a.type === "error" ? (
                            <XCircle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
                          ) : a.type === "warning" ? (
                            <AlertTriangle className="w-4 h-4 text-warning shrink-0 mt-0.5" />
                          ) : (
                            <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
                          )}
                          <div className="flex-1">
                            <p className="text-xs text-foreground">{a.message}</p>
                            <p className="text-[10px] text-muted-foreground mt-1">{a.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </motion.div>

        <motion.p
          className="text-center text-xs text-muted-foreground mt-5"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          Dados simulados para demonstração · <a href="#" className="text-primary hover:underline">Crie sua conta grátis</a> para conectar seus bancos reais
        </motion.p>
      </div>
    </section>
  );
};

export default DemoSection;

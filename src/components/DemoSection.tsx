import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import {
  Activity, Database, Cpu, HardDrive, Search, Bell, Settings,
  ChevronDown, ArrowUpRight, ArrowDownRight, BarChart3, Layers,
  Shield, Users, Zap, Clock, CheckCircle2, AlertTriangle, XCircle,
  Terminal, GitBranch, RefreshCw, Download, Filter, MoreHorizontal,
  Eye, Trash2, Copy, ExternalLink, Table, Key, FileCode
} from "lucide-react";

type SidebarTab = "dashboard" | "databases" | "schemas" | "queries" | "security" | "team" | "settings";

const sidebarItems: { icon: any; label: string; tab: SidebarTab }[] = [
  { icon: BarChart3, label: "Dashboard", tab: "dashboard" },
  { icon: Database, label: "Bancos de dados", tab: "databases" },
  { icon: Layers, label: "Schemas", tab: "schemas" },
  { icon: Activity, label: "Queries", tab: "queries" },
  { icon: Shield, label: "Segurança", tab: "security" },
  { icon: Users, label: "Equipe", tab: "team" },
  { icon: Settings, label: "Configurações", tab: "settings" },
];

const databases = [
  { name: "prod-primary", engine: "PostgreSQL", version: "16.2", status: "healthy", queries: "2.4k/s", latency: "3.2ms", cpu: 42, memory: 67, connections: 128, maxConn: 200, disk: "234 GB", uptime: "45d 12h" },
  { name: "prod-replica", engine: "PostgreSQL", version: "16.2", status: "healthy", queries: "1.8k/s", latency: "2.1ms", cpu: 31, memory: 54, connections: 89, maxConn: 200, disk: "234 GB", uptime: "45d 12h" },
  { name: "analytics-db", engine: "MongoDB", version: "7.0", status: "warning", queries: "890/s", latency: "12.4ms", cpu: 78, memory: 82, connections: 45, maxConn: 100, disk: "1.2 TB", uptime: "12d 8h" },
  { name: "cache-store", engine: "MySQL", version: "8.4", status: "healthy", queries: "5.1k/s", latency: "0.8ms", cpu: 23, memory: 41, connections: 67, maxConn: 150, disk: "56 GB", uptime: "90d 3h" },
  { name: "staging-db", engine: "PostgreSQL", version: "16.2", status: "error", queries: "0/s", latency: "—", cpu: 0, memory: 12, connections: 0, maxConn: 50, disk: "12 GB", uptime: "0d" },
];

const recentQueries = [
  { query: "SELECT * FROM users WHERE active = true LIMIT 100", duration: "12ms", rows: "100", status: "ok", db: "prod-primary", user: "api-service", time: "2s atrás" },
  { query: "UPDATE orders SET status = 'shipped' WHERE id = 4521", duration: "8ms", rows: "1", status: "ok", db: "prod-primary", user: "admin", time: "15s atrás" },
  { query: "SELECT COUNT(*) FROM analytics WHERE date > '2026-03-01'", duration: "2.4s", rows: "1", status: "slow", db: "analytics-db", user: "dashboard", time: "32s atrás" },
  { query: "INSERT INTO logs (event, timestamp) VALUES (...)", duration: "3ms", rows: "1", status: "ok", db: "prod-primary", user: "api-service", time: "45s atrás" },
  { query: "SELECT p.*, o.total FROM products p JOIN orders o ON p.id = o.product_id WHERE o.created_at > NOW() - INTERVAL '7 days'", duration: "890ms", rows: "12.4k", status: "slow", db: "prod-primary", user: "analytics", time: "1min atrás" },
  { query: "DELETE FROM sessions WHERE expires_at < NOW()", duration: "45ms", rows: "2.3k", status: "ok", db: "cache-store", user: "cron-job", time: "2min atrás" },
  { query: "CREATE INDEX CONCURRENTLY idx_orders_created ON orders(created_at)", duration: "12.3s", rows: "0", status: "slow", db: "prod-primary", user: "admin", time: "5min atrás" },
];

const alerts = [
  { type: "warning", message: "analytics-db: CPU acima de 75% há 15 minutos", time: "2min atrás", action: "Ver métricas" },
  { type: "error", message: "staging-db: Conexão perdida — tentando reconectar", time: "8min atrás", action: "Reconectar" },
  { type: "info", message: "Backup automático de prod-primary concluído (234 GB)", time: "1h atrás", action: "Ver backup" },
  { type: "warning", message: "prod-primary: Conexões acima de 60% do limite", time: "3h atrás", action: "Configurar" },
  { type: "info", message: "Atualização disponível: PostgreSQL 16.3", time: "6h atrás", action: "Atualizar" },
  { type: "info", message: "Otimização de índice sugerida para tabela 'orders'", time: "12h atrás", action: "Ver sugestão" },
];

const schemasTables = [
  { name: "users", rows: "1.2M", size: "890 MB", columns: 14, indexes: 5, lastModified: "2h atrás" },
  { name: "orders", rows: "4.8M", size: "3.2 GB", columns: 22, indexes: 8, lastModified: "1min atrás" },
  { name: "products", rows: "45k", size: "120 MB", columns: 18, indexes: 4, lastModified: "3d atrás" },
  { name: "analytics_events", rows: "89M", size: "45 GB", columns: 12, indexes: 6, lastModified: "agora" },
  { name: "sessions", rows: "230k", size: "56 MB", columns: 8, indexes: 3, lastModified: "2min atrás" },
  { name: "notifications", rows: "5.6M", size: "1.8 GB", columns: 10, indexes: 4, lastModified: "30s atrás" },
];

const teamMembers = [
  { name: "João Silva", email: "joao@empresa.com", role: "Admin", status: "online", lastActive: "agora" },
  { name: "Maria Santos", email: "maria@empresa.com", role: "Editor", status: "online", lastActive: "2min atrás" },
  { name: "Pedro Costa", email: "pedro@empresa.com", role: "Viewer", status: "offline", lastActive: "3h atrás" },
  { name: "Ana Oliveira", email: "ana@empresa.com", role: "Editor", status: "online", lastActive: "15min atrás" },
  { name: "Carlos Lima", email: "carlos@empresa.com", role: "Viewer", status: "offline", lastActive: "1d atrás" },
];

const securityLogs = [
  { event: "Login bem-sucedido", user: "joao@empresa.com", ip: "189.45.xx.xx", time: "agora" },
  { event: "Query executada (DDL)", user: "admin", ip: "10.0.0.1", time: "5min atrás" },
  { event: "Permissão alterada", user: "joao@empresa.com", ip: "189.45.xx.xx", time: "1h atrás" },
  { event: "Tentativa de login bloqueada", user: "unknown@test.com", ip: "92.118.xx.xx", time: "2h atrás" },
  { event: "Backup exportado", user: "maria@empresa.com", ip: "177.22.xx.xx", time: "4h atrás" },
  { event: "Certificado SSL renovado", user: "sistema", ip: "—", time: "1d atrás" },
];

const StatusDot = ({ status }: { status: string }) => {
  const colors: Record<string, string> = { healthy: "bg-success", warning: "bg-warning", error: "bg-destructive", online: "bg-success", offline: "bg-muted-foreground/30" };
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

// Mini sparkline chart
const Sparkline = ({ data, color = "text-primary" }: { data: number[]; color?: string }) => {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const h = 28;
  const w = 80;
  const points = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / range) * h}`).join(" ");
  return (
    <svg width={w} height={h} className={color}>
      <polyline fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" points={points} />
    </svg>
  );
};

const DemoSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [activeSidebar, setActiveSidebar] = useState<SidebarTab>("dashboard");
  const [activeTab, setActiveTab] = useState<string>("overview");
  const [selectedDb, setSelectedDb] = useState<string | null>(null);
  const [queryFilter, setQueryFilter] = useState<"all" | "slow">("all");
  const [liveCounter, setLiveCounter] = useState(10243);

  // Simulate live counter
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveCounter((c) => c + Math.floor(Math.random() * 50) - 10);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const filteredQueries = queryFilter === "slow" ? recentQueries.filter((q) => q.status === "slow") : recentQueries;

  const renderContent = () => {
    switch (activeSidebar) {
      case "dashboard":
        return renderDashboard();
      case "databases":
        return renderDatabases();
      case "schemas":
        return renderSchemas();
      case "queries":
        return renderQueriesPage();
      case "security":
        return renderSecurity();
      case "team":
        return renderTeam();
      case "settings":
        return renderSettings();
      default:
        return renderDashboard();
    }
  };

  const renderDashboard = () => (
    <motion.div key="dashboard" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
      {/* Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        {[
          { label: "Queries/s", value: liveCounter.toLocaleString(), change: "+12%", up: true, icon: Zap, spark: [40, 55, 42, 60, 48, 70, 65, 58, 72, 68] },
          { label: "Latência média", value: "4.6ms", change: "-8%", up: false, icon: Clock, spark: [8, 6, 7, 5, 6, 4, 5, 4, 5, 4] },
          { label: "Bancos ativos", value: "4/5", change: "", up: true, icon: Database, spark: [5, 5, 5, 4, 5, 5, 4, 5, 5, 4] },
          { label: "Conexões", value: "329", change: "+3%", up: true, icon: Activity, spark: [280, 310, 295, 320, 305, 330, 315, 340, 325, 329] },
        ].map((m) => (
          <div key={m.label} className="bg-card border border-border/40 rounded-lg p-3.5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] text-muted-foreground">{m.label}</span>
              <m.icon className="w-3.5 h-3.5 text-muted-foreground/50" />
            </div>
            <div className="flex items-end justify-between">
              <div>
                <span className="text-lg font-bold text-foreground">{m.value}</span>
                {m.change && (
                  <span className="text-[10px] font-medium flex items-center gap-0.5 text-success ml-1 inline-flex">
                    {m.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {m.change}
                  </span>
                )}
              </div>
              <Sparkline data={m.spark} color="text-primary/40" />
            </div>
          </div>
        ))}
      </div>

      {/* DB list */}
      <div className="bg-card border border-border/40 rounded-lg overflow-hidden mb-5">
        <div className="px-4 py-3 border-b border-border/40 flex items-center justify-between">
          <span className="text-xs font-semibold text-foreground">Bancos de dados</span>
          <div className="flex items-center gap-2">
            <button className="text-[11px] text-muted-foreground hover:text-foreground flex items-center gap-1"><RefreshCw className="w-3 h-3" /> Atualizar</button>
            <button className="text-[11px] text-primary hover:underline">+ Adicionar</button>
          </div>
        </div>
        <div className="divide-y divide-border/30">
          {databases.map((db) => (
            <button key={db.name} onClick={() => setSelectedDb(selectedDb === db.name ? null : db.name)} className="w-full text-left px-4 py-3 hover:bg-secondary/30 transition-colors duration-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <StatusDot status={db.status} />
                  <div>
                    <span className="text-xs font-medium text-foreground">{db.name}</span>
                    <span className="text-[10px] text-muted-foreground ml-2">{db.engine} {db.version}</span>
                  </div>
                </div>
                <div className="hidden sm:flex items-center gap-5 text-[11px] text-muted-foreground">
                  <span className="w-14 text-right">{db.queries}</span>
                  <span className="w-14 text-right">{db.latency}</span>
                  <span className="w-16"><ProgressBar value={db.cpu} /></span>
                  <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${selectedDb === db.name ? "rotate-180" : ""}`} />
                </div>
              </div>
              {selectedDb === db.name && (
                <motion.div className="mt-3 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} transition={{ duration: 0.2 }}>
                  {[
                    { label: "CPU", value: `${db.cpu}%`, icon: Cpu, bar: true },
                    { label: "Memória", value: `${db.memory}%`, icon: HardDrive, bar: true },
                    { label: "Conexões", value: `${db.connections}/${db.maxConn}` },
                    { label: "Disco", value: db.disk },
                    { label: "Uptime", value: db.uptime },
                    { label: "Status", value: db.status === "healthy" ? "Saudável" : db.status === "warning" ? "Atenção" : "Offline", statusColor: db.status },
                  ].map((item: any) => (
                    <div key={item.label} className="bg-background/80 rounded-md p-2.5">
                      <div className="text-[10px] text-muted-foreground mb-1 flex items-center gap-1">
                        {item.icon && <item.icon className="w-3 h-3" />} {item.label}
                      </div>
                      <div className={`text-xs font-semibold ${item.statusColor === "healthy" ? "text-success" : item.statusColor === "warning" ? "text-warning" : item.statusColor === "error" ? "text-destructive" : "text-foreground"}`}>
                        {item.value}
                      </div>
                      {item.bar && <div className="mt-1"><ProgressBar value={parseFloat(item.value)} /></div>}
                    </div>
                  ))}
                </motion.div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Recent activity */}
      <div className="bg-card border border-border/40 rounded-lg overflow-hidden">
        <div className="px-4 py-3 border-b border-border/40">
          <span className="text-xs font-semibold text-foreground">Atividade recente</span>
        </div>
        <div className="divide-y divide-border/30">
          {recentQueries.slice(0, 3).map((q, i) => (
            <div key={i} className="px-4 py-2.5 flex items-center justify-between">
              <div className="flex items-center gap-2 flex-1 min-w-0">
                {q.status === "slow" ? <AlertTriangle className="w-3 h-3 text-warning shrink-0" /> : <CheckCircle2 className="w-3 h-3 text-success shrink-0" />}
                <code className="text-[10px] font-mono text-foreground/70 truncate">{q.query}</code>
              </div>
              <div className="flex items-center gap-3 shrink-0 ml-3">
                <span className="text-[10px] text-muted-foreground">{q.db}</span>
                <span className={`text-[10px] font-mono ${q.status === "slow" ? "text-warning" : "text-muted-foreground"}`}>{q.duration}</span>
                <span className="text-[10px] text-muted-foreground">{q.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );

  const renderDatabases = () => (
    <motion.div key="databases" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-foreground">Todos os bancos de dados</h3>
        <button className="text-[11px] bg-primary text-primary-foreground px-3 py-1.5 rounded-md font-medium">+ Novo banco</button>
      </div>
      <div className="grid gap-3">
        {databases.map((db) => (
          <div key={db.name} className="bg-card border border-border/40 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <StatusDot status={db.status} />
                <div>
                  <span className="text-sm font-semibold text-foreground">{db.name}</span>
                  <span className="text-xs text-muted-foreground ml-2">{db.engine} {db.version}</span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button className="p-1.5 rounded hover:bg-secondary transition-colors"><Terminal className="w-3.5 h-3.5 text-muted-foreground" /></button>
                <button className="p-1.5 rounded hover:bg-secondary transition-colors"><Eye className="w-3.5 h-3.5 text-muted-foreground" /></button>
                <button className="p-1.5 rounded hover:bg-secondary transition-colors"><MoreHorizontal className="w-3.5 h-3.5 text-muted-foreground" /></button>
              </div>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 text-[11px]">
              <div><span className="text-muted-foreground block">Queries</span><span className="font-medium text-foreground">{db.queries}</span></div>
              <div><span className="text-muted-foreground block">Latência</span><span className="font-medium text-foreground">{db.latency}</span></div>
              <div><span className="text-muted-foreground block">CPU</span><span className="font-medium text-foreground">{db.cpu}%</span></div>
              <div><span className="text-muted-foreground block">Memória</span><span className="font-medium text-foreground">{db.memory}%</span></div>
              <div><span className="text-muted-foreground block">Disco</span><span className="font-medium text-foreground">{db.disk}</span></div>
              <div><span className="text-muted-foreground block">Uptime</span><span className="font-medium text-foreground">{db.uptime}</span></div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );

  const renderSchemas = () => (
    <motion.div key="schemas" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-semibold text-foreground">Schema Explorer</h3>
          <p className="text-[11px] text-muted-foreground mt-0.5">prod-primary · public schema</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="text-[11px] text-muted-foreground hover:text-foreground flex items-center gap-1 px-2 py-1 rounded hover:bg-secondary"><FileCode className="w-3 h-3" /> Migração</button>
          <button className="text-[11px] text-muted-foreground hover:text-foreground flex items-center gap-1 px-2 py-1 rounded hover:bg-secondary"><Download className="w-3 h-3" /> Export</button>
        </div>
      </div>
      <div className="bg-card border border-border/40 rounded-lg overflow-hidden">
        <div className="grid grid-cols-[1fr_80px_80px_60px_60px_80px] px-4 py-2 border-b border-border/40 text-[10px] text-muted-foreground uppercase tracking-wider">
          <span>Tabela</span><span className="text-right">Linhas</span><span className="text-right">Tamanho</span><span className="text-right">Cols</span><span className="text-right">Idx</span><span className="text-right">Modificado</span>
        </div>
        {schemasTables.map((t) => (
          <div key={t.name} className="grid grid-cols-[1fr_80px_80px_60px_60px_80px] px-4 py-2.5 border-b border-border/20 last:border-0 hover:bg-secondary/30 transition-colors items-center">
            <div className="flex items-center gap-2">
              <Table className="w-3 h-3 text-primary/50" />
              <span className="text-xs font-medium font-mono text-foreground">{t.name}</span>
            </div>
            <span className="text-[11px] text-muted-foreground text-right">{t.rows}</span>
            <span className="text-[11px] text-muted-foreground text-right">{t.size}</span>
            <span className="text-[11px] text-muted-foreground text-right">{t.columns}</span>
            <span className="text-[11px] text-muted-foreground text-right">{t.indexes}</span>
            <span className="text-[10px] text-muted-foreground text-right">{t.lastModified}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );

  const renderQueriesPage = () => (
    <motion.div key="queries-page" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-foreground">Query Monitor</h3>
        <div className="flex items-center gap-2">
          <button onClick={() => setQueryFilter("all")} className={`text-[11px] px-2.5 py-1 rounded-md transition-colors ${queryFilter === "all" ? "bg-primary/10 text-primary font-medium" : "text-muted-foreground hover:text-foreground"}`}>Todas</button>
          <button onClick={() => setQueryFilter("slow")} className={`text-[11px] px-2.5 py-1 rounded-md transition-colors ${queryFilter === "slow" ? "bg-warning/10 text-warning font-medium" : "text-muted-foreground hover:text-foreground"}`}>
            Lentas <span className="ml-1 text-[10px]">({recentQueries.filter((q) => q.status === "slow").length})</span>
          </button>
        </div>
      </div>
      <div className="bg-card border border-border/40 rounded-lg overflow-hidden">
        <div className="divide-y divide-border/30">
          {filteredQueries.map((q, i) => (
            <div key={i} className="px-4 py-3 hover:bg-secondary/30 transition-colors duration-200">
              <div className="flex items-start justify-between gap-3 mb-1.5">
                <code className="text-[11px] font-mono text-foreground/80 break-all leading-relaxed flex-1">{q.query}</code>
                <div className="flex items-center gap-1 shrink-0">
                  <button className="p-1 rounded hover:bg-secondary"><Copy className="w-3 h-3 text-muted-foreground" /></button>
                  <button className="p-1 rounded hover:bg-secondary"><Eye className="w-3 h-3 text-muted-foreground" /></button>
                </div>
              </div>
              <div className="flex items-center gap-4 text-[10px] text-muted-foreground">
                <span className={`font-mono font-medium ${q.status === "slow" ? "text-warning" : "text-success"}`}>{q.duration}</span>
                <span>{q.rows} rows</span>
                <span>{q.db}</span>
                <span>{q.user}</span>
                <span>{q.time}</span>
                {q.status === "slow" && <span className="bg-warning/10 text-warning px-1.5 py-0.5 rounded text-[9px] font-medium">LENTA</span>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );

  const renderSecurity = () => (
    <motion.div key="security" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
      <h3 className="text-sm font-semibold text-foreground mb-4">Segurança & Auditoria</h3>
      
      {/* Status cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        {[
          { label: "TLS 1.3", status: "Ativo", color: "text-success" },
          { label: "SOC 2", status: "Certificado", color: "text-success" },
          { label: "GDPR", status: "Compliance", color: "text-success" },
          { label: "2FA", status: "Ativo", color: "text-success" },
        ].map((s) => (
          <div key={s.label} className="bg-card border border-border/40 rounded-lg p-3">
            <span className="text-[10px] text-muted-foreground block mb-1">{s.label}</span>
            <span className={`text-xs font-semibold ${s.color} flex items-center gap-1`}><CheckCircle2 className="w-3 h-3" /> {s.status}</span>
          </div>
        ))}
      </div>

      {/* Audit log */}
      <div className="bg-card border border-border/40 rounded-lg overflow-hidden">
        <div className="px-4 py-3 border-b border-border/40 flex items-center justify-between">
          <span className="text-xs font-semibold text-foreground">Log de auditoria</span>
          <button className="text-[11px] text-muted-foreground hover:text-foreground flex items-center gap-1"><Download className="w-3 h-3" /> Exportar</button>
        </div>
        <div className="divide-y divide-border/30">
          {securityLogs.map((log, i) => (
            <div key={i} className="px-4 py-2.5 flex items-center justify-between hover:bg-secondary/30 transition-colors">
              <div className="flex items-center gap-2">
                <Key className="w-3 h-3 text-muted-foreground/50" />
                <span className="text-xs text-foreground">{log.event}</span>
              </div>
              <div className="flex items-center gap-4 text-[10px] text-muted-foreground">
                <span>{log.user}</span>
                <span className="font-mono">{log.ip}</span>
                <span>{log.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );

  const renderTeam = () => (
    <motion.div key="team" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-foreground">Equipe</h3>
        <button className="text-[11px] bg-primary text-primary-foreground px-3 py-1.5 rounded-md font-medium">+ Convidar</button>
      </div>
      <div className="bg-card border border-border/40 rounded-lg overflow-hidden">
        <div className="divide-y divide-border/30">
          {teamMembers.map((m) => (
            <div key={m.email} className="px-4 py-3 flex items-center justify-between hover:bg-secondary/30 transition-colors">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-[10px] font-semibold text-primary">{m.name.split(" ").map((n) => n[0]).join("")}</span>
                  </div>
                  <StatusDot status={m.status} />
                </div>
                <div>
                  <div className="text-xs font-medium text-foreground">{m.name}</div>
                  <div className="text-[10px] text-muted-foreground">{m.email}</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${m.role === "Admin" ? "bg-primary/10 text-primary" : m.role === "Editor" ? "bg-warning/10 text-warning" : "bg-secondary text-muted-foreground"}`}>{m.role}</span>
                <span className="text-[10px] text-muted-foreground">{m.lastActive}</span>
                <button className="p-1 rounded hover:bg-secondary"><MoreHorizontal className="w-3.5 h-3.5 text-muted-foreground" /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );

  const renderSettings = () => (
    <motion.div key="settings" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
      <h3 className="text-sm font-semibold text-foreground mb-4">Configurações</h3>
      <div className="space-y-4">
        {[
          { title: "Notificações", desc: "Alertas por email e Slack quando métricas ultrapassarem limites.", toggle: true },
          { title: "Backup automático", desc: "Backups diários com retenção de 30 dias.", toggle: true },
          { title: "Modo escuro", desc: "Interface com tema escuro (em breve).", toggle: false },
          { title: "API Keys", desc: "Gerencie chaves de acesso para integração via API.", action: "Gerenciar" },
          { title: "Webhooks", desc: "Configure endpoints para receber eventos em tempo real.", action: "Configurar" },
        ].map((s) => (
          <div key={s.title} className="bg-card border border-border/40 rounded-lg p-4 flex items-center justify-between">
            <div>
              <div className="text-xs font-semibold text-foreground">{s.title}</div>
              <div className="text-[11px] text-muted-foreground mt-0.5">{s.desc}</div>
            </div>
            {s.toggle !== undefined ? (
              <div className={`w-9 h-5 rounded-full relative cursor-pointer transition-colors ${s.toggle ? "bg-primary" : "bg-border"}`}>
                <div className={`w-4 h-4 rounded-full bg-primary-foreground absolute top-0.5 transition-transform ${s.toggle ? "translate-x-4" : "translate-x-0.5"}`} />
              </div>
            ) : (
              <button className="text-[11px] text-primary hover:underline">{s.action}</button>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );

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
            <span className="text-[11px] text-muted-foreground font-mono ml-2">app.dataflow.io</span>
            <div className="ml-auto flex items-center gap-2">
              <span className="hidden sm:flex items-center gap-1 text-[10px] text-success"><span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" /> Ao vivo</span>
              <span className="text-[10px] text-muted-foreground bg-secondary px-2 py-0.5 rounded font-mono">DEMO</span>
            </div>
          </div>

          <div className="flex min-h-[580px]">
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
                    onClick={() => { setActiveSidebar(item.tab); setActiveTab("overview"); }}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs transition-colors duration-200 ${
                      activeSidebar === item.tab
                        ? "bg-primary/10 text-primary font-medium"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                    }`}
                  >
                    <item.icon className="w-3.5 h-3.5" />
                    {item.label}
                    {item.tab === "security" && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-success" />}
                  </button>
                ))}
              </nav>
              <div className="px-4 pt-3 border-t border-border/40 mt-2">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-primary/15 flex items-center justify-center">
                    <span className="text-[10px] font-semibold text-primary">JD</span>
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-foreground">João Demo</div>
                    <div className="text-[10px] text-muted-foreground">Admin · Pro</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile sidebar */}
            <div className="md:hidden flex overflow-x-auto border-b border-border/40 bg-card px-2 py-2 gap-1 shrink-0">
              {sidebarItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => setActiveSidebar(item.tab)}
                  className={`shrink-0 flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[11px] transition-colors ${
                    activeSidebar === item.tab ? "bg-primary/10 text-primary font-medium" : "text-muted-foreground"
                  }`}
                >
                  <item.icon className="w-3 h-3" />
                  {item.label}
                </button>
              ))}
            </div>

            {/* Main */}
            <div className="flex-1 bg-background/50 overflow-hidden flex flex-col">
              {/* Top bar for dashboard */}
              {activeSidebar === "dashboard" && (
                <div className="flex items-center justify-between px-5 py-3 border-b border-border/40 shrink-0">
                  <div className="flex items-center gap-3">
                    {(["overview", "queries", "alerts"] as const).map((tab) => (
                      <button key={tab} onClick={() => setActiveTab(tab)} className={`text-xs px-3 py-1.5 rounded-md transition-all duration-200 ${activeTab === tab ? "bg-primary/10 text-primary font-medium" : "text-muted-foreground hover:text-foreground"}`}>
                        {tab === "overview" ? "Visão geral" : tab === "queries" ? "Queries" : "Alertas"}
                        {tab === "alerts" && <span className="ml-1.5 bg-destructive/15 text-destructive text-[10px] px-1.5 py-0.5 rounded-full font-medium">{alerts.filter((a) => a.type !== "info").length}</span>}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="hidden sm:flex items-center gap-1.5 text-[11px] text-muted-foreground bg-secondary/50 px-2.5 py-1 rounded-md">
                      <Search className="w-3 h-3" /><span>Buscar...</span>
                    </div>
                    <button className="relative p-1.5 rounded-md hover:bg-secondary transition-colors">
                      <Bell className="w-3.5 h-3.5 text-muted-foreground" />
                      <span className="absolute top-0.5 right-0.5 w-1.5 h-1.5 bg-destructive rounded-full" />
                    </button>
                  </div>
                </div>
              )}

              <div className="p-5 overflow-y-auto flex-1">
                {activeSidebar === "dashboard" ? (
                  <>
                    {activeTab === "overview" && renderDashboard()}
                    {activeTab === "queries" && renderQueriesPage()}
                    {activeTab === "alerts" && (
                      <motion.div key="alerts" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                        <div className="space-y-2">
                          {alerts.map((a, i) => (
                            <div key={i} className={`bg-card border rounded-lg p-4 flex items-start justify-between gap-3 ${a.type === "error" ? "border-destructive/30" : a.type === "warning" ? "border-warning/30" : "border-border/40"}`}>
                              <div className="flex items-start gap-3">
                                {a.type === "error" ? <XCircle className="w-4 h-4 text-destructive shrink-0 mt-0.5" /> : a.type === "warning" ? <AlertTriangle className="w-4 h-4 text-warning shrink-0 mt-0.5" /> : <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />}
                                <div>
                                  <p className="text-xs text-foreground">{a.message}</p>
                                  <p className="text-[10px] text-muted-foreground mt-1">{a.time}</p>
                                </div>
                              </div>
                              <button className="text-[10px] text-primary hover:underline shrink-0">{a.action}</button>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </>
                ) : renderContent()}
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
          Dados simulados · <a href="#" className="text-primary hover:underline">Crie sua conta grátis</a> para conectar seus bancos reais
        </motion.p>
      </div>
    </section>
  );
};

export default DemoSection;

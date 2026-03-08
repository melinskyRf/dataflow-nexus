import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Lock, Users, Eye, FileText } from "lucide-react";

const items = [
  { icon: Lock, title: "Conexões criptografadas", description: "TLS 1.3 com certificate pinning. Credenciais criptografadas em repouso com AES-256." },
  { icon: Users, title: "Controle de acesso", description: "Permissões baseadas em roles, SSO com SAML e gerenciamento completo de equipes." },
  { icon: Eye, title: "Monitoramento de atividade", description: "Cada query, login e alteração de schema é registrada e visível em tempo real." },
  { icon: FileText, title: "Pronto para compliance", description: "SOC 2 Type II, GDPR e HIPAA. Exporte logs de auditoria a qualquer momento." },
];

const SecuritySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding" ref={ref} id="security">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-2">Segurança</p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
              Segurança enterprise, integrada de fábrica.
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Levamos segurança a sério para que você possa focar nos seus dados.
            </p>

            <div className="space-y-5">
              {items.map((item, i) => (
                <motion.div
                  key={item.title}
                  className="flex gap-3 group"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.15 + i * 0.1, ease: "easeOut" }}
                >
                  <div className="w-8 h-8 rounded-lg bg-primary/8 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-primary/12 transition-colors duration-300">
                    <item.icon className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-foreground">{item.title}</h4>
                    <p className="text-sm text-muted-foreground mt-0.5 leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="card-elevated overflow-hidden"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          >
            <div className="p-4 border-b border-border/60">
              <span className="text-xs font-mono text-muted-foreground uppercase tracking-wide">Status de segurança</span>
            </div>
            <div className="p-4 space-y-0">
              {[
                { label: "TLS 1.3 · AES-256", status: "Ativo" },
                { label: "SOC 2 Type II", status: "Certificado" },
                { label: "GDPR", status: "Ativo" },
                { label: "HIPAA", status: "Ativo" },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between py-3 border-b border-border/40 last:border-0">
                  <span className="text-sm text-foreground">{row.label}</span>
                  <span className="text-xs font-mono text-success flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-success" />
                    {row.status}
                  </span>
                </div>
              ))}
            </div>
            <div className="p-4 border-t border-border/60 bg-surface-subtle">
              <span className="text-xs font-mono text-muted-foreground uppercase tracking-wide">Atividade recente</span>
              <div className="mt-3 space-y-2.5">
                {[
                  { action: "Query executada", user: "admin@empresa.com", time: "2s atrás" },
                  { action: "Schema modificado", user: "dev@empresa.com", time: "5min atrás" },
                  { action: "Backup concluído", user: "sistema", time: "1h atrás" },
                ].map((log) => (
                  <div key={log.time} className="flex justify-between text-xs text-muted-foreground">
                    <span>{log.action} · <span className="text-foreground">{log.user}</span></span>
                    <span>{log.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SecuritySection;

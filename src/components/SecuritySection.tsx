import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Lock, Users, Eye, FileText } from "lucide-react";

const items = [
  { icon: Lock, title: "Encrypted connections", description: "All connections use TLS 1.3 with certificate pinning. Credentials are encrypted at rest with AES-256." },
  { icon: Users, title: "Access control", description: "Role-based permissions, SSO with SAML, and team management to control who can access what." },
  { icon: Eye, title: "Activity monitoring", description: "Every query, login, and schema change is logged and available in your audit dashboard in real time." },
  { icon: FileText, title: "Compliance ready", description: "SOC 2 Type II certified. GDPR and HIPAA compliant. Export audit logs for any compliance review." },
];

const SecuritySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="section-padding border-t border-border" ref={ref} id="security">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4 }}
          >
            <p className="text-xs font-medium text-brand uppercase tracking-wider mb-2">Security</p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
              Enterprise-grade security, built in.
            </h2>
            <p className="text-muted-foreground mb-8">
              We take security seriously so you can focus on your data, not your infrastructure.
            </p>

            <div className="space-y-5">
              {items.map((item, i) => (
                <motion.div
                  key={item.title}
                  className="flex gap-3"
                  initial={{ opacity: 0, x: -10 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.3, delay: 0.1 + i * 0.08 }}
                >
                  <div className="w-8 h-8 rounded-md bg-secondary flex items-center justify-center shrink-0 mt-0.5">
                    <item.icon className="w-4 h-4 text-muted-foreground" />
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
            className="border border-border rounded-xl overflow-hidden bg-surface-subtle"
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <div className="p-4 border-b border-border">
              <span className="text-xs font-mono text-muted-foreground uppercase tracking-wide">Security status</span>
            </div>
            <div className="p-4 space-y-3">
              {[
                { label: "TLS 1.3 · AES-256", status: "Active" },
                { label: "SOC 2 Type II", status: "Certified" },
                { label: "GDPR Compliance", status: "Active" },
                { label: "HIPAA Compliance", status: "Active" },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                  <span className="text-sm text-foreground">{row.label}</span>
                  <span className="text-xs font-mono text-success flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-success" />
                    {row.status}
                  </span>
                </div>
              ))}
            </div>
            <div className="p-4 border-t border-border">
              <span className="text-xs font-mono text-muted-foreground uppercase tracking-wide">Recent activity</span>
              <div className="mt-3 space-y-2">
                {[
                  { action: "Query executed", user: "admin@company.io", time: "2s ago" },
                  { action: "Schema modified", user: "dev@company.io", time: "5m ago" },
                  { action: "Backup completed", user: "system", time: "1h ago" },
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

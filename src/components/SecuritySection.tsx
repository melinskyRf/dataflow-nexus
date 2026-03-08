import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Lock, Users, Eye, FileText } from "lucide-react";

const securityFeatures = [
  {
    icon: Lock,
    title: "Encrypted Connections",
    description: "All database connections use TLS/SSL encryption with certificate validation.",
  },
  {
    icon: Users,
    title: "Access Control",
    description: "Granular role-based permissions with team management and SSO support.",
  },
  {
    icon: Eye,
    title: "Activity Monitoring",
    description: "Real-time monitoring of all database access and query execution.",
  },
  {
    icon: FileText,
    title: "Audit Logs",
    description: "Comprehensive audit trails for compliance and forensic analysis.",
  },
];

const SecuritySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-32 relative" ref={ref}>
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-neon-blue/5 rounded-full blur-[150px] -translate-y-1/2" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-mono text-neon-cyan tracking-wider uppercase">Security</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-6">
              Enterprise-Grade{" "}
              <span className="neon-gradient-text">Security</span>
            </h2>
            <p className="text-muted-foreground mb-8">
              Your data security is our top priority. Every connection is encrypted, every access is logged, and every permission is enforced.
            </p>
            <div className="space-y-6">
              {securityFeatures.map((f, i) => (
                <motion.div
                  key={f.title}
                  className="flex gap-4 items-start"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
                >
                  <div className="w-10 h-10 rounded-lg bg-muted/50 flex items-center justify-center shrink-0">
                    <f.icon className="w-5 h-5 text-neon-blue" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">{f.title}</h4>
                    <p className="text-sm text-muted-foreground">{f.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="glass-card p-8 relative"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {/* Security visual */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
                <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                <span className="text-sm font-mono">TLS 1.3 • AES-256 Encryption</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
                <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                <span className="text-sm font-mono">SOC 2 Type II Compliant</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
                <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                <span className="text-sm font-mono">GDPR & HIPAA Ready</span>
              </div>
              <div className="border-t border-border pt-4 mt-4">
                <div className="text-xs text-muted-foreground font-mono mb-2">Latest Activity</div>
                {[
                  { action: "Query executed", user: "admin@corp.io", time: "2s ago" },
                  { action: "Schema modified", user: "dev@corp.io", time: "5m ago" },
                  { action: "Backup completed", user: "system", time: "1h ago" },
                ].map((log) => (
                  <div key={log.time} className="flex justify-between text-xs py-1.5 text-muted-foreground">
                    <span>{log.action} — <span className="text-neon-cyan">{log.user}</span></span>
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

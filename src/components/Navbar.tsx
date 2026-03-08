import { useState, useEffect, useRef } from "react";
import { Command, Menu, X, ChevronDown, Layers, BarChart3, Shield, Zap, Database, Globe } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ThemeToggle from "./ThemeToggle";

const serviceItems = [
  { icon: Database, label: "Data Pipelines", desc: "Ingestão e transformação em tempo real" },
  { icon: BarChart3, label: "Analytics", desc: "Dashboards e métricas avançadas" },
  { icon: Shield, label: "Security", desc: "Criptografia e compliance integrados" },
  { icon: Zap, label: "Automations", desc: "Workflows inteligentes e triggers" },
  { icon: Layers, label: "Integrations", desc: "Conecte com 200+ plataformas" },
  { icon: Globe, label: "Edge Network", desc: "CDN global de baixa latência" },
];

const navLinks = [
  { label: "Home", href: "#" },
  { label: "Services", href: "#", hasDropdown: true },
  { label: "Reviews", href: "#" },
  { label: "Contact us", href: "#" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const handleMouseEnter = () => {
    clearTimeout(timeoutRef.current);
    setServicesOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setServicesOpen(false), 150);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-card/90 backdrop-blur-xl border-b border-border/40 shadow-sm"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 bg-foreground rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
              <Command className="w-4 h-4 text-background" strokeWidth={2.5} />
            </div>
            <span className="font-heading font-semibold text-[17px] text-foreground tracking-tight">
              Datacore
            </span>
          </a>

          {/* Center Nav Links — Desktop */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) =>
              link.hasDropdown ? (
                <div
                  key={link.label}
                  className="relative"
                  ref={dropdownRef}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  <button
                    className="flex items-center gap-1 px-3.5 py-2 text-[13.5px] font-button text-muted-foreground hover:text-foreground transition-colors duration-200 rounded-lg hover:bg-accent/50"
                    onClick={() => setServicesOpen((v) => !v)}
                  >
                    {link.label}
                    <motion.div
                      animate={{ rotate: servicesOpen ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown className="w-3.5 h-3.5 opacity-50" />
                    </motion.div>
                  </button>

                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.96 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[420px] p-2 rounded-xl border border-border/60 bg-card/95 backdrop-blur-2xl shadow-xl shadow-black/[0.06]"
                      >
                        <div className="grid grid-cols-2 gap-1">
                          {serviceItems.map((item) => (
                            <a
                              key={item.label}
                              href="#"
                              className="flex items-start gap-3 px-3 py-3 rounded-lg hover:bg-accent/60 transition-colors duration-150 group/item"
                            >
                              <div className="mt-0.5 w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover/item:bg-primary/15 transition-colors duration-150">
                                <item.icon className="w-4 h-4 text-primary" />
                              </div>
                              <div className="min-w-0">
                                <div className="text-[13px] font-button font-medium text-foreground/90 group-hover/item:text-foreground transition-colors">
                                  {item.label}
                                </div>
                                <div className="text-[11.5px] text-muted-foreground leading-snug mt-0.5">
                                  {item.desc}
                                </div>
                              </div>
                            </a>
                          ))}
                        </div>

                        <div className="mt-1.5 pt-2 border-t border-border/40">
                          <a
                            href="#"
                            className="flex items-center justify-between px-3 py-2 rounded-lg text-[12.5px] font-button text-muted-foreground hover:text-foreground hover:bg-accent/40 transition-colors duration-150"
                          >
                            Ver todos os serviços
                            <ChevronDown className="w-3.5 h-3.5 -rotate-90" />
                          </a>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  className="flex items-center gap-1 px-3.5 py-2 text-[13.5px] font-button text-muted-foreground hover:text-foreground transition-colors duration-200 rounded-lg hover:bg-accent/50"
                >
                  {link.label}
                </a>
              )
            )}
          </div>

          {/* Right CTA — Desktop */}
          <div className="hidden md:flex items-center gap-2.5">
            <ThemeToggle />
            <a
              href="#"
              className="px-4 py-2 text-[13px] font-button text-muted-foreground hover:text-foreground rounded-lg border border-border/60 bg-card/60 backdrop-blur-md hover:bg-accent/50 hover:border-border transition-all duration-200"
            >
              Sign In
            </a>
            <a
              href="#"
              className="px-5 py-2 text-[13px] font-button font-semibold text-primary-foreground rounded-lg bg-primary hover:bg-primary/90 transition-all duration-200 shadow-sm shadow-primary/10"
            >
              Get Started
            </a>
          </div>

          {/* Hamburger — Mobile */}
          <button
            className="md:hidden p-2 text-muted-foreground hover:text-foreground transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-background/98 backdrop-blur-xl flex flex-col items-center justify-center overflow-y-auto py-20"
          >
            {/* Theme toggle mobile */}
            <div className="absolute top-5 right-5 flex items-center gap-2">
              <ThemeToggle />
              <button
                className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col items-center gap-5 mb-10">
              {navLinks.map((link, i) =>
                link.hasDropdown ? (
                  <div key={link.label} className="flex flex-col items-center">
                    <motion.button
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.05 * i, duration: 0.3 }}
                      className="text-2xl font-heading font-medium text-foreground/80 hover:text-foreground transition-colors duration-200 flex items-center gap-2"
                      onClick={() => setMobileServicesOpen((v) => !v)}
                    >
                      {link.label}
                      <motion.div
                        animate={{ rotate: mobileServicesOpen ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ChevronDown className="w-5 h-5 opacity-40" />
                      </motion.div>
                    </motion.button>

                    <AnimatePresence>
                      {mobileServicesOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: "easeOut" }}
                          className="overflow-hidden w-72 mt-3"
                        >
                          <div className="flex flex-col gap-1 p-2 rounded-xl border border-border/50 bg-card/80">
                            {serviceItems.map((item) => (
                              <a
                                key={item.label}
                                href="#"
                                className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-accent/60 transition-colors"
                                onClick={() => setMobileOpen(false)}
                              >
                                <item.icon className="w-4 h-4 text-primary shrink-0" />
                                <span className="text-[14px] font-button text-muted-foreground">{item.label}</span>
                              </a>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 * i, duration: 0.3 }}
                    className="text-2xl font-heading font-medium text-foreground/80 hover:text-foreground transition-colors duration-200"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </motion.a>
                )
              )}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.3 }}
              className="flex flex-col gap-3 w-56"
            >
              <a
                href="#"
                className="text-center px-5 py-3 text-[15px] font-button text-muted-foreground rounded-xl border border-border/60 bg-card/60 hover:bg-accent/50 transition-all duration-200"
                onClick={() => setMobileOpen(false)}
              >
                Sign In
              </a>
              <a
                href="#"
                className="text-center px-5 py-3 text-[15px] font-button font-semibold text-primary-foreground rounded-xl bg-primary hover:bg-primary/90 transition-all duration-200 shadow-sm shadow-primary/10"
                onClick={() => setMobileOpen(false)}
              >
                Get Started
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;

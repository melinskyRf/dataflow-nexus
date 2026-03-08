import { useState, useEffect } from "react";
import { Database, Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const navItems = ["Produto", "Funcionalidades", "Preços", "Docs"];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-card/85 backdrop-blur-lg border-b border-border/50 shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 h-14 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2">
          <Database className="w-5 h-5 text-primary" />
          <span className="font-semibold text-foreground">DataFlow</span>
        </a>

        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <a key={item} href="#" className="text-[13px] text-muted-foreground hover:text-foreground transition-colors duration-200">
              {item}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-2">
          <ThemeToggle />
          <a href="#" className="text-[13px] text-muted-foreground hover:text-foreground transition-colors duration-200 px-3 py-1.5">
            Entrar
          </a>
          <a href="#" className="text-[13px] font-semibold bg-primary text-primary-foreground px-5 py-2 rounded-lg hover:opacity-90 transition-all duration-300 shadow-sm shadow-primary/15">
            Começar grátis
          </a>
        </div>

        <button className="md:hidden text-foreground" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-card/95 backdrop-blur-lg border-b border-border/50 px-6 py-4 space-y-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground">Tema</span>
            <ThemeToggle />
          </div>
          {navItems.map((item) => (
            <a key={item} href="#" className="block text-sm text-muted-foreground" onClick={() => setMobileOpen(false)}>
              {item}
            </a>
          ))}
          <a href="#" className="block text-sm font-semibold bg-primary text-primary-foreground text-center px-4 py-2.5 rounded-lg">
            Começar grátis
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

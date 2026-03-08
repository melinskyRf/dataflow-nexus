import { useState, useEffect } from "react";
import { Database, Menu, X } from "lucide-react";

const navItems = ["Product", "Features", "Pricing", "Docs"];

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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled ? "bg-background/80 backdrop-blur-md border-b border-border shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 h-14 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2">
          <Database className="w-5 h-5 text-brand" />
          <span className="font-semibold text-foreground">DataFlow</span>
        </a>

        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <a key={item} href="#" className="text-[13px] text-muted-foreground hover:text-foreground transition-colors">
              {item}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-2">
          <a href="#" className="text-[13px] text-muted-foreground hover:text-foreground transition-colors px-3 py-1.5">
            Log in
          </a>
          <a href="#" className="text-[13px] font-medium bg-primary text-primary-foreground px-4 py-1.5 rounded-md hover:opacity-90 transition-opacity">
            Get Started
          </a>
        </div>

        <button className="md:hidden text-foreground" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-background border-b border-border px-6 py-4 space-y-3">
          {navItems.map((item) => (
            <a key={item} href="#" className="block text-sm text-muted-foreground" onClick={() => setMobileOpen(false)}>
              {item}
            </a>
          ))}
          <a href="#" className="block text-sm font-medium bg-primary text-primary-foreground text-center px-4 py-2 rounded-md">
            Get Started
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

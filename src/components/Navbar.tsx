import { useState, useEffect } from "react";
import { Command, Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", href: "#" },
  { label: "Services", href: "#", hasDropdown: true },
  { label: "Reviews", href: "#" },
  { label: "Contact us", href: "#" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[rgba(20,17,30,0.85)] backdrop-blur-xl border-b border-[rgba(164,132,215,0.2)] shadow-lg shadow-black/10"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
              <Command className="w-4.5 h-4.5 text-black" strokeWidth={2.5} />
            </div>
            <span className="font-heading font-semibold text-[17px] text-white tracking-tight">
              Datacore
            </span>
          </a>

          {/* Center Nav Links — Desktop */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="flex items-center gap-1 px-3.5 py-2 text-[13.5px] font-button text-white/60 hover:text-white transition-colors duration-200 rounded-lg hover:bg-white/[0.04]"
              >
                {link.label}
                {link.hasDropdown && <ChevronDown className="w-3.5 h-3.5 opacity-50" />}
              </a>
            ))}
          </div>

          {/* Right CTA — Desktop */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="#"
              className="px-4 py-2 text-[13px] font-button text-white/80 hover:text-white rounded-lg border border-[rgba(164,132,215,0.35)] bg-[rgba(85,80,110,0.3)] backdrop-blur-md hover:bg-[rgba(85,80,110,0.5)] hover:border-[rgba(164,132,215,0.55)] transition-all duration-200"
            >
              Sign In
            </a>
            <a
              href="#"
              className="px-5 py-2 text-[13px] font-button font-semibold text-white rounded-lg bg-[#7b39fc] hover:bg-[#6a2ce0] transition-all duration-200 shadow-md shadow-[#7b39fc]/20"
            >
              Get Started
            </a>
          </div>

          {/* Hamburger — Mobile */}
          <button
            className="md:hidden p-2 text-white/70 hover:text-white transition-colors"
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
            className="fixed inset-0 z-40 bg-[rgba(10,8,18,0.97)] backdrop-blur-xl flex flex-col items-center justify-center"
          >
            <nav className="flex flex-col items-center gap-6 mb-10">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.3 }}
                  className="text-2xl font-heading font-medium text-white/80 hover:text-white transition-colors duration-200 flex items-center gap-2"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                  {link.hasDropdown && <ChevronDown className="w-5 h-5 opacity-40" />}
                </motion.a>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.3 }}
              className="flex flex-col gap-3 w-56"
            >
              <a
                href="#"
                className="text-center px-5 py-3 text-[15px] font-button text-white/80 rounded-xl border border-[rgba(164,132,215,0.35)] bg-[rgba(85,80,110,0.3)] backdrop-blur-md hover:bg-[rgba(85,80,110,0.5)] transition-all duration-200"
                onClick={() => setMobileOpen(false)}
              >
                Sign In
              </a>
              <a
                href="#"
                className="text-center px-5 py-3 text-[15px] font-button font-semibold text-white rounded-xl bg-[#7b39fc] hover:bg-[#6a2ce0] transition-all duration-200 shadow-lg shadow-[#7b39fc]/25"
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

"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Overview", href: "#overview" },
  { label: "How It Works", href: "#workflow" },
  { label: "Live Demo", href: "#demo" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Integration", href: "#integration" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-xl shadow-lg shadow-lloyds-blue/5"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3">
            <div className="flex items-center">
              <img
                src="/lloyds-logo.png"
                alt="Lloyds Banking Group"
                width={178}
                height={100}
                fetchPriority="high"
                className={`h-10 w-auto transition-all ${
                  scrolled ? "" : "brightness-0 invert"
                }`}
              />
            </div>
            <span
              className={`text-xs font-medium px-2 py-0.5 rounded-full transition-colors ${
                scrolled
                  ? "bg-lloyds-light text-lloyds-blue"
                  : "bg-white/15 text-white/80"
              }`}
            >
              × Devin
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-lloyds-accent ${
                  scrolled ? "text-lloyds-slate" : "text-white/80"
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="rounded-full bg-lloyds-blue px-5 py-2 text-sm font-semibold text-white transition-all hover:bg-lloyds-dark hover:shadow-lg hover:shadow-lloyds-blue/25"
            >
              Request Demo
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? (
              <X className={scrolled ? "text-lloyds-dark" : "text-white"} size={24} />
            ) : (
              <Menu className={scrolled ? "text-lloyds-dark" : "text-white"} size={24} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-t border-lloyds-blue/10 shadow-xl">
          <div className="px-6 py-4 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block text-sm font-medium text-lloyds-slate hover:text-lloyds-blue hover:bg-lloyds-light/50 transition-colors py-3 px-3 rounded-lg min-h-[44px] flex items-center"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="block rounded-full bg-lloyds-blue px-5 py-2.5 text-sm font-semibold text-white text-center mt-3"
            >
              Request Demo
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

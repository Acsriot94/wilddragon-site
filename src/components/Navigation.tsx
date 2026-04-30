"use client";

import { useState, useEffect } from "react";
import { Menu, X, Clapperboard } from "lucide-react";
import Image from "next/image";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track active section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { threshold: 0.3, rootMargin: "-80px 0px -40% 0px" }
    );

    const sections = document.querySelectorAll("section[id]");
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/95 backdrop-blur-lg shadow-sm py-3.5"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 group">
          <Image
            src="/images/dragon-mark.png"
            alt="Wild Dragon"
            width={36}
            height={36}
            className={`logo-silhouette transition-all duration-300 ${scrolled ? "brightness-0" : ""}`}
          />
          <span
            className={`font-mono text-[11px] tracking-[0.2em] uppercase transition-colors duration-300 ${
              scrolled ? "text-primary" : "text-white"
            }`}
          >
            Wild Dragon
          </span>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-[13px] font-medium transition-all duration-200 relative ${
                scrolled
                  ? activeSection === link.href
                    ? "text-accent"
                    : "text-muted hover:text-primary"
                  : activeSection === link.href
                    ? "text-white"
                    : "text-white/60 hover:text-white"
              }`}
            >
              {link.label}
              {activeSection === link.href && (
                <span className="absolute -bottom-1 left-0 right-0 h-px bg-accent" />
              )}
            </a>
          ))}

          {/* Film / Operator link */}
          <a
            href="https://www.wilddragon.net"
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center gap-1.5 text-[12px] font-medium transition-all duration-200 ${
              scrolled
                ? "text-muted hover:text-primary"
                : "text-white/60 hover:text-white"
            }`}
          >
            <Clapperboard size={14} />
            Film Work
          </a>

          <a
            href="#contact"
            className={`ml-2 px-5 py-2 text-[12px] font-medium rounded-md transition-all duration-200 ${
              scrolled
                ? "bg-accent text-white hover:bg-accent-light"
                : "bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm"
            }`}
          >
            Hire Me
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden relative z-50"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <X className="text-primary" size={22} />
          ) : (
            <Menu
              className={`transition-colors duration-300 ${scrolled ? "text-primary" : "text-white"}`}
              size={22}
            />
          )}
        </button>
      </div>

      {/* Mobile menu - full overlay */}
      <div
        className={`md:hidden fixed inset-0 bg-white z-40 transition-all duration-300 ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`text-2xl font-light text-primary hover:text-accent transition-all duration-300 ${
                mobileOpen
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: mobileOpen ? `${i * 80 + 100}ms` : "0ms" }}
            >
              {link.label}
            </a>
          ))}

          {/* Film Work — mobile */}
          <a
            href="https://www.wilddragon.net"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className={`flex items-center gap-2 text-xl font-light text-muted hover:text-accent transition-all duration-300 ${
              mobileOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: mobileOpen ? `${navLinks.length * 80 + 100}ms` : "0ms" }}
          >
            <Clapperboard size={18} />
            Film Work
          </a>

          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className={`mt-4 px-8 py-3.5 bg-accent text-white text-base font-medium rounded-md transition-all duration-300 ${
              mobileOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: mobileOpen ? `${(navLinks.length + 1) * 80 + 100}ms` : "0ms" }}
          >
            Hire Me
          </a>
        </div>
      </div>
    </nav>
  );
}

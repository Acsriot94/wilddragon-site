"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import Image from "next/image";

const roles = [
  "Broadcast Systems Integration",
  "Production Facility Design",
  "IP & Cloud Production",
  "Extended Reality Stages",
];

export default function Hero() {
  const [loaded, setLoaded] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    if (isTyping) {
      if (displayText.length < currentRole.length) {
        const timer = setTimeout(() => {
          setDisplayText(currentRole.slice(0, displayText.length + 1));
        }, 50);
        return () => clearTimeout(timer);
      } else {
        const timer = setTimeout(() => setIsTyping(false), 2500);
        return () => clearTimeout(timer);
      }
    } else {
      if (displayText.length > 0) {
        const timer = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1));
        }, 25);
        return () => clearTimeout(timer);
      } else {
        setRoleIndex((prev) => (prev + 1) % roles.length);
        setIsTyping(true);
      }
    }
  }, [displayText, isTyping, roleIndex]);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-primary">
      {/* Hero background photo */}
      <div className="absolute inset-0">
        <Image
          src="/images/photos/production-switcher.jpg"
          alt="Production switcher panel in a broadcast control room"
          fill
          className="object-cover opacity-20"
          priority
        />
      </div>

      {/* Subtle grid overlay */}
      <div className="absolute inset-0 opacity-[0.04]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(59, 130, 246, 0.4) 1px, transparent 1px),
              linear-gradient(90deg, rgba(59, 130, 246, 0.4) 1px, transparent 1px)
            `,
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/40 to-primary" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/50 via-transparent to-primary/50" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Logo */}
        <div
          className={`mb-10 transition-all duration-1000 ease-out ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <Image
            src="/images/wild-dragon-logo.png"
            alt="Wild Dragon — Zachary Gaetano"
            width={220}
            height={62}
            className="mx-auto logo-silhouette opacity-90"
            priority
          />
        </div>

        {/* Animated role tagline — static version for crawlers */}
        <div
          className={`h-5 mb-10 transition-all duration-1000 delay-150 ease-out ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {/* Visible animated text */}
          <p className="font-mono text-[10px] tracking-[0.35em] uppercase text-accent/80" aria-hidden="true">
            {displayText}
            <span className="animate-pulse ml-0.5 text-accent/40">|</span>
          </p>
          {/* Screen-reader / crawler accessible static version */}
          <p className="sr-only">
            {roles.join(" · ")}
          </p>
        </div>

        {/* Name */}
        <h1
          className={`text-5xl md:text-6xl lg:text-7xl font-light text-white leading-[1.05] mb-8 transition-all duration-1000 delay-300 ease-out ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          Zachary
          <br />
          <span className="font-semibold tracking-tight">Gaetano</span>
        </h1>

        {/* Accent line */}
        <div
          className={`mx-auto mb-8 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent transition-all duration-1000 delay-400 ease-out ${
            loaded ? "opacity-100 w-24" : "opacity-0 w-0"
          }`}
        />

        {/* Description */}
        <p
          className={`text-base md:text-lg text-neutral-500 max-w-xl mx-auto leading-relaxed mb-12 transition-all duration-1000 delay-500 ease-out ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          Designing and integrating broadcast production facilities for
          sports, corporate, aerospace, and financial organizations.
        </p>

        {/* CTAs */}
        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-3 transition-all duration-1000 delay-[650ms] ease-out ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <a
            href="#projects"
            className="px-7 py-3 bg-accent text-white text-sm font-medium rounded-md hover:bg-accent-light transition-all duration-200 hover:shadow-lg hover:shadow-accent/20"
          >
            View Projects
          </a>
          <a
            href="mailto:zgaetano@wilddragon.net"
            className="px-7 py-3 border border-neutral-700 text-neutral-400 text-sm font-medium rounded-md hover:border-neutral-500 hover:text-neutral-200 transition-all duration-200"
          >
            Get in Touch
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#clients"
        aria-label="Scroll to clients"
        className={`absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-all duration-1000 delay-[800ms] ease-out ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      >
        <span className="text-[9px] font-mono tracking-[0.25em] uppercase text-neutral-700">
          Scroll
        </span>
        <ChevronDown size={16} className="text-neutral-600 animate-bounce" />
      </a>
    </section>
  );
}

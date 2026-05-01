"use client";

import { useState } from "react";
import Image from "next/image";
import ScrollReveal from "./ScrollReveal";
import { X, Camera, Film, Package, Monitor } from "lucide-react";

const REEL_URL = "https://player.vimeo.com/video/225920311?h=0&badge=0&autopause=0&player_id=0&app_id=58479";

// Drop on-set stills into /public/images/on-set/ and add them here
const photos: { src: string; alt: string; caption: string }[] = [];

const credits = [
  { title: "Bethesda Fallout Day", role: "1st AC", format: "Corporate / Event", year: "2025" },
  { title: "ZeniMax Elder Scrolls Online Update", role: "1st AC", format: "Corporate", year: "2025" },
  { title: "Palo Alto Ad", role: "Arri Trinity Operator", format: "Commercial", year: "2025" },
  { title: "Street Fighter DLC Ad", role: "Arri Trinity Operator", format: "Commercial", year: "2025" },
  { title: "Chase Small Business Promo", role: "Arri Trinity Operator", format: "Commercial", year: "2025" },
  { title: "ZeniMax Elder Scrolls Online Update", role: "1st AC", format: "Corporate", year: "2024" },
  { title: "Joe Vogel For Congress", role: "Camera Op / Trinity Op", format: "Political", year: "2024" },
  { title: "I Am a Champion", role: "Camera Op / Trinity Op", format: "Sports", year: "2023" },
  { title: "Washington Commanders Schedule Release", role: "Director of Photography", format: "Sports", year: "2023" },
  { title: "Stephen Sharer – MIDNIGHT", role: "DP / Trinity Operator", format: "Narrative", year: "2023" },
  { title: "Stephen Sharer – YOU and I", role: "DP / Trinity Operator", format: "Narrative", year: "2023" },
  { title: "A Chocolate Lens", role: "Camera Operator", format: "Narrative", year: "2023" },
  { title: "Capital One: Pride Month", role: "Director of Photography", format: "Corporate", year: "2021" },
  { title: "Tafon Nchukwi: My Goal Is to Be UFC Champion", role: "Camera Operator", format: "Sports Doc", year: "2020" },
  { title: "Tinder", role: "Director of Photography", format: "Commercial", year: "2020" },
  { title: "Conewago", role: "DP / Editor", format: "Documentary", year: "2020" },
  { title: "In Memoriam", role: "Director of Photography", format: "Documentary", year: "2019" },
];

const gear = [
  {
    category: "Cinema Cameras",
    icon: Camera,
    items: [
      "RED Komodo-X",
      "RED DSMC3 V-Raptor-X 8K VV + 6K S35 Dual-Format (Canon RF)",
    ],
  },
  {
    category: "Lenses",
    icon: Film,
    items: [
      "Mamiya 645 Sekor C PL 7 Lens Set",
      "Mamiya 645 Sekor C 35mm",
      "Mamiya 645 Sekor C 110mm",
      "Mamiya 645 Sekor C 150mm",
      "16-30mm / 28-75mm / 75-180mm T2.9 Zoom Set",
    ],
  },
  {
    category: "Monitoring & Transmission",
    icon: Monitor,
    items: [
      "SmallHD DSMC3 7\"",
      "SmallHD Cine7 with Bolt 6 1500RX",
      "Teradek Bolt 6 Max XT Kit (TX + RX)",
      "DJI SDR Transmission",
    ],
  },
  {
    category: "Camera Support",
    icon: Package,
    items: [
      "Arri Trinity — Certified Owner & Operator",
      "Dana Dolly Kit (8 / 4ft Speedrail, 2× Matthews Stands)",
      "DJI Focus Pro All In One",
    ],
  },
];

export default function OnSet() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <>
      <section id="on-set" className="py-28 md:py-36 bg-surface">
        <div className="max-w-6xl mx-auto px-6 space-y-24">

          {/* ── Header ── */}
          <ScrollReveal>
            <div className="max-w-3xl">
              <div className="w-10 h-px bg-accent mb-6" />
              <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-accent mb-4">
                On Set
              </p>
              <h2 className="text-3xl md:text-4xl font-semibold text-primary leading-tight mb-5">
                Camera Operator &amp; DP,{" "}
                <span className="font-light">Washington DC.</span>
              </h2>
              <p className="text-muted leading-relaxed">
                Certified Arri Trinity owner and operator with RED camera packages and
                specialized live production gear — from run-and-gun documentary to
                multi-camera sports and political campaigns. Available for commercial,
                corporate, sports, and narrative work throughout the DMV.
              </p>
            </div>
          </ScrollReveal>

          {/* ── Reel ── */}
          <ScrollReveal>
            <div>
              <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-accent mb-6">
                Reel
              </p>
              <div style={{ padding: "56.25% 0 0 0", position: "relative" }}>
                <iframe
                  src={REEL_URL}
                  style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
                  className="rounded-xl border border-neutral-200/80 shadow-lg shadow-neutral-200/40"
                  allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
                  allowFullScreen
                  title="Zachary Gaetano — Camera Operator & DP Showreel"
                />
              </div>
            </div>
          </ScrollReveal>

          {/* ── Credits ── */}
          <ScrollReveal>
            <div>
              <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-accent mb-6">
                Selected Credits
              </p>
              <div className="divide-y divide-neutral-100">
                {credits.map((credit, i) => (
                  <div
                    key={i}
                    className="grid grid-cols-2 md:grid-cols-4 gap-2 py-4 hover:bg-surface-dark -mx-3 px-3 rounded-lg transition-colors duration-200"
                  >
                    <span className="text-sm font-medium text-primary">{credit.title}</span>
                    <span className="text-sm text-muted">{credit.role}</span>
                    <span className="text-sm text-muted hidden md:block">{credit.format}</span>
                    <span className="font-mono text-[11px] text-muted text-right md:text-left">{credit.year}</span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* ── Photo Gallery — add images to /public/images/on-set/ to enable ── */}
          {photos.length > 0 && (
            <div>
              <ScrollReveal>
                <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-accent mb-6">
                  On Set
                </p>
              </ScrollReveal>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
                {photos.map((photo, i) => (
                  <ScrollReveal key={photo.src} delay={i * 60}>
                    <button
                      onClick={() => setLightbox(i)}
                      className="group relative block w-full overflow-hidden rounded-lg cursor-pointer"
                    >
                      <div className="relative h-44 md:h-56 w-full">
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                          sizes="33vw"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
                        {photo.caption && (
                          <div className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <span className="text-xs font-medium text-white">{photo.caption}</span>
                          </div>
                        )}
                      </div>
                    </button>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          )}

          {/* ── Gear ── */}
          <div>
            <ScrollReveal>
              <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-accent mb-6">
                Kit
              </p>
            </ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {gear.map((g, i) => (
                <ScrollReveal key={g.category} delay={i * 100}>
                  <div className="group bg-white rounded-xl p-7 border border-neutral-200/80 hover:border-accent/20 hover:shadow-lg hover:shadow-neutral-200/50 transition-all duration-300 h-full">
                    <div className="w-11 h-11 rounded-lg bg-neutral-50 border border-neutral-100 flex items-center justify-center mb-5 group-hover:bg-accent/5 group-hover:border-accent/20 transition-all duration-300">
                      <g.icon
                        size={20}
                        className="text-neutral-400 group-hover:text-accent transition-colors duration-300"
                        strokeWidth={1.5}
                      />
                    </div>
                    <h3 className="text-base font-semibold text-primary mb-4">{g.category}</h3>
                    <ul className="space-y-2">
                      {g.items.map((item) => (
                        <li key={item} className="text-[13px] text-muted flex items-start gap-2">
                          <span className="mt-1.5 w-1 h-1 rounded-full bg-accent/40 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* ── Lightbox ── */}
      {lightbox !== null && photos.length > 0 && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-6"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-6 right-6 text-white/60 hover:text-white transition-colors"
            aria-label="Close lightbox"
          >
            <X size={28} />
          </button>
          <div
            className="relative max-w-5xl w-full max-h-[85vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={photos[lightbox].src}
              alt={photos[lightbox].alt}
              width={1200}
              height={800}
              className="object-contain w-full h-auto max-h-[80vh] rounded-lg"
            />
            {photos[lightbox].caption && (
              <p className="text-center text-sm text-white/70 mt-4">
                {photos[lightbox].caption}
              </p>
            )}
          </div>
          {lightbox > 0 && (
            <button
              onClick={(e) => { e.stopPropagation(); setLightbox(lightbox - 1); }}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
              aria-label="Previous photo"
            >&#8249;</button>
          )}
          {lightbox < photos.length - 1 && (
            <button
              onClick={(e) => { e.stopPropagation(); setLightbox(lightbox + 1); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
              aria-label="Next photo"
            >&#8250;</button>
          )}
        </div>
      )}
    </>
  );
}

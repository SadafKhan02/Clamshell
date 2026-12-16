"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  FileText,
} from "lucide-react";

export function HeroSection() {
  const backgrounds = [
    "/hero1.jpeg",
    "/hero2.jpeg",
    "/hero3.jpeg",
    "/hero4.jpeg",
  ];
  const [activeBackground, setActiveBackground] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveBackground((current) => (current + 1) % backgrounds.length);
    }, 3000);

    return () => window.clearInterval(timer);
  }, [paused, backgrounds.length]);

  return (
    <section
      id="home"
      aria-label="Clamshell Infrastructure manufacturing images"
      className="relative w-full overflow-hidden border-b border-[#E3D7C8]/70 bg-[#1A1614] py-10 pb-16 sm:py-14 sm:pb-20 md:py-20 md:pb-24"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
    >
      <div className="absolute inset-0" aria-hidden="true">
        {backgrounds.map((src, index) => (
          <Image
            key={src}
            src={src}
            alt=""
            fill
            priority={index === 0}
            sizes="100vw"
            className={`object-cover object-center transition-opacity duration-1000 motion-reduce:transition-none ${
              activeBackground === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(110deg,rgba(20,15,13,0.68)_0%,rgba(38,25,20,0.48)_48%,rgba(19,24,31,0.38)_100%),linear-gradient(0deg,rgba(14,14,16,0.24),transparent_65%)]"
      />
      {/* Background Decorative Blueprint Lines */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] opacity-[0.04] [background-size:24px_24px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Announcement Badge */}
        <div className="flex justify-center">
          <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-2xl border border-white/35 bg-[#1A1614]/75 px-3 py-2 text-center text-[10px] font-bold leading-tight text-white shadow-lg shadow-black/20 backdrop-blur-sm sm:gap-2 sm:rounded-full sm:px-4 sm:py-1.5 sm:text-xs">
            <span className="flex h-2 w-2 rounded-full bg-[#D96B4F] animate-pulse" />
            <span className="max-w-full">CLAMSHELL INFRASTRUCTURE PRIVATE LIMITED</span>
            <span className="hidden text-white/60 sm:inline">•</span>
            <span className="font-bold uppercase tracking-wider text-white">
             SHAPE PERFECT
            </span>
          </div>
        </div>

        {/* Hero Main Headline & Subtitle */}
        <div className="mx-auto mt-5 max-w-4xl text-center sm:mt-6">
          <h1 className="text-[clamp(2rem,8vw,3.75rem)] font-extrabold leading-[1.08] tracking-tight text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.55)] sm:leading-[1.12]">
           Powering Infrastructure. Strengthening Connections.
          </h1>
          <h5 className="mt-4 text-lg font-bold text-white sm:text-xl md:text-2xl">
            PSC POLES | RAIL POLES | WIRES | CABLES | CONDUCTORS
          </h5>
          <p className="mx-auto mt-4 max-w-3xl text-base font-semibold leading-relaxed text-white [text-shadow:0_2px_8px_rgba(0,0,0,0.8)] sm:mt-5 sm:text-lg md:text-xl">
           Clamshell Infrastructure manufactures and supplies quality PSC poles and rail poles, along with wires, cables and conductors. 
          </p>

          {/* Action CTAs */}
          <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:mt-8 sm:flex-row sm:items-center sm:gap-4">
            <Link
              href="/product"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[#D96B4F] px-7 py-3.5 text-sm sm:text-base font-bold text-white shadow-md hover:bg-[#C4573B] hover:shadow-lg hover:shadow-[#D96B4F]/25 transition-all duration-200 active:scale-[0.98]"
            >
              <span>Explore Products</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="#quote-tool"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-[#785135] bg-white px-7 py-3.5 text-sm sm:text-base font-bold text-[#785135] hover:bg-[#F6F1EC] hover:border-[#4A2D1A] transition-all duration-200 active:scale-[0.98]"
            >
              <span>Technical Pole Configurator</span>
              <ChevronRight className="h-4 w-4" />
            </Link>

            <Link
              href="#downloads"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-[#C8B4A2] bg-[#FAF7F2] px-5 py-3.5 text-sm font-semibold text-[#4A2D1A] hover:bg-white transition-all duration-200"
            >
              <FileText className="h-4 w-4 text-[#D96B4F]" />
              <span>Brochure</span>
            </Link>
          </div>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-5 z-10 flex justify-center gap-2 sm:bottom-7" aria-label="Choose hero background">
        {backgrounds.map((src, index) => (
          <button
            key={src}
            type="button"
            aria-label={`Show background image ${index + 1}`}
            aria-pressed={activeBackground === index}
            onClick={() => setActiveBackground(index)}
            className={`h-2.5 rounded-full border border-white/80 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black ${
              activeBackground === index ? "w-8 bg-[#D96B4F]" : "w-2.5 bg-white/55 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </section>
  );
}

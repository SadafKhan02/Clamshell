"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Cpu,
  Eye,
  Handshake,
  Leaf,
  Lightbulb,
  ShieldCheck,
  Target,
} from "lucide-react";

const sections = [
  { id: "overview", number: "01", label: "Overview" },
  { id: "history", number: "02", label: "History" },
  { id: "mission", number: "03", label: "Mission & Vision" },
] as const;

export function AboutPage() {
  const [activeSection, setActiveSection] = useState("overview");

  useEffect(() => {
    const navigateFromHash = () => {
      const hash = window.location.hash.slice(1);
      if (sections.some((section) => section.id === hash)) {
        setActiveSection(hash);
        window.requestAnimationFrame(() => {
          document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
        });
      }
    };

    navigateFromHash();
    window.addEventListener("hashchange", navigateFromHash);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveSection(visible[0].target.id);
      },
      { rootMargin: "-150px 0px -48% 0px", threshold: [0.12, 0.35, 0.65] },
    );

    sections.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => {
      window.removeEventListener("hashchange", navigateFromHash);
      observer.disconnect();
    };
  }, []);

  const navigateToSection = (id: string) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    window.history.pushState(null, "", `/about#${id}`);
  };

  return (
    <div className="about-page w-full overflow-hidden bg-[#FAF9F6] text-[#192B29]">
      <style>{`
        .about-page .copper-text {
          background: linear-gradient(135deg, #EFAC8D 0%, #C86B47 58%, #FFD8B5 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        .about-page .metal-frame { position: relative; }
        .about-page .metal-frame::after {
          content: "";
          position: absolute;
          inset: 10px -10px -10px 10px;
          border: 1px solid rgba(200,107,71,.72);
          pointer-events: none;
        }
        .about-page .shine-card { position: relative; overflow: hidden; }
        .about-page .shine-card::before {
          content: "";
          position: absolute;
          z-index: 3;
          top: -30%;
          left: -75%;
          width: 40%;
          height: 160%;
          transform: rotate(18deg);
          background: linear-gradient(90deg, transparent, rgba(255,216,181,.18), transparent);
          transition: left .65s ease;
          pointer-events: none;
        }
        .about-page .shine-card:hover::before { left: 125%; }
        .about-page .mission-grid {
          background-image:
            linear-gradient(rgba(239,172,141,.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(239,172,141,.035) 1px, transparent 1px),
            radial-gradient(circle at 50% 20%, rgba(200,107,71,.16), transparent 38%);
          background-size: 44px 44px, 44px 44px, 100% 100%;
        }
        @keyframes about-rise {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .about-page .hero-rise { animation: about-rise .75s cubic-bezier(.2,.7,.2,1) both; }
        @media (prefers-reduced-motion: reduce) {
          .about-page * { animation-duration: .01ms !important; transition-duration: .01ms !important; }
        }
      `}</style>

      <section className="relative h-[380px] overflow-hidden sm:h-[440px] lg:h-[550px]">
        <Image
          src="/images/about/hero-industrial.webp"
          alt="Cinematic modern industrial manufacturing facility"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,25,30,.92)_0%,rgba(11,25,30,.66)_52%,rgba(11,25,30,.16)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_54%,rgba(239,172,141,.12),transparent_28%)]" />
        <div className="relative mx-auto flex h-full max-w-[1440px] items-center px-4 sm:px-8 lg:px-[64px]">
          <div className="hero-rise max-w-[760px] text-white">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#FFD8B5]">
              HOME <span className="mx-2 text-white/50">/</span> ABOUT US
            </p>
            <div className="mt-3 h-px w-20 bg-[#EFAC8D] shadow-[0_0_12px_rgba(239,172,141,.7)]" />
            <h1 className="mt-5 text-[38px] font-bold leading-[1.02] tracking-[-0.035em] sm:text-[58px] lg:text-[76px]">
              Built on trust.
              <br />
              Driven by
              <br />
              <span className="text-white">excellence.</span>
            </h1>
            <p className="mt-5 max-w-[620px] text-sm leading-6 text-white/82 sm:text-base sm:leading-7">
              Engineering dependable solutions for a stronger, smarter and more sustainable infrastructure.
            </p>
            <button
              type="button"
              onClick={() => navigateToSection("overview")}
              className="mt-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors hover:text-[#EFAC8D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EFAC8D]"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#EFAC8D]/75 text-[#EFAC8D] shadow-[0_0_18px_rgba(200,107,71,.22)]">
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </span>
              Discover our story
            </button>
          </div>
        </div>
      </section>

      <nav
        aria-label="About sections"
        className="sticky top-[80px] z-30 h-[64px] border-b border-[#C86B47]/20 bg-[#203438]"
      >
        <div className="mx-auto grid h-full max-w-[1440px] grid-cols-3 px-2 sm:px-8 lg:px-[64px]">
          {sections.map((section) => (
            <button
              key={section.id}
              type="button"
              onClick={() => navigateToSection(section.id)}
              aria-current={activeSection === section.id ? "location" : undefined}
              className={`relative flex h-full items-center justify-center gap-1.5 px-1 text-[10px] font-bold uppercase tracking-[0.08em] transition-colors sm:text-xs sm:tracking-[0.12em] ${
                activeSection === section.id ? "text-[#EFAC8D]" : "text-white/78 hover:text-white"
              }`}
            >
              <span className="hidden sm:inline">{section.number}</span>
              <span className="hidden sm:inline">—</span>
              <span>{section.label}</span>
              <span
                className={`absolute bottom-0 left-[12%] h-[3px] w-[76%] origin-center bg-[#EFAC8D] shadow-[0_0_10px_rgba(239,172,141,.75)] transition-transform duration-300 ${
                  activeSection === section.id ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </button>
          ))}
        </div>
      </nav>

      <section id="overview" className="scroll-mt-[144px] bg-[#FAF9F6] py-12 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[64px]">
          <div className="grid items-center gap-8 lg:grid-cols-[52%_48%] lg:gap-10">
            <div>
              <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[#C86B47]">
                <span className="h-px w-8 bg-[#C86B47]" />
                01 / COMPANY OVERVIEW
              </p>
              <h2 className="mt-4 text-[38px] font-bold leading-[1.08] tracking-[-0.03em] sm:text-[48px] lg:text-[54px]">
                Engineering today.
                <br />
                Empowering <span className="text-[#192B29]">tomorrow.</span>
              </h2>
              <p className="mt-5 max-w-[570px] text-[15px] leading-[1.75] text-[#53625D] sm:text-base">
                At Clamshell, strong infrastructure begins with dependable engineering and a commitment to quality.
              </p>
              <p className="mt-3 max-w-[570px] text-[15px] leading-[1.75] text-[#53625D] sm:text-base">
                Delivering reliable manufacturing solutions for the evolving needs of the power and infrastructure sectors.
              </p>
              <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#C86B47] sm:text-xs">
                PRECISION. PERFORMANCE. PROGRESS.
              </p>
            </div>

            <div className="relative pb-2 pr-2 sm:pr-3">
              <div className="absolute bottom-0 right-0 h-[82%] w-[82%] bg-[#C86B47]" />
              <div className="metal-frame relative h-[300px] overflow-hidden sm:h-[380px] lg:h-[440px]">
                <Image
                  src="/images/about/company-overview.webp"
                  alt="Engineer inspecting a precast concrete utility pole facility"
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover transition-transform duration-700 hover:scale-[1.035]"
                />
              </div>
              <div className="absolute bottom-6 left-0 max-w-[220px] border-l-2 border-[#EFAC8D] bg-[#192D32] px-4 py-3 text-white shadow-[0_12px_30px_rgba(11,25,30,.18)] sm:px-5">
                <span className="block text-[9px] font-bold uppercase tracking-[0.16em] text-[#EFAC8D]">ENGINEERING WITH</span>
                <span className="mt-1 block text-sm font-bold sm:text-base">Purpose &amp; Precision</span>
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              { icon: ShieldCheck, title: "Quality First", text: "Dependable products." },
              { icon: Cpu, title: "Innovation", text: "Advanced engineering." },
              { icon: Handshake, title: "Reliability", text: "Lasting customer trust." },
            ].map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="flex min-h-[150px] items-start gap-4 rounded-[12px] border border-[#DDE2DC] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#C86B47]/55 hover:shadow-[0_10px_28px_rgba(200,107,71,.12)]"
              >
                <Icon className="h-9 w-9 shrink-0 text-[#C86B47]" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <h3 className="text-lg font-bold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#53625D]">{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative h-[220px] overflow-hidden sm:h-[280px] lg:h-[320px]">
        <Image
          src="/images/about/manufacturing-banner.webp"
          alt="Rows of prestressed concrete electrical utility poles in a manufacturing yard"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,25,30,.68),rgba(11,25,30,.42),rgba(11,25,30,.68))]" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center text-white">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#EFAC8D] sm:text-xs">PRECISION IN EVERY PROCESS</p>
          <h2 className="mt-3 text-[34px] font-bold leading-[1.08] sm:text-[46px] lg:text-[54px]">Manufacturing Strength.<br />Delivering Trust.</h2>
        </div>
      </section>

      <section id="history" className="scroll-mt-[144px] bg-[#EAECE7] py-12 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[64px]">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-10">
            <div className="metal-frame relative h-[300px] overflow-hidden sm:h-[380px] lg:h-[400px]">
              <Image
                src="/images/about/company-history.webp"
                alt="Industrial steel wire manufacturing workshop"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-[1.035]"
              />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C86B47]">02 / OUR HISTORY</p>
              <h2 className="mt-4 text-[38px] font-bold leading-[1.08] tracking-[-0.03em] sm:text-[48px]">
                A journey of strength
                <br />
                <span className="text-[#192B29]">&amp; growth.</span>
              </h2>
              <p className="mt-5 max-w-[570px] text-[15px] leading-[1.75] text-[#53625D] sm:text-base">
                Every milestone represents our dedication to engineering excellence, continuous improvement and dependable infrastructure solutions.
              </p>
              <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-[#C86B47]">OUR JOURNEY CONTINUES →</p>
            </div>
          </div>

          <div className="relative mt-10">
            <div className="absolute left-[16.666%] right-[16.666%] top-6 hidden h-px bg-[linear-gradient(90deg,#C86B47,#EFAC8D,#C86B47)] md:block" />
            <div className="grid gap-7 md:grid-cols-3 md:gap-8">
              {[
                ["CHAPTER 01", "Our Foundation", "Rooted in quality and engineering."],
                ["CHAPTER 02", "Growth & Expansion", "Strengthening manufacturing capabilities."],
                ["CHAPTER 03", "Looking Ahead", "Innovation and sustainable progress."],
              ].map(([chapter, title, text]) => (
                <div key={chapter} className="relative border-l border-[#C86B47]/50 pl-7 md:border-l-0 md:pl-0 md:text-center">
                  <div className="absolute left-[-7px] top-0 h-3.5 w-3.5 rounded-full border-[3px] border-[#EAECE7] bg-[#EFAC8D] shadow-[0_0_12px_rgba(239,172,141,.9)] md:relative md:left-auto md:top-auto md:mx-auto md:mb-5 md:h-12 md:w-12 md:border-[10px] md:border-[#EAECE7] md:ring-1 md:ring-[#C86B47]" />
                  <p className="text-[10px] font-bold tracking-[0.16em] text-[#C86B47]">{chapter}</p>
                  <h3 className="mt-2 text-lg font-bold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#53625D]">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="mission" className="mission-grid scroll-mt-[144px] bg-[#101F24] py-12 text-white sm:py-14 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[64px]">
          <div className="text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#EFAC8D]">03 / MISSION &amp; VISION</p>
            <h2 className="mt-4 text-[38px] font-bold leading-[1.08] tracking-[-0.03em] sm:text-[48px]">Engineering a Better Future.</h2>
            <p className="mt-3 text-sm text-[#C3D0D1] sm:text-base">Driven by purpose. Inspired by possibilities.</p>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            {[
              {
                image: "/images/about/mission-manufacturing.webp",
                icon: Target,
                number: "01",
                label: "OUR PURPOSE",
                title: "Our Mission",
                text: "To deliver high-quality infrastructure and manufacturing solutions through engineering expertise, responsible practices and customer-focused innovation.",
                bottom: "PURPOSE IN ACTION",
                alt: "Advanced automated industrial manufacturing machinery",
              },
              {
                image: "/images/about/vision-infrastructure.webp",
                icon: Eye,
                number: "02",
                label: "OUR AMBITION",
                title: "Our Vision",
                text: "To be a trusted name in infrastructure engineering, recognised for quality, innovation, reliability and sustainable value creation.",
                bottom: "FOCUSED ON THE FUTURE",
                alt: "Electrical transmission towers and infrastructure at sunset",
              },
            ].map(({ image, icon: Icon, number, label, title, text, bottom, alt }) => (
              <article
                key={title}
                className="shine-card flex h-full flex-col overflow-hidden rounded-[13px] border border-[#C86B47]/40 bg-[#1B3035] shadow-[0_12px_35px_rgba(0,0,0,.16)] transition-all duration-300 hover:-translate-y-1 hover:border-[#EFAC8D]/75 hover:shadow-[0_16px_38px_rgba(200,107,71,.16)]"
              >
                <div className="relative h-[220px] overflow-hidden sm:h-[240px]">
                  <Image src={image} alt={alt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover transition-transform duration-700 hover:scale-[1.04]" />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(11,25,30,.55)_100%)]" />
                  <div className="absolute -bottom-px left-5 z-10 flex h-[70px] w-[70px] items-center justify-center border border-[#EFAC8D]/50 bg-[#192D32]">
                    <Icon className="h-10 w-10 text-[#EFAC8D]" strokeWidth={1.35} aria-hidden="true" />
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#EFAC8D]">{number} / {label}</p>
                  <h3 className="mt-3 text-2xl font-bold">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#C3D0D1]">{text}</p>
                  <div className="mt-5 border-t border-white/10 pt-4">
                    <p className="flex items-center gap-2 text-[10px] font-bold tracking-[0.14em] text-[#EFAC8D]">{bottom} <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10">
            <div className="relative h-px bg-[linear-gradient(90deg,transparent,#C86B47_25%,#EFAC8D_50%,#C86B47_75%,transparent)]">
              <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-[#EFAC8D] shadow-[0_0_12px_rgba(239,172,141,.85)]" />
            </div>
            <p className="mt-7 text-center text-[26px] leading-[1.45] sm:text-[30px]">
              <span className="italic text-[#EFAC8D]">“Building more than products.</span>
              <br />
              <span className="font-semibold text-white">Building a stronger future.”</span>
            </p>
          </div>

          <div className="mt-10 grid min-h-[110px] grid-cols-1 overflow-hidden rounded-[12px] border border-white/8 bg-[#192D32] sm:grid-cols-3">
            {[
              { icon: ShieldCheck, label: "Quality" },
              { icon: Lightbulb, label: "Innovation" },
              { icon: Leaf, label: "Sustainability" },
            ].map(({ icon: Icon, label }, index) => (
              <div
                key={label}
                className={`flex min-h-[110px] items-center justify-center gap-3 px-4 transition-colors hover:bg-white/[0.025] ${
                  index > 0 ? "border-t border-white/10 sm:border-l sm:border-t-0" : ""
                }`}
              >
                <Icon className="h-8 w-8 text-[#EFAC8D]" strokeWidth={1.5} aria-hidden="true" />
                <span className="text-sm font-bold uppercase tracking-[0.12em]">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative h-[280px] overflow-hidden sm:h-[300px] lg:h-[330px]">
        <Image
          src="/images/about/cta-power-infrastructure.webp"
          alt="Modern electrical power infrastructure at golden sunset"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,25,30,.78),rgba(11,25,30,.48),rgba(11,25,30,.72))]" />
        <div className="relative mx-auto flex h-full max-w-[1440px] flex-col items-center justify-center px-4 text-center text-white">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#EFAC8D] sm:text-xs">LET&apos;S BUILD TOGETHER</p>
          <h2 className="mt-3 text-[36px] font-bold leading-[1.08] tracking-[-0.03em] sm:text-[46px] lg:text-[52px]">
            Stronger infrastructure.
            <br />
            Better tomorrow.
          </h2>
          <Link
            href="/product"
            className="group relative mt-6 inline-flex items-center gap-3 overflow-hidden rounded-[7px] bg-[linear-gradient(135deg,#EFAC8D,#C86B47)] px-6 py-3.5 text-sm font-bold text-[#101F24] shadow-[0_10px_26px_rgba(200,107,71,.22)] transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#101F24]"
          >
            <span className="absolute inset-y-0 -left-1/2 w-1/3 skew-x-[-20deg] bg-white/25 transition-all duration-700 group-hover:left-[120%]" />
            <span className="relative">Explore Our Products</span>
            <ArrowUpRight className="relative h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}

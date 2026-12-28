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
    <div className="about-page w-full overflow-hidden bg-[#FBF7F2] text-[#1A1614]">
      <style>{`
        .about-page .copper-text {
          background: linear-gradient(135deg, #D96B4F 0%, #D96B4F 58%, #F5D7CD 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        .about-page .metal-frame { position: relative; }
        .about-page .metal-frame::after {
          content: "";
          position: absolute;
          inset: 10px -10px -10px 10px;
          border: 1px solid rgba(217,107,79,.72);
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
          background: linear-gradient(90deg, transparent, rgba(245,215,205,.18), transparent);
          transition: left .65s ease;
          pointer-events: none;
        }
        .about-page .shine-card:hover::before { left: 125%; }
        .about-page .mission-grid {
          background-image:
            linear-gradient(rgba(217,107,79,.035) 1px, transparent 1px),
            linear-gradient(90deg, rgba(217,107,79,.035) 1px, transparent 1px),
            radial-gradient(circle at 50% 20%, rgba(217,107,79,.16), transparent 38%);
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
          src="/images/about/company-overview.webp"
          alt="Engineers inspecting manufacturing equipment"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(26,22,20,.92)_0%,rgba(26,22,20,.66)_52%,rgba(26,22,20,.16)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_54%,rgba(217,107,79,.12),transparent_28%)]" />
        <div className="relative mx-auto flex h-full max-w-[1440px] items-center px-4 sm:px-8 lg:px-[64px]">
          <div className="hero-rise max-w-[760px] text-white">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#F5D7CD]">
              HOME <span className="mx-2 text-white/50">/</span> ABOUT US
            </p>
            <div className="mt-3 h-px w-20 bg-[#D96B4F] shadow-[0_0_12px_rgba(217,107,79,.7)]" />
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
              className="mt-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors hover:text-[#D96B4F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96B4F]"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D96B4F]/75 text-[#D96B4F] shadow-[0_0_18px_rgba(217,107,79,.22)]">
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </span>
              Discover our story
            </button>
          </div>
        </div>
      </section>

      <nav
        aria-label="About sections"
        className="sticky top-[80px] z-30 h-[64px] border-b border-[#D96B4F]/20 bg-[#331E11]"
      >
        <div className="mx-auto grid h-full max-w-[1440px] grid-cols-3 px-2 sm:px-8 lg:px-[64px]">
          {sections.map((section) => (
            <button
              key={section.id}
              type="button"
              onClick={() => navigateToSection(section.id)}
              aria-current={activeSection === section.id ? "location" : undefined}
              className={`relative flex h-full items-center justify-center gap-1.5 px-1 text-[10px] font-bold uppercase tracking-[0.08em] transition-colors sm:text-xs sm:tracking-[0.12em] ${
                activeSection === section.id ? "text-[#D96B4F]" : "text-white/78 hover:text-white"
              }`}
            >
              <span className="hidden sm:inline">{section.number}</span>
              <span className="hidden sm:inline">—</span>
              <span>{section.label}</span>
              <span
                className={`absolute bottom-0 left-[12%] h-[3px] w-[76%] origin-center bg-[#D96B4F] shadow-[0_0_10px_rgba(217,107,79,.75)] transition-transform duration-300 ${
                  activeSection === section.id ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </button>
          ))}
        </div>
      </nav>

      <section id="overview" className="scroll-mt-[144px] bg-[#FBF7F2] py-12 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[64px]">
          <div className="grid items-center gap-8 lg:grid-cols-[52%_48%] lg:gap-10">
            <div>
              <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[#D96B4F]">
                <span className="h-px w-8 bg-[#D96B4F]" />
                01 / COMPANY OVERVIEW
              </p>
              <h2 className="mt-4 text-[38px] font-bold leading-[1.08] tracking-[-0.03em] sm:text-[48px] lg:text-[54px]">
                Engineering today.
                <br />
                Empowering <span className="text-[#1A1614]">tomorrow.</span>
              </h2>
              <p className="mt-5 max-w-[570px] text-[15px] leading-[1.75] text-[#6E635D] sm:text-base">
                At Clamshell, strong infrastructure begins with dependable engineering and a commitment to quality.
              </p>
              <p className="mt-3 max-w-[570px] text-[15px] leading-[1.75] text-[#6E635D] sm:text-base">
                Delivering reliable manufacturing solutions for the evolving needs of the power and infrastructure sectors.
              </p>
              <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#D96B4F] sm:text-xs">
                PRECISION. PERFORMANCE. PROGRESS.
              </p>
            </div>

            <div className="relative pb-2 pr-2 sm:pr-3">
              <div className="absolute bottom-0 right-0 h-[82%] w-[82%] bg-[#D96B4F]" />
              <div className="metal-frame relative h-[300px] overflow-hidden sm:h-[380px] lg:h-[440px]">
                <Image
                  src="/images/about/company-overview.webp"
                  alt="Engineer inspecting a precast concrete utility pole facility"
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover transition-transform duration-700 hover:scale-[1.035]"
                />
              </div>
              <div className="absolute bottom-6 left-0 max-w-[220px] border-l-2 border-[#D96B4F] bg-[#2C2522] px-4 py-3 text-white shadow-[0_12px_30px_rgba(26,22,20,.18)] sm:px-5">
                <span className="block text-[9px] font-bold uppercase tracking-[0.16em] text-[#D96B4F]">ENGINEERING WITH</span>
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
                className="flex min-h-[150px] items-start gap-4 rounded-[12px] border border-[#E3D7C8] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#D96B4F]/55 hover:shadow-[0_10px_28px_rgba(217,107,79,.12)]"
              >
                <Icon className="h-9 w-9 shrink-0 text-[#D96B4F]" strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <h3 className="text-lg font-bold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#6E635D]">{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative h-[220px] overflow-hidden sm:h-[280px] lg:h-[320px]">
        <Image
          src="/images/about/mission-manufacturing.webp"
          alt="Industrial logistics yard with trucks and infrastructure"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(26,22,20,.68),rgba(26,22,20,.42),rgba(26,22,20,.68))]" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center text-white">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#D96B4F] sm:text-xs">PRECISION IN EVERY PROCESS</p>
          <h2 className="mt-3 text-[34px] font-bold leading-[1.08] sm:text-[46px] lg:text-[54px]">Manufacturing Strength.<br />Delivering Trust.</h2>
        </div>
      </section>

      <section id="history" className="scroll-mt-[144px] bg-[#F6F1EC] py-12 sm:py-14 lg:py-16">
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
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#D96B4F]">02 / OUR HISTORY</p>
              <h2 className="mt-4 text-[38px] font-bold leading-[1.08] tracking-[-0.03em] sm:text-[48px]">
                A journey of strength
                <br />
                <span className="text-[#1A1614]">&amp; growth.</span>
              </h2>
              <p className="mt-5 max-w-[570px] text-[15px] leading-[1.75] text-[#6E635D] sm:text-base">
                Every milestone represents our dedication to engineering excellence, continuous improvement and dependable infrastructure solutions.
              </p>
              <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-[#D96B4F]">OUR JOURNEY CONTINUES →</p>
            </div>
          </div>

          <div className="relative mt-10">
            <div className="absolute left-[16.666%] right-[16.666%] top-6 hidden h-px bg-[linear-gradient(90deg,#D96B4F,#D96B4F,#D96B4F)] md:block" />
            <div className="grid gap-7 md:grid-cols-3 md:gap-8">
              {[
                ["CHAPTER 01", "Our Foundation", "Rooted in quality and engineering."],
                ["CHAPTER 02", "Growth & Expansion", "Strengthening manufacturing capabilities."],
                ["CHAPTER 03", "Looking Ahead", "Innovation and sustainable progress."],
              ].map(([chapter, title, text]) => (
                <div key={chapter} className="relative border-l border-[#D96B4F]/50 pl-7 md:border-l-0 md:pl-0 md:text-center">
                  <div className="absolute left-[-7px] top-0 h-3.5 w-3.5 rounded-full border-[3px] border-[#F6F1EC] bg-[#D96B4F] shadow-[0_0_12px_rgba(217,107,79,.9)] md:relative md:left-auto md:top-auto md:mx-auto md:mb-5 md:h-12 md:w-12 md:border-[10px] md:border-[#F6F1EC] md:ring-1 md:ring-[#D96B4F]" />
                  <p className="text-[10px] font-bold tracking-[0.16em] text-[#D96B4F]">{chapter}</p>
                  <h3 className="mt-2 text-lg font-bold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#6E635D]">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="mission" className="mission-grid scroll-mt-[144px] bg-[#1A1614] py-12 text-white sm:py-14 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[64px]">
          <div className="text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#D96B4F]">03 / MISSION &amp; VISION</p>
            <h2 className="mt-4 text-[38px] font-bold leading-[1.08] tracking-[-0.03em] sm:text-[48px]">Engineering a Better Future.</h2>
            <p className="mt-3 text-sm text-[#C8B4A2] sm:text-base">Driven by purpose. Inspired by possibilities.</p>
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
                className="shine-card flex h-full flex-col overflow-hidden rounded-[13px] border border-[#D96B4F]/40 bg-[#2C2522] shadow-[0_12px_35px_rgba(0,0,0,.16)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D96B4F]/75 hover:shadow-[0_16px_38px_rgba(217,107,79,.16)]"
              >
                <div className="relative h-[220px] overflow-hidden sm:h-[240px]">
                  <Image src={image} alt={alt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover transition-transform duration-700 hover:scale-[1.04]" />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(26,22,20,.55)_100%)]" />
                  <div className="absolute -bottom-px left-5 z-10 flex h-[70px] w-[70px] items-center justify-center border border-[#D96B4F]/50 bg-[#2C2522]">
                    <Icon className="h-10 w-10 text-[#D96B4F]" strokeWidth={1.35} aria-hidden="true" />
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#D96B4F]">{number} / {label}</p>
                  <h3 className="mt-3 text-2xl font-bold">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#C8B4A2]">{text}</p>
                  <div className="mt-5 border-t border-white/10 pt-4">
                    <p className="flex items-center gap-2 text-[10px] font-bold tracking-[0.14em] text-[#D96B4F]">{bottom} <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10">
            <div className="relative h-px bg-[linear-gradient(90deg,transparent,#D96B4F_25%,#D96B4F_50%,#D96B4F_75%,transparent)]">
              <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-[#D96B4F] shadow-[0_0_12px_rgba(217,107,79,.85)]" />
            </div>
            <p className="mt-7 text-center text-[26px] leading-[1.45] sm:text-[30px]">
              <span className="italic text-[#D96B4F]">“Building more than products.</span>
              <br />
              <span className="font-semibold text-white">Building a stronger future.”</span>
            </p>
          </div>

          <div className="mt-10 grid min-h-[110px] grid-cols-1 overflow-hidden rounded-[12px] border border-white/8 bg-[#2C2522] sm:grid-cols-3">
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
                <Icon className="h-8 w-8 text-[#D96B4F]" strokeWidth={1.5} aria-hidden="true" />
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
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(26,22,20,.78),rgba(26,22,20,.48),rgba(26,22,20,.72))]" />
        <div className="relative mx-auto flex h-full max-w-[1440px] flex-col items-center justify-center px-4 text-center text-white">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#D96B4F] sm:text-xs">LET&apos;S BUILD TOGETHER</p>
          <h2 className="mt-3 text-[36px] font-bold leading-[1.08] tracking-[-0.03em] sm:text-[46px] lg:text-[52px]">
            Stronger infrastructure.
            <br />
            Better tomorrow.
          </h2>
          <Link
            href="/product"
            className="group relative mt-6 inline-flex items-center gap-3 overflow-hidden rounded-[7px] bg-[linear-gradient(135deg,#D96B4F,#D96B4F)] px-6 py-3.5 text-sm font-bold text-[#1A1614] shadow-[0_10px_26px_rgba(217,107,79,.22)] transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1614]"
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

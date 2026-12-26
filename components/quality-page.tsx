"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Cable,
  CheckCircle2,
  Construction,
  Expand,
  FileText,
  Gauge,
  Layers3,
  Ruler,
  ShieldCheck,
  TrainFront,
  X,
  Zap,
} from "lucide-react";

const qualitySections = [
  { id: "overview", label: "Quality Overview", icon: ShieldCheck },
  { id: "pole-testing", label: "Pole Testing", icon: Construction },
  { id: "rail-testing", label: "Rail Testing", icon: TrainFront },
  { id: "wire-testing", label: "Wire Testing", icon: Cable },
] as const;

const poleTests = [
  ["Transverse Load Testing", "Assesses the pole response to an applied transverse load.", "Structural verification", "pole-load-testing.webp"],
  ["Deflection Testing", "Provides visual and measured deflection inspection under the applicable test setup.", "Deflection measurement", "pole-deflection-testing.webp"],
  ["Concrete Compressive Strength Testing", "Concrete specimens are tested to evaluate compressive strength.", "Concrete quality", "concrete-compression.webp"],
  ["Crack Inspection", "Crack presence and width are inspected under the applicable procedure.", "Surface integrity", "pole-crack-inspection.webp"],
  ["Dimensional Inspection", "Pole length and key cross-sectional dimensions are verified.", "Dimensional control", "pole-dimensional-testing.webp"],
  ["Prestressing Wire Quality", "Wire condition and material quality are inspected.", "Reinforcement quality", "prestressing-wire-testing.webp"],
  ["Earthing Continuity Testing", "Electrical continuity provisions are inspected and tested where applicable.", "Earthing continuity", "pole-earthing-testing.webp"],
  ["Surface Finish Inspection", "Surface condition, finish and visible defects are reviewed.", "Visual quality", "pole-surface-inspection.webp"],
] as const;

const railTests = [
  ["Weld Inspection", "Inspect applicable welded components for visible or detected defects.", "rail-weld-inspection.webp"],
  ["Coating and Galvanization Inspection", "Inspect coating condition and thickness where applicable.", "rail-coating-testing.webp"],
  ["Material Strength Testing", "Assess applicable steel material properties using verified test methods.", "rail-material-strength.webp"],
  ["Dimensional Inspection", "Check rail pole dimensions and key structural measurements.", "rail-dimensional-testing.webp"],
  ["Structural Performance Testing", "Inspect structural components under applicable project requirements.", "rail-structural-testing.webp"],
  ["Visual and Surface Inspection", "Review finish, surface condition and visible defects.", "rail-surface-inspection.webp"],
] as const;

const wireTabData = {
  Electrical: {
    image: "electrical-testing.webp",
    tests: ["Conductor DC resistance", "Electrical conductivity", "Continuity verification", "Dielectric withstand testing", "Electrical performance inspection"],
  },
  Mechanical: {
    image: "mechanical-testing.webp",
    tests: ["Tensile strength", "Elongation", "Conductor dimensions", "Wrapping test", "Bending test", "Surface inspection"],
  },
  Insulation: {
    image: "insulation-testing.webp",
    tests: ["Insulation thickness", "Insulation resistance", "Enamel coating integrity", "Heat resistance", "Surface quality"],
  },
} as const;

const wireProducts = [
  ["AB Cable", "AB Cable", "conductor-cable.jpg", ["Conductor resistance", "Insulation thickness", "Voltage withstand"], ["Phase conductor: Aluminium", "Phase insulation: XLPE", "Messenger: Bare aluminium-alloy", "Listed range: 10–100 mm²"]],
  ["Conductor", "Conductor", "conductor-cable.jpg", ["Tensile strength", "Elongation", "Wire diameter", "Lay length", "Electrical resistance"], ["Conductor: Aluminium alloy", "Core: Galvanised steel", "Construction: Concentric stranding", "Detailed dimensions: Available on request"]],
  ["DPC Wire", "DPC Wire", "dpc-wire.jpg", ["Wire size", "Paper covering thickness", "Cover tightness"], ["Conductor: Copper or aluminium", "Construction: Round wire", "Insulation: Double paper covering", "Exact wire size: Available on request"]],
  ["DPC Strip", "DPC Strip", "strip-wire.jpg", ["Strip dimensions", "Paper thickness", "Cover tightness", "Insulation quality"], ["Conductor: Copper or aluminium", "Section: Flat strip", "Insulation: Two paper layers", "Exact strip size: Available on request"]],
  ["Super Enamelled Wire", "Super Enamelled Wire", "super-enamelled.jpg", ["Conductor diameter", "Film thickness", "Pinholes", "Elongation", "Adhesion", "Breakdown voltage"], ["Conductor: Copper or aluminium", "Construction: Fine round wire", "Insulation: Enamel film", "Thermal class: Available on request"]],
  ["Enamelled Flat Wire", "Enamelled Flat Wire", "strip-wire.jpg", ["Dimensions", "Enamel thickness", "Continuity", "Flexibility", "Adhesion", "Breakdown voltage"], ["Conductor: Copper or aluminium", "Section: Rectangular", "Insulation: Enamel varnish", "Dimensions: Available on request"]],
] as const;

export function QualityPage() {
  const [activeSection, setActiveSection] = useState("overview");
  const [wireTab, setWireTab] = useState<keyof typeof wireTabData>("Electrical");
  const [wireProduct, setWireProduct] = useState(0);
  const [loadDeflection, setLoadDeflection] = useState(30);
  const [lightbox, setLightbox] = useState<string | null>(null);

  useEffect(() => {
    const legacyHashes: Record<string, string> = {
      "/operations/quality/pole_testing": "pole-testing",
      "/operations/quality/rail_testing": "rail-testing",
      "/operations/quality/wire_testing": "wire-testing",
    };
    const routeHash = legacyHashes[window.location.pathname];
    const hash = window.location.hash.slice(1) || routeHash;
    if (qualitySections.some((item) => item.id === hash)) {
      window.requestAnimationFrame(() => {
        setActiveSection(hash);
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
      });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveSection(visible[0].target.id);
      },
      { rootMargin: "-150px 0px -48% 0px", threshold: [0.12, 0.35, 0.65] },
    );
    qualitySections.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  const navigateTo = (id: string) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    window.history.pushState(null, "", `/operations/quality#${id}`);
  };

  const selectedProduct = wireProducts[wireProduct];

  return (
    <div className="quality-page w-full overflow-hidden bg-[#F6F3EE] text-[#192E36]">
      <style>{`
        .quality-page .technical-grid { background-image: linear-gradient(rgba(239,172,141,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(239,172,141,.055) 1px,transparent 1px),radial-gradient(circle at 50% 20%,rgba(200,107,71,.14),transparent 38%); background-size:44px 44px,44px 44px,100% 100%; }
        .quality-page .quality-card { position:relative; overflow:hidden; }
        .quality-page .quality-card::after { content:""; position:absolute; inset:0; background:linear-gradient(120deg,transparent 20%,rgba(239,172,141,.12) 50%,transparent 80%); transform:translateX(-100%); transition:transform .75s ease; pointer-events:none; }
        .quality-page .quality-card:hover::after { transform:translateX(100%); }
        @media(prefers-reduced-motion:reduce){.quality-page *{animation-duration:.01ms!important;transition-duration:.01ms!important}}
      `}</style>

      <section className="relative h-[420px] overflow-hidden sm:h-[520px] lg:h-[540px]">
        <Image src="/images/quality/quality-hero.webp" alt="Industrial materials testing laboratory" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(12,25,31,.92),rgba(16,36,46,.62),rgba(12,25,31,.28))]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_42%,rgba(239,172,141,.15),transparent_28%)]" />
        <div className="relative mx-auto flex h-full max-w-[1440px] items-center px-4 sm:px-8 lg:px-[64px]">
          <div className="max-w-[760px] text-white">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#FFD8B5]">CLAMSHELL QUALITY ASSURANCE</p>
            <div className="mt-3 h-px w-20 bg-[#EFAC8D] shadow-[0_0_12px_rgba(239,172,141,.7)]" />
            <h1 className="mt-5 text-[38px] font-bold leading-[1.05] tracking-[-0.035em] sm:text-[58px] lg:text-[72px]">
              Beyond Manufacturing.
              <br /><span className="text-[#EFAC8D]">Engineered for Excellence.</span>
            </h1>
            <p className="mt-5 text-sm leading-7 text-white/82 sm:text-base">Material inspection. Mechanical performance. Electrical quality.</p>
            <button type="button" onClick={() => navigateTo("overview")} className="mt-6 inline-flex items-center gap-3 rounded-[7px] bg-[linear-gradient(135deg,#EFAC8D,#C86B47)] px-6 py-3.5 text-sm font-bold text-[#10242E]">
              Explore Testing Facilities <ArrowDown className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      <nav aria-label="Quality sections" className="sticky top-[80px] z-30 h-[66px] border-b border-[#C86B47]/20 bg-[#10242E]">
        <div className="mx-auto grid h-full max-w-[1440px] grid-cols-4 px-2 sm:px-8 lg:px-[64px]">
          {qualitySections.map((section) => {
            const Icon = section.icon;
            return (
              <button key={section.id} type="button" onClick={() => navigateTo(section.id)} aria-current={activeSection === section.id ? "location" : undefined} className={`relative flex h-full items-center justify-center gap-2 px-1 text-[9px] font-bold uppercase tracking-[0.06em] sm:text-xs ${activeSection === section.id ? "text-[#EFAC8D]" : "text-white/78 hover:text-white"}`}>
                <Icon className="hidden h-4 w-4 text-[#C86B47] sm:block" />
                <span>{section.label}</span>
                <span className={`absolute bottom-0 left-[12%] h-[3px] w-[76%] bg-[#EFAC8D] shadow-[0_0_10px_rgba(239,172,141,.8)] transition-transform ${activeSection === section.id ? "scale-x-100" : "scale-x-0"}`} />
              </button>
            );
          })}
        </div>
      </nav>

      <section className="mx-auto max-w-[1440px] px-4 py-10 sm:px-8 sm:py-12 lg:px-[64px]">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            ["Pole Testing", "Mechanical & Structural Testing", "/images/quality/pole-category.webp", "pole-testing"],
            ["Rail Testing", "Structural Inspection", "/images/quality/rail-category.webp", "rail-testing"],
            ["Wire Testing", "Electrical & Material Testing", "/images/quality/wire-category.webp", "wire-testing"],
          ].map(([title, subtitle, image, id]) => (
            <button key={title} type="button" onClick={() => navigateTo(id)} className="quality-card group relative h-[260px] overflow-hidden rounded-[12px] border border-[#C86B47]/45 text-left text-white">
              <Image src={image} alt={`${title} inspection`} fill sizes="(max-width:768px) 100vw,33vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_25%,rgba(12,25,31,.92)_100%)]" />
              <div className="absolute bottom-0 left-0 p-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#EFAC8D]">{subtitle}</p>
                <h2 className="mt-2 text-2xl font-bold">{title}</h2>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section id="overview" className="scroll-mt-[146px] bg-[#F6F3EE] py-12 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[64px]">
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C86B47]">QUALITY OVERVIEW</p>
              <h2 className="mt-4 text-[38px] font-bold leading-[1.08] tracking-[-0.03em] sm:text-[48px]">From raw materials to finished products.</h2>
              <p className="mt-5 max-w-[600px] text-sm leading-7 text-[#53625D]">Quality checks are applied across material selection, production, inspection and final dispatch. Product-specific requirements remain subject to approved drawings, available test records and project specifications.</p>
              <div className="relative mt-6 h-[260px] overflow-hidden rounded-[12px] border border-[#C86B47]/30">
                <Image src="/images/quality/quality-overview.webp" alt="Industrial quality assurance engineer inspecting materials" fill sizes="(max-width:1024px) 100vw,50vw" className="object-cover" />
              </div>
            </div>
            <div className="grid gap-3">
              {[
                ["Incoming Material Testing", "Material and component review before production.", Layers3],
                ["In-Process Inspection", "Checks during moulding, machining and preparation.", Gauge],
                ["Dimensional Verification", "Dimensions and geometry verified against approved information.", Ruler],
                ["Product Performance Tests", "Applicable mechanical or electrical tests are selected by product.", Zap],
                ["Final Quality Clearance", "Finished-product inspection and dispatch documentation.", CheckCircle2],
              ].map(([title, text, Icon]) => (
                <article key={title as string} className="flex items-center gap-4 rounded-[10px] border border-[#DDE1DC] bg-white p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] border border-[#C86B47]/35 text-[#C86B47]"><Icon className="h-5 w-5" /></div>
                  <div><h3 className="text-sm font-bold">{title as string}</h3><p className="mt-1 text-xs leading-5 text-[#53625D]">{text as string}</p></div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="pole-testing" className="technical-grid scroll-mt-[146px] bg-[#0C191F] py-12 text-white sm:py-14 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[64px]">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#EFAC8D]">PSC POLE QUALITY</p>
          <h2 className="mt-4 text-[38px] font-bold tracking-[-0.03em] sm:text-[48px]">PSC Pole Testing</h2>
          <div className="relative mt-6 h-[320px] overflow-hidden rounded-[12px] border border-[#C86B47]/35 sm:h-[390px]">
            <Image src="/images/quality/pole-load-testing.webp" alt="PSC concrete pole transverse load testing illustration" fill sizes="100vw" className="object-cover" />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(12,25,31,.7))]" />
          </div>

          <div className="mt-6 rounded-[12px] border border-[#C86B47]/35 bg-[#10242E] p-5">
            <div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs font-bold text-[#EFAC8D]">Illustrative transverse load principle</p><p className="mt-1 text-[11px] text-white/60">Illustrative only — not an actual engineering calculation or certified test result.</p></div><label className="text-xs text-white/70">Deflection demonstration<input type="range" min="10" max="55" value={loadDeflection} onChange={(event) => setLoadDeflection(Number(event.target.value))} className="ml-3 accent-[#C86B47]" /></label></div>
            <svg viewBox="0 0 900 270" role="img" aria-label="Illustrative PSC pole transverse load test diagram" className="mt-4 h-auto w-full">
              <defs><pattern id="qualityGrid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#EFAC8D" strokeOpacity=".10" /></pattern></defs>
              <rect width="900" height="270" fill="url(#qualityGrid)" />
              <line x1="90" y1="220" x2="810" y2="220" stroke="#FFD8B5" strokeWidth="3" />
              <rect x="95" y="70" width="18" height="150" rx="2" fill="#C86B47" />
              <line x1="113" y1="135" x2="760" y2="135" stroke="#FFFFFF" strokeWidth="24" />
              <path d={`M113 135 C330 ${135-loadDeflection*.18} 550 ${135-loadDeflection*.55} 760 ${135-loadDeflection}`} fill="none" stroke="#EFAC8D" strokeWidth="5" strokeDasharray="12 8" />
              <line x1="760" y1="135" x2="760" y2={135-loadDeflection} stroke="#EFAC8D" strokeWidth="3" />
              <polygon points={`760,${135-loadDeflection} 747,${125-loadDeflection} 773,${125-loadDeflection}`} fill="#C86B47" />
              <text x="755" y="92" fill="#FFD8B5" fontSize="14" textAnchor="middle">Applied transverse load</text>
              <text x="95" y="245" fill="#C3D0D1" fontSize="13">Fixed support</text>
            </svg>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {poleTests.map(([title, description, purpose, image]) => (
              <article key={title} className="quality-card overflow-hidden rounded-[12px] border border-[#C86B47]/30 bg-[#192E36]">
                <div className="relative h-[150px]"><Image src={`/images/quality/${image}`} alt={title} fill sizes="(max-width:768px) 100vw,25vw" className="object-cover transition-transform duration-700 hover:scale-[1.035]" /></div>
                <div className="p-5"><Gauge className="h-6 w-6 text-[#EFAC8D]" /><h3 className="mt-3 text-sm font-bold">{title}</h3><p className="mt-2 text-xs leading-5 text-[#C3D0D1]">{description}</p><p className="mt-3 text-[9px] font-bold uppercase tracking-[0.12em] text-[#EFAC8D]">Applicable purpose: {purpose}</p></div>
              </article>
            ))}
          </div>

          <div className="mt-6 rounded-[12px] border border-[#C86B47]/30 bg-[#192E36] p-5">
            <h3 className="text-lg font-bold">PSC Pole Testing Parameters</h3>
            <div className="mt-4 grid gap-px overflow-hidden rounded-[8px] bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
              {["Transverse working load","Ultimate load performance","Deflection measurement","Crack-width inspection","Concrete compressive strength","Pole length","Cross-sectional dimensions","Prestressing wire quality","Earthing continuity","Surface finish inspection"].map((item) => <div key={item} className="flex min-h-[72px] items-center px-4 text-xs font-semibold text-[#C3D0D1]">{item}</div>)}
            </div>
            <p className="mt-3 text-[11px] text-white/55">Numerical values are retained only where verified product-specific project data is available.</p>
          </div>
        </div>
      </section>

      <section id="rail-testing" className="scroll-mt-[146px] bg-[#E9ECE8] py-12 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[64px]">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C86B47]">RAIL POLE QUALITY</p>
          <h2 className="mt-4 text-[38px] font-bold tracking-[-0.03em] sm:text-[48px]">Rail Pole Testing</h2>
          <p className="mt-2 text-sm font-semibold text-[#53625D]">Structural Integrity &amp; Dimensional Control</p>
          <div className="relative mt-6 h-[300px] overflow-hidden rounded-[12px] sm:h-[360px]"><Image src="/images/quality/rail-testing-hero.webp" alt="Railway electrification infrastructure" fill sizes="100vw" className="object-cover" /><div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(12,25,31,.65))]" /></div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {railTests.map(([title, description, image]) => (
              <article key={title} className="overflow-hidden rounded-[12px] border border-[#C86B47]/35 bg-white shadow-[0_8px_24px_rgba(16,31,36,.07)]">
                <div className="relative h-[170px]"><Image src={`/images/quality/${image}`} alt={title} fill sizes="(max-width:768px)100vw,33vw" className="object-cover transition-transform duration-700 hover:scale-[1.035]" /></div>
                <div className="p-5"><h3 className="text-sm font-bold">{title}</h3><p className="mt-2 text-xs leading-5 text-[#53625D]">{description}</p></div>
              </article>
            ))}
          </div>
          <div className="mt-6 overflow-x-auto rounded-[10px] border border-[#C86B47]/25 bg-white">
            <table className="w-full min-w-[700px] text-left text-xs">
              <thead className="bg-[#192E36] text-[#EFAC8D]"><tr><th className="px-5 py-4">Rail Pole information</th><th className="px-5 py-4">Available specification</th><th className="px-5 py-4">Inspection status</th></tr></thead>
              <tbody className="divide-y divide-[#E1E4DE]"><tr><td className="px-5 py-4 font-bold">Listed rail pole variants</td><td className="px-5 py-4">13 m 60 kg/m; 13 m 52 kg/m; 11 m 60 kg/m; 11 m 52 kg/m</td><td className="px-5 py-4">Available in product catalogue</td></tr><tr><td className="px-5 py-4 font-bold">Material and performance values</td><td className="px-5 py-4">Available on request / verify approved source</td><td className="px-5 py-4">Not invented</td></tr></tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="wire-testing" className="technical-grid scroll-mt-[146px] bg-[#10242E] py-12 text-white sm:py-14 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[64px]">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#EFAC8D]">WIRE &amp; CABLE QUALITY</p>
          <h2 className="mt-4 text-[38px] font-bold tracking-[-0.03em] sm:text-[48px]">Wire &amp; Cable Testing</h2>
          <p className="mt-2 text-sm text-[#C3D0D1]">Electrical Performance. Measurable Quality.</p>
          <div className="relative mt-6 h-[300px] overflow-hidden rounded-[12px] sm:h-[360px]"><Image src="/images/quality/wire-testing-hero.webp" alt="Wire and cable testing laboratory" fill sizes="100vw" className="object-cover" /><div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(12,25,31,.72))]" /></div>

          <div className="mt-6">
            <div className="flex flex-wrap gap-2">
              {(Object.keys(wireTabData) as Array<keyof typeof wireTabData>).map((tab) => (
                <button key={tab} type="button" onClick={() => setWireTab(tab)} aria-pressed={wireTab === tab} className={`rounded-[7px] border px-5 py-3 text-xs font-bold ${wireTab === tab ? "border-[#EFAC8D] bg-[#C86B47] text-white" : "border-white/15 bg-[#192E36] text-[#C3D0D1]"}`}>{tab} Testing</button>
              ))}
            </div>
            <div className="mt-4 grid items-stretch gap-5 rounded-[12px] border border-[#C86B47]/30 bg-[#192E36] p-5 md:grid-cols-[42%_58%]">
              <div className="relative min-h-[260px] overflow-hidden rounded-[8px]"><Image src={`/images/quality/${wireTabData[wireTab].image}`} alt={`${wireTab} wire testing equipment`} fill sizes="(max-width:768px)100vw,42vw" className="object-cover" /></div>
              <div><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#EFAC8D]">{wireTab} Testing</p><ul className="mt-4 grid gap-3 sm:grid-cols-2">{wireTabData[wireTab].tests.map((test) => <li key={test} className="flex items-start gap-2 text-xs text-[#C3D0D1]"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#EFAC8D]" />{test}</li>)}</ul></div>
            </div>
          </div>

          <div className="mt-8">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#EFAC8D]">PRODUCT-WISE TESTING</p>
            <div className="mt-3 flex gap-2 overflow-x-auto pb-2">
              {wireProducts.map(([name], index) => <button key={name} type="button" onClick={() => setWireProduct(index)} className={`shrink-0 rounded-[7px] border px-4 py-2.5 text-xs font-bold ${wireProduct === index ? "border-[#EFAC8D] bg-[#EFAC8D] text-[#10242E]" : "border-white/15 text-white/75"}`}>{name}</button>)}
            </div>
            <div className="mt-4 grid gap-5 rounded-[12px] border border-[#C86B47]/30 bg-[#192E36] p-5 lg:grid-cols-[42%_58%]">
              <div className="relative min-h-[280px] overflow-hidden rounded-[8px]">
                <Image src={`/${selectedProduct[2]}`} alt={selectedProduct[1]} fill sizes="(max-width:1024px)100vw,42vw" className="object-contain p-4" />
              </div>
              <div>
                <h3 className="text-xl font-bold">{selectedProduct[1]}</h3>
                <div className="mt-4 grid gap-5 sm:grid-cols-2">
                  <div><p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#EFAC8D]">Applicable testing categories</p><ul className="mt-3 space-y-2">{selectedProduct[3].map((item) => <li key={item} className="text-xs text-[#C3D0D1]">• {item}</li>)}</ul></div>
                  <div><p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#EFAC8D]">Verified / available specifications</p><ul className="mt-3 space-y-2">{selectedProduct[4].map((item) => <li key={item} className="text-xs text-[#C3D0D1]">• {item}</li>)}</ul></div>
                </div>
              </div>
            </div>

            <div className="mt-5 rounded-[12px] border border-[#C86B47]/30 bg-[#192E36] p-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#EFAC8D]">Illustrative insulated cable cross-section</p>
              <svg viewBox="0 0 520 250" role="img" aria-label="Illustrative insulated cable cross-section" className="mx-auto mt-3 max-h-[250px] w-full max-w-[620px]">
                <circle cx="260" cy="125" r="98" fill="#10242E" stroke="#EFAC8D" strokeWidth="3" />
                <circle cx="260" cy="125" r="78" fill="#192E36" stroke="#C86B47" strokeWidth="12" />
                <circle cx="260" cy="125" r="48" fill="#C86B47" stroke="#FFD8B5" strokeWidth="3" />
                {[0,60,120,180,240,300].map((degree) => { const rad=(degree*Math.PI)/180; return <circle key={degree} cx={260+Math.cos(rad)*30} cy={125+Math.sin(rad)*30} r="12" fill="#FFD8B5" stroke="#C86B47" strokeWidth="2" /> })}
                <line x1="358" y1="125" x2="470" y2="125" stroke="#EFAC8D" /><text x="478" y="129" fill="#FFD8B5" fontSize="13">Outer sheath</text>
                <line x1="326" y1="76" x2="470" y2="58" stroke="#EFAC8D" /><text x="478" y="62" fill="#FFD8B5" fontSize="13">Insulation layer</text>
                <line x1="290" y1="125" x2="470" y2="198" stroke="#EFAC8D" /><text x="478" y="202" fill="#FFD8B5" fontSize="13">Conductor strands</text>
              </svg>
              <p className="text-center text-[10px] text-white/50">Illustrative diagram; actual cable construction varies by product.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F1EEE8] py-12 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[64px]">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C86B47]">TESTING EQUIPMENT GALLERY</p>
          <h2 className="mt-3 text-[38px] font-bold tracking-[-0.03em]">Inspection &amp; Testing Equipment</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[["Universal testing machine","universal-testing-machine.webp"],["Concrete compression testing machine","concrete-compression.webp"],["Electrical resistance testing instrument","electrical-resistance-meter.webp"],["Cable insulation inspection equipment","insulation-testing.webp"],["Precision digital caliper","digital-caliper.webp"],["Coating thickness inspection equipment","rail-coating-testing.webp"]].map(([title,image]) => (
              <button key={title} type="button" onClick={() => setLightbox(`/images/quality/${image}`)} className="group overflow-hidden rounded-[12px] border border-[#C86B47]/30 bg-white text-left">
                <div className="relative h-[210px]"><Image src={`/images/quality/${image}`} alt={title} fill sizes="(max-width:768px)100vw,33vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" /><Expand className="absolute right-3 top-3 h-8 w-8 rounded-[7px] border border-white/40 bg-[#10242E]/80 p-2 text-white" /></div>
                <p className="p-4 text-sm font-bold">{title}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F6F3EE] py-12 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[64px]">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C86B47]">TESTING DOCUMENTATION</p>
          <h2 className="mt-3 text-[38px] font-bold tracking-[-0.03em]">Quality Records</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {["Material Inspection Reports","Mechanical Test Reports","Electrical Test Reports","Dimensional Inspection Records"].map((title) => (
              <article key={title} className="rounded-[12px] border border-[#C86B47]/30 bg-white p-5"><FileText className="h-8 w-8 text-[#C86B47]" /><h3 className="mt-4 text-sm font-bold">{title}</h3><Link href="/contact" className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-[#C86B47]">Request Report <ArrowUpRight className="h-4 w-4" /></Link></article>
            ))}
          </div>
        </div>
      </section>

      {lightbox && (
        <div role="dialog" aria-modal="true" aria-label="Equipment image preview" className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0C191F]/90 p-4" onClick={() => setLightbox(null)}>
          <button type="button" aria-label="Close image preview" className="absolute right-4 top-4 z-10 rounded-full border border-white/20 bg-white/10 p-3 text-white" onClick={() => setLightbox(null)}><X className="h-5 w-5" /></button>
          <div className="relative h-[75vh] w-full max-w-[1100px]" onClick={(event) => event.stopPropagation()}><Image src={lightbox} alt="Equipment preview" fill sizes="100vw" className="object-contain" /></div>
        </div>
      )}
    </div>
  );
}

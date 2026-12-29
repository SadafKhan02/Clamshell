"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Expand,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import {
  abCableConfigurations,
  abCableSizes,
  type AbCableSize,
  type AbCableConfiguration,
} from "@/data/ab-cable";

const anatomy = [
  { id: "phase", label: "Phase conductor", detail: "Carries the three-phase or single-phase supply current.", material: "Aluminium conductor", construction: "Stranded aluminium core with XLPE or PE insulation.", image: "/ab_cable/ab5.png", imageAlt: "Insulated cable conductor with an exposed stranded aluminium core" },
  { id: "neutral", label: "Neutral conductor", detail: "Provides the neutral return path where configured separately.", material: "Aluminium or aluminium alloy", construction: "Insulated or bare construction, subject to approved design.", image: "/ab_cable/ab4.png", imageAlt: "Cable conductor assembly showing insulated and bare conductor sections" },
  { id: "messenger", label: "Messenger conductor", detail: "Carries mechanical support loads and may also serve as neutral when approved.", material: "Aluminium alloy", construction: "Bare or insulated stranded conductor, design-dependent.", image: "/ab_cable/ab3.png", imageAlt: "Close-up of stranded aluminium messenger conductor" },
  { id: "street", label: "Street lighting conductor", detail: "Provides an additional insulated conductor for street-lighting circuits where specified.", material: "Aluminium conductor", construction: "Separate conductor used only in the applicable configuration.", image: "/ab_cable/ab8.png", imageAlt: "Aerial cable installation showing an identified street-lighting conductor" },
];

function CableCrossSection({ configuration, large = false }: { configuration: AbCableConfiguration; large?: boolean }) {
  const count = configuration.conductorCount;
  const size = large ? 340 : 220;
  const positions: [number, number][] =
    count === 2 ? [[125, 90], [190, 140]] :
    count === 4 ? [[125, 90], [195, 90], [125, 160], [195, 160]] :
    count === 5 ? [[170, 62], [112, 112], [228, 112], [112, 188], [228, 188]] :
    [[170, 62], [112, 112], [228, 112], [112, 188], [228, 188], [170, 238]];

  return (
    <svg viewBox="0 0 340 300" role="img" aria-label={`${configuration.name} cross-sectional cable arrangement`} className="mx-auto w-full" style={{ maxWidth: size }}>
      <circle cx="170" cy="150" r="136" fill="#2C2522" opacity=".03" />
      {positions.map(([cx, cy]) => (
        <g key={`${cx}-${cy}`}>
          <circle cx={cx} cy={cy} r={count === 2 ? 44 : 34} fill="#C8B4A2" stroke="#1A1614" strokeWidth="7" />
          <circle cx={cx} cy={cy} r={count === 2 ? 31 : 23} fill="#1A1614" />
          {Array.from({ length: 7 }).map((_, dot) => {
            const angle = (dot / 7) * Math.PI * 2;
            const radius = count === 2 ? 20 : 14;
            return <circle key={dot} cx={cx + Math.cos(angle) * radius} cy={cy + Math.sin(angle) * radius} r="5" fill="#EDE3D7" />;
          })}
        </g>
      ))}
      {configuration.id === "three-phase-messenger" && <text x="170" y="285" textAnchor="middle" fill="#573A29" fontSize="12">Messenger / neutral function as approved</text>}
    </svg>
  );
}

export function AbCableProductPage() {
  const [activeAnatomy, setActiveAnatomy] = useState(anatomy[0]);
  const [activeSize, setActiveSize] = useState<AbCableSize>(50);
  const [compareSizes, setCompareSizes] = useState<AbCableSize[]>([50, 95]);
  const [activeConfiguration, setActiveConfiguration] = useState(abCableConfigurations[1]);
  const [phaseCount, setPhaseCount] = useState("3");
  const [phaseSize, setPhaseSize] = useState("50");
  const [separateNeutral, setSeparateNeutral] = useState(true);
  const [neutralSize, setNeutralSize] = useState("50");
  const [messengerSize, setMessengerSize] = useState("50");
  const [messengerType, setMessengerType] = useState("Bare");
  const [streetLight, setStreetLight] = useState(false);
  const [streetSize, setStreetSize] = useState("16");
  const [insulation, setInsulation] = useState("XLPE");
  const [standard, setStandard] = useState("To be confirmed");
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);

  const designation = useMemo(() => {
    const items = [`${phaseCount} × ${phaseSize}`];
    if (separateNeutral) items.push(`1 × ${neutralSize}`);
    items.push(`1 × ${messengerSize}`);
    if (streetLight) items.push(`1 × ${streetSize}`);
    return items.join(" + ");
  }, [phaseCount, phaseSize, separateNeutral, neutralSize, messengerSize, streetLight, streetSize]);

  function toggleCompare(size: AbCableSize) {
    setCompareSizes((current) =>
      current.includes(size)
        ? current.filter((item) => item !== size)
        : current.length < 3
          ? [...current, size]
          : current,
    );
  }

  const gallery = [
    { src: "/ab_cable/ab1.png", alt: "ABC cable configuration cross-section reference", caption: "Cable configuration reference" },
    { src: "/ab_cable/ab2.png", alt: "ABC cable cross-section arrangements", caption: "Phase and neutral conductor arrangements" },
    { src: "/ab_cable/ab3.png", alt: "Stranded aluminium conductors", caption: "Stranded conductor construction reference" },
    { src: "/ab_cable/ab4.png", alt: "Insulated ABC cable construction", caption: "Insulated cable construction reference" },
    { src: "/ab_cable/ab5.png", alt: "Exposed aluminium cable conductors", caption: "Conductor assembly reference" },
    { src: "/ab_cable/ab6.png", alt: "Engineering cable drawing reference", caption: "Engineering drawing reference — dimensions subject to approved data" },
    { src: "/ab_cable/ab7.png", alt: "ABC cable messenger on an overhead line", caption: "Overhead line installation reference" },
    { src: "/ab_cable/ab8.png", alt: "ABC cable conductors with street-lighting labels", caption: "Application and conductor identification reference" },
  ];

  return (
    <div className="w-full bg-[#FDFBF9] text-[#1A1614]">
      <section aria-labelledby="ab-cable-hero-heading" className="bg-white">
        <div className="relative isolate overflow-hidden bg-[#FBF7F2] lg:min-h-[29rem]">
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:min-h-[29rem] lg:px-8">
            <div className="relative z-20 flex flex-col justify-center py-7 sm:py-9 lg:min-h-[29rem] lg:w-[60%] lg:py-8">
              <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 hidden w-[110%] bg-[#FBF7F2] lg:block lg:[clip-path:polygon(0_0,100%_0,68%_100%,0_100%)]" />
              <nav aria-label="Breadcrumb" className="relative z-10 text-sm text-[#6E635D]">
                <ol className="flex flex-wrap items-center gap-2">
                  <li><Link href="/" className="transition-colors hover:text-[#D96B4F]">Home</Link></li>
                  <li aria-hidden="true">/</li>
                  <li><Link href="/product" className="transition-colors hover:text-[#D96B4F]">Products</Link></li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page" className="font-semibold text-[#4A2D1A]">Aerial Bunched Cable</li>
                </ol>
              </nav>
              <div className="relative z-10 mt-8 sm:mt-10">
                <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#D96B4F]">
                  <span aria-hidden="true" className="h-px w-6 bg-[#D96B4F]" />
                  Low-voltage overhead distribution
                </p>
                <h1 id="ab-cable-hero-heading" className="mt-4 text-4xl font-black leading-[1.05] tracking-tight text-[#4A2D1A] sm:text-5xl xl:text-6xl">
                  Aerial Bunched Cable
                </h1>
                <p className="mt-5 max-w-xl text-base font-bold leading-7 text-[#4A2D1A] sm:text-lg">
                  Power Distribution, Engineered for Reliability.
                </p>
                <p className="mt-3 max-w-[34rem] text-sm leading-7 text-[#573A29] sm:text-base">
                  High-performance cables for dependable low-voltage overhead distribution, with configurations tailored to diverse infrastructure requirements.
                </p>
              </div>
              <div className="relative z-10 mt-7 flex flex-col gap-3 sm:flex-row">
                <a href="#configurations" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#4A2D1A] px-6 text-sm font-bold text-white transition-colors hover:bg-[#654128] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B4F] sm:w-fit">
                  Explore Cable Configurations <ArrowRight className="h-4 w-4" />
                </a>
                <Link href="/contact?product=AB%20Cable" className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-[#D96B4F] px-6 text-sm font-bold text-[#983B23] transition-colors hover:bg-[#FEF4F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B4F] sm:w-fit">
                  Request Technical Quotation
                </Link>
              </div>
            </div>
          </div>
          <figure className="relative aspect-[4/3] w-full overflow-hidden bg-[#F6F1EC] sm:aspect-[16/9] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:h-full lg:w-[48%] lg:[clip-path:polygon(25%_0,100%_0,100%_100%,0_100%)]">
            <Image src="/ab_cable/ab1.png" alt="Bundled aerial bunched cable conductors arranged on a factory floor" fill priority sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover object-center" />
          </figure>
        </div>
        <div aria-label="Aerial bunched cable conductor size range" className="border-y border-[#E3D7C8] bg-white">
          <div className="mx-auto grid max-w-7xl grid-cols-4 gap-y-4 px-4 py-5 sm:grid-cols-8 sm:px-6 lg:px-8 lg:py-6">
            {abCableSizes.map((size) => (
              <a key={size} href="#size-explorer" className="border-r border-[#E3D7C8] px-3 first:pl-0 last:border-r-0">
                <p className="text-[10px] font-bold uppercase tracking-wide text-[#6E635D]">Conductor size</p>
                <p className="mt-1 text-lg font-black text-[#4A2D1A]">{size} <span className="text-xs text-[#D96B4F]">mm²</span></p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[38%_62%]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#983B23]">Cable anatomy</p>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight">Understanding the construction</h2>
            <p className="mt-5 text-base leading-8 text-[#573A29]">Aerial Bunched Cable combines insulated conductors into a compact overhead cable arrangement. It is used for low-voltage distribution where reduced conductor exposure and close bunching can improve safety and line reliability compared with conventional bare overhead conductors.</p>
            <div className="mt-7 space-y-2">
              {anatomy.map((item) => (
                <button key={item.id} type="button" onClick={() => setActiveAnatomy(item)} className={`flex w-full items-center justify-between border-l-2 px-4 py-3 text-left text-sm font-bold transition-colors ${activeAnatomy.id === item.id ? "border-[#D96B4F] bg-[#F6F1EC] text-[#1A1614]" : "border-transparent text-[#6E635D] hover:bg-[#F6F1EC]"}`}>
                  {item.label}<ChevronDown className="h-4 w-4 -rotate-90" />
                </button>
              ))}
            </div>
          </div>
          <div className="grid items-center border border-[#E3D7C8] bg-white md:grid-cols-[55%_45%]">
            <div className="relative m-5 aspect-[4/3] overflow-hidden bg-[#F6F1EC]">
              <Image
                src={activeAnatomy.image}
                alt={activeAnatomy.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 55vw"
                className="object-contain p-3"
              />
            </div>
            <div className="border-t border-[#E3D7C8] p-6 md:border-l md:border-t-0">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#983B23]">Selected component</p>
              <h3 className="mt-3 text-2xl font-bold">{activeAnatomy.label}</h3>
              <dl className="mt-5 divide-y divide-[#EDE3D7] text-sm">
                {[[ "Purpose", activeAnatomy.detail ], ["Material", activeAnatomy.material ], ["Construction", activeAnatomy.construction ]].map(([label, value]) => (
                  <div key={label} className="py-3"><dt className="font-bold text-[#6E635D]">{label}</dt><dd className="mt-1 leading-6">{value}</dd></div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section id="configurations" className="scroll-mt-20 bg-[#2C2522] py-20 text-white">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#D96B4F]">Configuration explorer</p>
          <h2 className="mt-3 text-4xl font-extrabold">Select a conductor arrangement</h2>
          <div className="mt-10 grid gap-8 lg:grid-cols-[38%_62%]">
            <div className="border border-white/12">
              {abCableConfigurations.map((configuration) => (
                <button key={configuration.id} type="button" onClick={() => setActiveConfiguration(configuration)} className={`block w-full border-b border-white/10 px-5 py-5 text-left last:border-b-0 ${activeConfiguration.id === configuration.id ? "bg-white text-[#1A1614]" : "text-white/75 hover:bg-white/5"}`}>
                  <span className="text-sm font-bold">{configuration.name}</span>
                  <span className="mt-2 block text-xs opacity-70">{configuration.designation}</span>
                </button>
              ))}
            </div>
            <div className="grid bg-[#FDFBF9] text-[#1A1614] md:grid-cols-[45%_55%]">
              <div className="flex items-center p-5"><CableCrossSection configuration={activeConfiguration} large /></div>
              <div className="border-t border-[#E3D7C8] p-6 md:border-l md:border-t-0">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#983B23]">Technical designation</p>
                <h3 className="mt-2 text-2xl font-bold">{activeConfiguration.designation}</h3>
                <dl className="mt-5 grid grid-cols-2 gap-px bg-[#E3D7C8] text-xs">
                  {[
                    ["Conductor count", String(activeConfiguration.conductorCount)],
                    ["Phase size", activeConfiguration.phaseSize],
                    ["Neutral size", activeConfiguration.neutralSize],
                    ["Messenger size", activeConfiguration.messengerSize],
                    ["Street-light size", activeConfiguration.streetLightSize],
                    ["Insulation", activeConfiguration.insulation],
                  ].map(([label, value]) => (
                    <div key={label} className="min-h-20 bg-white p-3"><dt className="font-bold text-[#6E635D]">{label}</dt><dd className="mt-2 font-semibold">{value}</dd></div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="size-explorer" className="mx-auto max-w-[1440px] scroll-mt-20 px-5 py-20 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#983B23]">Conductor size explorer</p><h2 className="mt-3 text-4xl font-extrabold">Manufacturing capability</h2></div>
          <p className="max-w-xl text-sm leading-6 text-[#6E635D]">Available range: 10–120 sq.mm. Only values confirmed in approved company manufacturing data may be treated as catalogue specifications.</p>
        </div>
        <div className="mt-8 flex flex-wrap gap-2">
          {abCableSizes.map((size) => (
            <button key={size} type="button" onClick={() => setActiveSize(size)} className={`h-14 min-w-16 border px-4 text-sm font-bold ${activeSize === size ? "border-[#1A1614] bg-[#1A1614] text-white" : "border-[#E3D7C8] bg-white hover:border-[#1A1614]"}`}>{size}<span className="ml-1 text-[10px]">mm²</span></button>
          ))}
        </div>
        <div className="mt-5 grid border border-[#E3D7C8] bg-white lg:grid-cols-[40%_60%]">
          <div className="border-b border-[#E3D7C8] p-6 lg:border-b-0 lg:border-r">
            <p className="text-xs font-bold uppercase text-[#6E635D]">Selected conductor</p>
            <p className="mt-2 text-6xl font-extrabold tracking-tight">{activeSize}<span className="ml-2 text-xl text-[#6E635D]">sq.mm</span></p>
            <p className="mt-5 text-sm font-bold text-[#983B23]">Approved engineering data required</p>
          </div>
          <div className="grid grid-cols-2 gap-px bg-[#E3D7C8] text-sm sm:grid-cols-3">
            {[
              ["Conductor material", "Aluminium / as specified"],
              ["Strand construction", "Confirm approved data"],
              ["Insulation thickness", "Not published"],
              ["DC resistance", "Not published"],
              ["Cable diameter", "Not published"],
              ["Approximate weight", "Not published"],
            ].map(([label, value]) => <div key={label} className="min-h-28 bg-white p-4"><p className="text-xs font-bold text-[#6E635D]">{label}</p><p className="mt-3 font-semibold">{value}</p></div>)}
          </div>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <span className="text-sm font-bold">Compare sizes</span>
          {abCableSizes.map((size) => (
            <button key={size} type="button" onClick={() => toggleCompare(size)} className={`inline-flex h-9 items-center gap-2 border px-3 text-xs font-bold ${compareSizes.includes(size) ? "border-[#D96B4F] bg-[#FEF4F0] text-[#983B23]" : "border-[#E3D7C8]"}`}>{compareSizes.includes(size) && <Check className="h-3 w-3" />}{size}</button>
          ))}
        </div>
        {compareSizes.length > 0 && (
          <div className="mt-5 overflow-x-auto border border-[#E3D7C8] bg-white">
            <table className="w-full min-w-[600px] text-left text-sm"><thead className="bg-[#F6F1EC]"><tr><th className="p-4">Conductor size</th><th className="p-4">Catalogue status</th><th className="p-4">Manufacturing status</th></tr></thead><tbody>{compareSizes.map((size) => <tr key={size} className="border-t border-[#EDE3D7]"><th className="p-4">{size} sq.mm</th><td className="p-4">Data pending approval</td><td className="p-4">Custom / project review as applicable</td></tr>)}</tbody></table>
          </div>
        )}
      </section>

      <section className="border-y border-[#E3D7C8] bg-[#F6F1EC] py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#983B23]">Messenger selection</p><h2 className="mt-3 text-4xl font-extrabold">Bare or insulated messenger</h2>
          <div className="mt-8 grid border border-[#E3D7C8] bg-white md:grid-cols-2">
            {[{ title: "Bare aluminium-alloy messenger", badge: "Mechanical support", detail: "No messenger insulation is assumed unless it is explicitly included in the approved construction. It may provide support and, only where specified, serve the neutral function." }, { title: "Insulated aluminium-alloy messenger", badge: "Insulated option", detail: "Provides messenger insulation as specified in the approved cable design. This must not be confused with phase or neutral insulation; each conductor role should be confirmed independently." }].map((item) => (
              <article key={item.title} className="p-7 md:border-r md:border-[#E3D7C8] md:last:border-r-0"><p className="text-xs font-bold text-[#983B23]">{item.badge}</p><h3 className="mt-3 text-xl font-bold">{item.title}</h3><p className="mt-4 text-sm leading-7 text-[#573A29]">{item.detail}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[35%_65%]">
          <div><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#983B23]">Technical summary</p><h2 className="mt-3 text-4xl font-extrabold">Specification register</h2><p className="mt-5 text-sm leading-7 text-[#6E635D]">No dimensions or test results are published unless they are confirmed by approved Clamshell manufacturing data.</p></div>
          <div className="overflow-x-auto border border-[#E3D7C8] bg-white">
            <table className="w-full min-w-[620px] text-left text-sm"><tbody>{[
              ["Rated voltage", "To be confirmed"],
              ["Phase conductor count", "Configuration-dependent"],
              ["Phase cross-section", "10–120 sq.mm capability"],
              ["Neutral conductor", "Separate or messenger function as approved"],
              ["Messenger conductor", "Bare or insulated, project-specific"],
              ["Street-light conductor", "Configuration-dependent"],
              ["Insulation", "XLPE or PE — select via engineering review"],
              ["Applicable standards", "To be confirmed"],
              ["Testing", "Resistance and insulation verification subject to approved test plan"],
              ["Technical drawing", "Reference image only; no unverified dimensions"],
            ].map(([label, value]) => <tr key={label} className="border-b border-[#EDE3D7] last:border-0"><th className="w-[42%] p-4 align-top text-[#6E635D]">{label}</th><td className="p-4 font-semibold">{value}</td></tr>)}</tbody></table>
          </div>
        </div>
      </section>

      <section className="bg-[#1A1614] py-20 text-white">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#D96B4F]">Product gallery</p><h2 className="mt-3 text-4xl font-extrabold">Structure and application references</h2>
          <div className="mt-8 grid gap-px bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
            {gallery.map((item, index) => (
              <button key={item.src} type="button" onClick={() => setGalleryIndex(index)} className="group relative aspect-[4/3] overflow-hidden bg-[#2C2522] text-left">
                <Image src={item.src} alt={item.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-[linear-gradient(transparent,rgba(7,18,30,.92))] px-4 pb-4 pt-14"><span className="text-xs font-bold">{item.caption}</span><Expand className="h-4 w-4" /></div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {galleryIndex !== null && (
        <div role="dialog" aria-modal="true" aria-label="Image preview" className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-5">
          <button type="button" aria-label="Close image preview" onClick={() => setGalleryIndex(null)} className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center border border-white/30 text-white"><X className="h-5 w-5" /></button>
          <div className="relative h-[78vh] w-full max-w-6xl"><Image src={gallery[galleryIndex].src} alt={gallery[galleryIndex].alt} fill sizes="100vw" className="object-contain" /></div>
        </div>
      )}

      <section id="configurator" className="scroll-mt-20 bg-[#FDFBF9] py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#983B23]">Engineering configurator</p><h2 className="mt-3 text-4xl font-extrabold">Build a cable configuration for review</h2>
          <div className="mt-8 grid border border-[#E3D7C8] bg-white lg:grid-cols-[58%_42%]">
            <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-7">
              <label className="text-xs font-bold text-[#6E635D]">Phase system<select value={phaseCount} onChange={(e) => setPhaseCount(e.target.value)} className="mt-2 h-12 w-full border border-[#E3D7C8] px-3 text-sm"><option value="1">Single-phase</option><option value="3">Three-phase</option></select></label>
              <label className="text-xs font-bold text-[#6E635D]">Phase size<select value={phaseSize} onChange={(e) => setPhaseSize(e.target.value)} className="mt-2 h-12 w-full border border-[#E3D7C8] px-3 text-sm">{abCableSizes.map((size) => <option key={size}>{size}</option>)}</select></label>
              <label className="flex items-center gap-3 text-sm font-bold"><input type="checkbox" checked={separateNeutral} onChange={(e) => setSeparateNeutral(e.target.checked)} />Separate neutral required</label>
              {separateNeutral && <label className="text-xs font-bold text-[#6E635D]">Neutral size<select value={neutralSize} onChange={(e) => setNeutralSize(e.target.value)} className="mt-2 h-12 w-full border border-[#E3D7C8] px-3 text-sm">{abCableSizes.map((size) => <option key={size}>{size}</option>)}</select></label>}
              <label className="text-xs font-bold text-[#6E635D]">Messenger size<select value={messengerSize} onChange={(e) => setMessengerSize(e.target.value)} className="mt-2 h-12 w-full border border-[#E3D7C8] px-3 text-sm">{abCableSizes.map((size) => <option key={size}>{size}</option>)}</select></label>
              <label className="text-xs font-bold text-[#6E635D]">Messenger type<select value={messengerType} onChange={(e) => setMessengerType(e.target.value)} className="mt-2 h-12 w-full border border-[#E3D7C8] px-3 text-sm"><option>Bare</option><option>Insulated</option></select></label>
              <label className="flex items-center gap-3 text-sm font-bold"><input type="checkbox" checked={streetLight} onChange={(e) => setStreetLight(e.target.checked)} />Street-light conductor required</label>
              {streetLight && <label className="text-xs font-bold text-[#6E635D]">Street-light size<select value={streetSize} onChange={(e) => setStreetSize(e.target.value)} className="mt-2 h-12 w-full border border-[#E3D7C8] px-3 text-sm">{abCableSizes.map((size) => <option key={size}>{size}</option>)}</select></label>}
              <label className="text-xs font-bold text-[#6E635D]">Insulation<select value={insulation} onChange={(e) => setInsulation(e.target.value)} className="mt-2 h-12 w-full border border-[#E3D7C8] px-3 text-sm"><option>XLPE</option><option>PE</option></select></label>
              <label className="text-xs font-bold text-[#6E635D]">Applicable standard<select value={standard} onChange={(e) => setStandard(e.target.value)} className="mt-2 h-12 w-full border border-[#E3D7C8] px-3 text-sm"><option>To be confirmed</option><option>Indian standard — exact edition required</option><option>Customer / tender specification</option></select></label>
            </div>
            <aside className="border-t border-[#E3D7C8] bg-[#2C2522] p-7 text-white lg:border-l lg:border-t-0">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D96B4F]">Configuration summary</p>
              <h3 className="mt-3 text-2xl font-bold">{designation} sq.mm</h3>
              <dl className="mt-6 divide-y divide-white/10 text-sm">{[
                ["Phase system", phaseCount === "1" ? "Single-phase" : "Three-phase"],
                ["Messenger", `${messengerType}, ${messengerSize} sq.mm`],
                ["Neutral", separateNeutral ? `${neutralSize} sq.mm, separate` : "Shared / messenger function if approved"],
                ["Street-light", streetLight ? `${streetSize} sq.mm` : "Not selected"],
                ["Insulation", insulation],
                ["Status", "Engineering review required"],
              ].map(([label, value]) => <div key={label} className="flex justify-between gap-5 py-3"><dt className="text-white/55">{label}</dt><dd className="text-right font-bold">{value}</dd></div>)}</dl>
              <Link href="/contact?product=AB%20Cable" className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 bg-[#D96B4F] px-5 text-sm font-bold">Request engineering review <ArrowRight className="h-4 w-4" /></Link>
            </aside>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#983B23]">Technical FAQ</p><h2 className="mt-3 text-4xl font-extrabold">Frequently asked questions</h2>
        <div className="mt-8 divide-y divide-[#E3D7C8] border-y border-[#E3D7C8]">
          {[
            ["What is Aerial Bunched Cable?", "ABC is an overhead low-voltage cable system in which insulated conductors are bunched together around a support or messenger arrangement."],
            ["How does ABC differ from bare overhead conductors?", "Its insulated conductors reduce exposed live surfaces and the bundled layout can improve clearance and fault resistance in congested or tree-prone routes."],
            ["What does 3 × 50 + 1 × 50 + 1 × 35 mean?", "It is a conductor-area notation: three 50 sq.mm phase conductors, one 50 sq.mm neutral conductor and one 35 sq.mm messenger or additional conductor, where the project’s approved designation confirms the role of each term."],
            ["What is the difference between bare and insulated messenger?", "A bare messenger provides mechanical support and may have an approved neutral function. An insulated messenger includes insulation but still requires project-specific role confirmation."],
            ["Can ABC have a separate neutral?", "Yes. Some configurations use a separate neutral conductor, while others use an approved messenger as the neutral; the construction must be confirmed before procurement."],
            ["What is XLPE versus PE insulation?", "XLPE is cross-linked polyethylene, while PE is polyethylene. Selection depends on the approved cable standard and operating requirements."],
            ["What is the applicable Indian standard?", "The applicable standard and edition must be confirmed from tender documents or Clamshell’s approved manufacturing specification."],
            ["Can customers request customised conductor sizes?", "Custom configurations can be submitted for engineering review. Publishing a 10–120 sq.mm capability does not imply that every combination is catalogue-approved."],
          ].map(([question, answer]) => (
            <details key={question} className="group py-5"><summary className="cursor-pointer list-none text-base font-bold marker:hidden"><span className="flex items-center justify-between gap-4">{question}<ChevronDown className="h-5 w-5 transition-transform group-open:rotate-180" /></span></summary><p className="mt-3 max-w-4xl text-sm leading-7 text-[#573A29]">{answer}</p></details>
          ))}
        </div>
      </section>

    </div>
  );
}

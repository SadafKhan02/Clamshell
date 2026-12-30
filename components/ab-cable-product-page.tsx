"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  Expand,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import {
  abCableConfigurations,
  abCableSizes,
  abCableSizeSpecifications,
  type AbCableSize,
  type AbCableConfiguration,
  type AbCableSizeSpecification,
} from "@/data/ab-cable";

const anatomy = [
  { id: "phase", label: "Phase conductor", detail: "Carries the three-phase or single-phase supply current.", material: "Aluminium conductor", construction: "Stranded aluminium core with XLPE or PE insulation.", image: "/ab_cable/ab5.png", imageAlt: "Insulated cable conductor with an exposed stranded aluminium core" },
  { id: "neutral", label: "Neutral conductor", detail: "Provides the neutral return path where configured separately.", material: "Aluminium or aluminium alloy", construction: "Insulated or bare construction, subject to approved design.", image: "/ab_cable/ab4.png", imageAlt: "Cable conductor assembly showing insulated and bare conductor sections" },
  { id: "messenger", label: "Messenger conductor", detail: "Carries mechanical support loads and may also serve as neutral when approved.", material: "Aluminium alloy", construction: "Bare or insulated stranded conductor, design-dependent.", image: "/ab_cable/ab3.png", imageAlt: "Close-up of stranded aluminium messenger conductor" },
  { id: "street", label: "Street lighting conductor", detail: "Provides an additional insulated conductor for street-lighting circuits where specified.", material: "Aluminium conductor", construction: "Separate conductor used only in the applicable configuration.", image: "/ab_cable/ab7.png", imageAlt: "General overhead cable installation reference; a separate street-lighting conductor is not identified" },
];

const sizeReferenceImages: Record<AbCableSize, { src: string; alt: string; caption: string }> = {
  10: { src: "/ab_cable/ab3.png", alt: "Stranded aluminium conductor reference", caption: "Stranded conductor reference" },
  16: { src: "/ab_cable/ab4.png", alt: "Bundled aerial cable conductors reference", caption: "Bundled cable reference" },
  25: { src: "/ab_cable/ab1.png", alt: "Black insulated cable bundle reference", caption: "Insulated cable bundle reference" },
  35: { src: "/ab_cable/ab5.png", alt: "Cut cable conductors with exposed aluminium strands reference", caption: "Cable conductor reference" },
  50: { src: "/ab_cable/ab3.png", alt: "Stranded aluminium conductor reference", caption: "Stranded conductor reference" },
  70: { src: "/ab_cable/ab4.png", alt: "Bundled aerial cable conductors reference", caption: "Bundled cable reference" },
  95: { src: "/ab_cable/ab1.png", alt: "Black insulated cable bundle reference", caption: "Insulated cable bundle reference" },
  120: { src: "/ab_cable/ab5.png", alt: "Cut cable conductors with exposed aluminium strands reference", caption: "Cable conductor reference" },
};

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

function AbCableSizeDrawing({ specification }: { specification: AbCableSizeSpecification }) {
  const phases = [
    { x: 78, y: 80, label: "R" },
    { x: 170, y: 52, label: "Y" },
    { x: 262, y: 80, label: "B" },
  ];

  return (
    <figure className="flex h-full flex-col bg-[#FBF7F2] p-4">
      <svg viewBox="0 0 340 220" role="img" aria-label={`${specification.size} square millimetre ABC arrangement schematic showing three phase conductors, messenger-cum-neutral, and optional street-lighting conductor`} className="mx-auto w-full max-w-[390px]">
        <text x="170" y="18" textAnchor="middle" fill="#6E635D" fontSize="11" fontWeight="700">{specification.size} mm² · SCHEMATIC ONLY</text>
        {phases.map(({ x, y, label }) => (
          <g key={label}>
            <circle cx={x} cy={y} r="32" fill="#D96B4F" />
            <circle cx={x} cy={y} r="22" fill="#785135" />
            <text x={x} y={y + 5} textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">{label}</text>
          </g>
        ))}
        <g>
          <circle cx="115" cy="158" r="31" fill="#C8B4A2" />
          <circle cx="115" cy="158" r="21" fill="#785135" />
          <text x="115" y="162" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">M/N</text>
          <text x="115" y="203" textAnchor="middle" fill="#4A2D1A" fontSize="9" fontWeight="700">Messenger / neutral</text>
        </g>
        <g>
          <circle cx="225" cy="158" r="31" fill="none" stroke="#D96B4F" strokeWidth="4" strokeDasharray="5 4" />
          <circle cx="225" cy="158" r="21" fill="#785135" />
          <text x="225" y="162" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">SL</text>
          <text x="225" y="203" textAnchor="middle" fill="#4A2D1A" fontSize="9" fontWeight="700">Optional lighting</text>
        </g>
      </svg>
      <figcaption className="mt-auto border-t border-[#E3D7C8] pt-3 text-xs leading-5 text-[#6E635D]">
        Topology reference only — not to scale. The optional street-lighting conductor is excluded from the base designation. No separate insulated neutral is shown.
      </figcaption>
    </figure>
  );
}

export function AbCableProductPage() {
  const [activeAnatomy, setActiveAnatomy] = useState(anatomy[0]);
  const [activeSize, setActiveSize] = useState<AbCableSize>(16);
  const [activeConfiguration, setActiveConfiguration] = useState(abCableConfigurations[1]);
  const [phaseCount, setPhaseCount] = useState("3");
  const [phaseSize, setPhaseSize] = useState("50");
  const [separateNeutral, setSeparateNeutral] = useState(false);
  const [neutralSize, setNeutralSize] = useState("50");
  const [messengerSize, setMessengerSize] = useState("35");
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
  const selectedPhaseReference = abCableSizeSpecifications.find(
    (specification) => String(specification.size) === phaseSize,
  );
  const configurationMatchesReference =
    phaseCount === "3" &&
    !separateNeutral &&
    messengerType === "Bare" &&
    selectedPhaseReference?.status === "standard-reference" &&
    String(selectedPhaseReference.messengerNeutralSize) === messengerSize;
  const selectedSizeSpecification =
    abCableSizeSpecifications.find((specification) => specification.size === activeSize) ??
    abCableSizeSpecifications[0];
  const selectedSizeImage = sizeReferenceImages[activeSize];
  const sizeStatus =
    selectedSizeSpecification.status === "standard-reference"
      ? "Reference configuration · validation required"
      : selectedSizeSpecification.status === "custom"
        ? "Custom design · technical approval required"
        : "Extended design · manufacturer verification required";
  const sizeDetails: [string, string][] = [
    ["Phase conductor area", `${selectedSizeSpecification.size} mm² per phase`],
    [
      "Messenger-cum-neutral",
      selectedSizeSpecification.messengerNeutralSize
        ? `${selectedSizeSpecification.messengerNeutralSize} mm²${selectedSizeSpecification.status === "extended-review" ? "*" : ""}`
        : "To be engineered and approved",
    ],
    [
      "Separate insulated neutral",
      "Not included in the base reference; messenger-cum-neutral serves the neutral function where approved.",
    ],
    ["Aluminium construction", "Stranded aluminium; strand count and lay-up not verified."],
    ["Insulation material", "XLPE or PE; final material requires approved specification."],
    [
      "Insulation thickness",
      selectedSizeSpecification.phaseInsulationThickness
        ? `${selectedSizeSpecification.phaseInsulationThickness} mm${selectedSizeSpecification.status === "extended-review" ? "*" : " (reference)"}`
        : "Not supplied — technical approval required",
    ],
    ["Voltage grade", "Not verified — confirm against approved manufacturer datasheet."],
    ["Applicable standard", selectedSizeSpecification.standard],
    ["Cable designation", selectedSizeSpecification.designation],
    ["Approx. overall diameter / weight", "Not published — approved manufacturer data required."],
  ];

  const gallery = [
    { src: "/ab_cable/ab1.png", alt: "ABC cable configuration cross-section reference", caption: "Cable configuration reference" },
    { src: "/ab_cable/ab2.png", alt: "ABC cable cross-section arrangements", caption: "Phase and neutral conductor arrangements" },
    { src: "/ab_cable/ab3.png", alt: "Stranded aluminium conductors", caption: "Stranded conductor construction reference" },
    { src: "/ab_cable/ab4.png", alt: "Insulated ABC cable construction", caption: "Insulated cable construction reference" },
    { src: "/ab_cable/ab5.png", alt: "Exposed aluminium cable conductors", caption: "Conductor assembly reference" },
    { src: "/ab_cable/ab7.png", alt: "ABC cable messenger on an overhead line", caption: "Overhead line installation reference" },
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
                  Technical Reference for Overhead Distribution.
                </p>
                <p className="mt-3 max-w-[34rem] text-sm leading-7 text-[#573A29] sm:text-base">
                  Explore reference configurations for low-voltage overhead distribution. Final design, availability and compliance require written technical approval.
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
            <Image src="/ab_cable/ab1.png" alt="Reference photograph of bundled insulated cable conductors; manufacturer and size are not identified" fill priority sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover object-center" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-[#1A1614]/75 px-4 py-3 text-xs leading-5 text-white">Cable reference image · manufacturer and conductor size not verified</figcaption>
          </figure>
        </div>
        <div aria-label="Proposed Aerial Bunched Cable reference size range pending technical approval" className="border-y border-[#E3D7C8] bg-white">
          <div className="mx-auto grid max-w-7xl grid-cols-4 gap-y-4 px-4 py-5 sm:grid-cols-8 sm:px-6 lg:px-8 lg:py-6">
            {abCableSizes.map((size) => (
              <a key={size} href="#size-explorer" className="border-r border-[#E3D7C8] px-3 first:pl-0 last:border-r-0">
                <p className="text-[10px] font-bold uppercase tracking-wide text-[#6E635D]">Reference size</p>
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
              <p className="absolute inset-x-0 bottom-0 bg-[#1A1614]/80 px-3 py-2 text-[10px] font-semibold text-white">Construction reference image · not size-specific</p>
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
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#983B23]">Conductor size catalogue</p>
          <h2 className="mt-3 text-4xl font-extrabold">Explore ABC Cable Sizes</h2>
          <p className="mt-5 text-sm leading-7 text-[#573A29]">
            The 16–95 mm² messenger combinations and insulation thicknesses below are reference values supplied in the project brief, not independently verified Clamshell production specifications.
          </p>
        </div>
        <div className="mt-6 border border-[#E3D7C8] bg-[#FEF4F0] p-5 text-sm leading-6 text-[#4A2D1A]">
          <strong>Business and image status:</strong> Current product data identifies AB Cable as a proposed product and states manufacturing has not commenced. No size-specific Clamshell product photographs or approved datasheets were supplied. Images below are labelled construction references; they do not prove product availability, manufacturing, certification or size.
        </div>
        <nav aria-label="Select AB Cable phase size" className="mt-7 border-y border-[#E3D7C8] bg-white">
          <div className="flex flex-wrap gap-2 p-3">
            {abCableSizes.map((size) => (
              <button
                key={size}
                type="button"
                aria-pressed={activeSize === size}
                onClick={() => setActiveSize(size)}
                className={`shrink-0 rounded-full border px-4 py-2 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B4F] ${activeSize === size ? "border-[#4A2D1A] bg-[#4A2D1A] text-white" : "border-[#D8D2CC] bg-white text-[#4A2D1A] hover:border-[#D96B4F]"}`}
              >
                {size} sq.mm
              </button>
            ))}
          </div>
        </nav>
        <article aria-live="polite" className="mt-7 border border-[#E3D7C8] bg-white">
          <div className="grid lg:grid-cols-2">
            <div className="min-w-0 p-5 sm:p-7">
              <h3 className="text-3xl font-black text-[#4A2D1A]">
                {selectedSizeSpecification.size} <span className="text-xl">sq.mm</span>
              </h3>
              <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-[#6E635D]">LT Aerial Bunched Cable</p>
              <figure key={activeSize} className="relative mt-3 aspect-[4/3] overflow-hidden rounded-2xl bg-[#F6F1EC]">
                <Image
                  src={selectedSizeImage.src}
                  alt={selectedSizeImage.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain p-2 transition-opacity duration-300"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-[#1A1614]/80 px-3 py-2 text-xs font-semibold text-white">
                  {selectedSizeImage.caption} · not size-specific
                </figcaption>
              </figure>
              <div className="mt-4 overflow-hidden rounded-xl border border-[#E3D7C8]">
                <p className="border-b border-[#E3D7C8] bg-[#FBF7F2] px-4 py-2 text-xs font-bold uppercase tracking-wide text-[#6E635D]">
                  Arrangement schematic · not to scale
                </p>
                <AbCableSizeDrawing specification={selectedSizeSpecification} />
              </div>
            </div>
            <div className="min-w-0 border-t border-[#E3D7C8] p-5 sm:p-7 lg:border-l lg:border-t-0">
              <h4 className="text-lg font-bold text-[#4A2D1A]">Technical Specifications</h4>
              <dl className="mt-3 space-y-3">
                {[
                  ["Phase configuration", `${selectedSizeSpecification.phaseCount} × ${selectedSizeSpecification.size}`],
                  [
                    "Messenger / Neutral",
                    selectedSizeSpecification.messengerNeutralSize
                      ? `${selectedSizeSpecification.messengerNeutralSize} sq.mm${selectedSizeSpecification.status === "extended-review" ? "*" : ""}`
                      : "Requires technical approval",
                  ],
                  [
                    "Insulation thickness",
                    selectedSizeSpecification.phaseInsulationThickness
                      ? `${selectedSizeSpecification.phaseInsulationThickness} mm${selectedSizeSpecification.status === "extended-review" ? "*" : ""}`
                      : "Requires technical approval",
                  ],
                  ["Street lighting core", "16 sq.mm optional"],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-sm text-[#6E635D]">{label}</dt>
                    <dd className="mt-1 font-bold text-[#1A1614]">{value}</dd>
                  </div>
                ))}
              </dl>
              <span className={`mt-4 inline-flex rounded-full px-3 py-1 text-xs font-bold ${selectedSizeSpecification.status === "standard-reference" ? "bg-[#EAF6EE] text-[#16723A]" : "bg-[#FEF4F0] text-[#983B23]"}`}>
                {sizeStatus}
              </span>
              <div className="mt-6 border-t border-[#EDE3D7] pt-5">
                <h5 className="font-bold text-[#4A2D1A]">Additional Technical Details</h5>
                <dl className="mt-3 divide-y divide-[#EDE3D7]">
                  {sizeDetails.map(([label, value]) => (
                    <div key={label} className="grid gap-1 py-3 text-sm sm:grid-cols-[38%_1fr] sm:gap-4">
                      <dt className="font-semibold text-[#6E635D]">{label}</dt>
                      <dd className="leading-6 text-[#1A1614]">{value}</dd>
                    </div>
                  ))}
                </dl>
                {selectedSizeSpecification.status === "extended-review" && (
                  <p className="mt-3 text-xs leading-5 text-[#983B23]">
                    * Proposed values shown in the supplied design reference only; confirm against an approved manufacturer specification before use.
                  </p>
                )}
                <p className="mt-4 border-l-2 border-[#D96B4F] bg-[#FDFBF9] p-4 text-sm leading-6 text-[#573A29]">
                  {selectedSizeSpecification.note}
                </p>
              </div>
            </div>
          </div>
        </article>
        <section aria-labelledby="ab-cable-comparison-heading" className="mt-12">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#983B23]">At a glance</p>
          <h3 id="ab-cable-comparison-heading" className="mt-3 text-3xl font-extrabold">Technical comparison</h3>
          <div className="mt-5 overflow-x-auto border border-[#E3D7C8] bg-white">
            <table className="w-full min-w-[850px] text-left text-sm">
              <thead className="bg-[#F6F1EC] text-xs uppercase tracking-wide text-[#4A2D1A]">
                <tr>
                  <th scope="col" className="p-4">Cable size</th>
                  <th scope="col" className="p-4">Phase configuration</th>
                  <th scope="col" className="p-4">Messenger size</th>
                  <th scope="col" className="p-4">Lighting conductor</th>
                  <th scope="col" className="p-4">Insulation thickness</th>
                  <th scope="col" className="p-4">Voltage grade</th>
                </tr>
              </thead>
              <tbody>
                {abCableSizeSpecifications.map((specification) => (
                  <tr key={specification.size} className="border-t border-[#EDE3D7]">
                    <th scope="row" className="p-4">{specification.size} mm²</th>
                    <td className="p-4">3 × {specification.size} mm² (proposed/reference)</td>
                    <td className="p-4">{specification.messengerNeutralSize ? `${specification.messengerNeutralSize} mm²${specification.status === "extended-review" ? "*" : ""}` : "Requires verification"}</td>
                    <td className="p-4">Optional 16 mm²</td>
                    <td className="p-4">{specification.phaseInsulationThickness ? `${specification.phaseInsulationThickness} mm${specification.status === "extended-review" ? "*" : " (reference)"}` : "Not verified"}</td>
                    <td className="p-4">Not verified</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm leading-6 text-[#6E635D]">Optional lighting conductors are not included in the base designations. Sizes 10 mm² and 120 mm² require custom/extended technical approval. Asterisks mark proposed 120 mm² messenger and insulation values from the supplied design reference; confirm all values against an approved manufacturer datasheet before order or tender use.</p>
        </section>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[35%_65%]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#983B23]">Cable construction</p>
            <h2 className="mt-3 text-4xl font-extrabold">How the ABC arrangement is built</h2>
            <p className="mt-5 text-sm leading-7 text-[#573A29]">
              The reference arrangement combines three individually insulated phase conductors with one messenger-cum-neutral conductor. A street-lighting core may be specified separately. Actual materials, insulation and conductor roles must follow the approved cable design.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { title: "Phase cores", body: "Three phase conductors labelled R, Y and B in the engineering schematic. Insulation type and thickness are design-specific.", image: "/ab_cable/ab5.png", alt: "Insulated conductors with exposed stranded ends" },
              { title: "Messenger-cum-neutral", body: "One conductor has both the mechanical messenger role and the neutral role in the reference designation. It is not an additional neutral core.", image: "/ab_cable/ab3.png", alt: "Stranded aluminium conductor reference" },
              { title: "Street-lighting core", body: "A 16 mm² core is an optional reference only. It is not part of the base cable designation unless included in an approved schedule. No supplied photograph identifies this core.", image: "/ab_cable/ab7.png", alt: "General overhead cable installation reference; a street-lighting core is not identified" },
            ].map((item) => (
              <article key={item.title} className="border border-[#E3D7C8] bg-white">
                <div className="relative aspect-[4/3] bg-[#F6F1EC]">
                  <Image src={item.image} alt={item.alt} fill sizes="(max-width: 640px) 100vw, 25vw" className="object-contain p-3" />
                </div>
                <div className="p-5">
                  <p className="text-[10px] font-bold uppercase tracking-wide text-[#983B23]">Reference image · not size-specific</p>
                  <h3 className="mt-2 text-lg font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#573A29]">{item.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[#E3D7C8] bg-[#F6F1EC] py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#983B23]">Messenger and neutral roles</p>
          <h2 className="mt-3 text-4xl font-extrabold">One conductor can have two distinct jobs</h2>
          <div className="mt-8 grid gap-px border border-[#E3D7C8] bg-[#E3D7C8] md:grid-cols-3">
            {[
              { title: "Messenger-cum-neutral", badge: "Reference base arrangement", detail: "The same conductor provides mechanical support and the neutral electrical path when the approved design specifies both functions. The size table uses this combined role." },
              { title: "Separate insulated neutral", badge: "Additional conductor", detail: "A separate neutral is electrically distinct from the messenger and adds another core. It is not represented in the base phase-plus-messenger designations on this page." },
              { title: "Bare or insulated messenger", badge: "Construction needs approval", detail: "Messenger insulation is a separate construction choice from phase insulation and neutral insulation. Do not infer it from the phase-core insulation thickness." },
            ].map((item) => (
              <article key={item.title} className="bg-white p-7">
                <p className="text-xs font-bold text-[#983B23]">{item.badge}</p>
                <h3 className="mt-3 text-xl font-bold">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-[#573A29]">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#983B23]">Insulation materials</p>
          <h2 className="mt-3 text-4xl font-extrabold">XLPE and PE selection</h2>
          <p className="mt-4 text-sm leading-7 text-[#573A29]">Both names refer to polymer insulation families. The selected compound, applicable properties, nominal thickness and test requirements must be stated in the approved specification; this catalogue does not assign a grade or performance rating.</p>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <article className="border border-[#E3D7C8] bg-white p-6">
            <p className="text-xs font-bold uppercase tracking-wide text-[#983B23]">XLPE</p>
            <h3 className="mt-2 text-xl font-bold">Cross-linked polyethylene</h3>
            <p className="mt-3 text-sm leading-7 text-[#573A29]">A cross-linked polyethylene insulation option. Confirm the XLPE compound designation, extrusion thickness and required tests in the approved cable datasheet.</p>
          </article>
          <article className="border border-[#E3D7C8] bg-white p-6">
            <p className="text-xs font-bold uppercase tracking-wide text-[#983B23]">PE</p>
            <h3 className="mt-2 text-xl font-bold">Polyethylene</h3>
            <p className="mt-3 text-sm leading-7 text-[#573A29]">A polyethylene insulation option. Confirm the PE grade, weathering requirements, thickness and compliance criteria against the selected standard and project documents.</p>
          </article>
        </div>
      </section>

      <section className="border-y border-[#E3D7C8] bg-[#F6F1EC] py-20">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 sm:px-8 lg:grid-cols-[42%_58%] lg:px-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#983B23]">Applications</p>
            <h2 className="mt-3 text-4xl font-extrabold">Low-voltage overhead distribution</h2>
            <p className="mt-4 text-sm leading-7 text-[#573A29]">ABC may be considered for overhead distribution schemes where the utility or project engineer approves the cable construction, support system, clearances and installation method.</p>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-[#4A2D1A]">
              <li>Rural and village distribution planning</li>
              <li>Urban overhead distribution routes</li>
              <li>Tree-adjacent routes, subject to statutory clearance and utility review</li>
              <li>Street-lighting circuits when a separate lighting core is specified</li>
            </ul>
          </div>
          <figure className="relative min-h-72 overflow-hidden bg-white">
            <Image src="/ab_cable/ab7.png" alt="Overhead bundled cable installation reference on a utility pole" fill sizes="(max-width: 1024px) 100vw, 58vw" className="object-cover" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-[#1A1614]/85 px-4 py-3 text-xs leading-5 text-white">General overhead cable installation reference — not a Clamshell project or a specific cable-size claim.</figcaption>
          </figure>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#983B23]">Engineering considerations</p>
        <h2 className="mt-3 text-4xl font-extrabold">Technical advantages depend on the complete design</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Bunched construction", "Keeps specified phase conductors together as one overhead cable arrangement."],
            ["Insulated phases", "The phase cores are insulated according to the selected, approved construction."],
            ["Combined support and neutral", "A messenger-cum-neutral design combines these functions in one conductor where specified."],
            ["Optional lighting core", "A separate street-lighting conductor may be included when called out in the project design."],
          ].map(([title, detail]) => (
            <article key={title} className="border-t-2 border-[#D96B4F] bg-[#FBF7F2] p-5">
              <h3 className="text-lg font-bold">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#573A29]">{detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#2C2522] py-20 text-white">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#D96B4F]">Typical industry sequence</p>
          <h2 className="mt-3 text-4xl font-extrabold">From conductor wire to bunched cable</h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-white/75">The stages below describe a typical ABC manufacturing workflow only. They are not a claim that Clamshell currently operates this process or has these production capabilities; current company product data says cable manufacturing has not commenced.</p>
          <ol className="mt-8 grid gap-px border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "Aluminium wire drawing and incoming material verification",
              "Conductor stranding and dimensional checks",
              "Phase insulation extrusion and inspection",
              "Messenger preparation and conductor identification",
              "Cable bunching to the approved lay construction",
              "Electrical, mechanical and dimensional tests per the approved test plan",
              "Marking, drum winding and final release inspection",
              "Packing and dispatch against the accepted order specification",
            ].map((stage, index) => (
              <li key={stage} className="min-h-32 bg-[#1A1614] p-5">
                <span className="text-xs font-bold text-[#D96B4F]">STEP {String(index + 1).padStart(2, "0")}</span>
                <p className="mt-3 text-sm font-semibold leading-6">{stage}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[38%_62%]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#983B23]">Quality and inspection</p>
            <h2 className="mt-3 text-4xl font-extrabold">Tests to define in the approved plan</h2>
            <p className="mt-4 text-sm leading-7 text-[#573A29]">The tests listed are typical verification categories, not a statement of current Clamshell test facilities, certification or test results.</p>
          </div>
          <ul className="grid gap-px border border-[#E3D7C8] bg-[#E3D7C8] sm:grid-cols-2">
            {[
              "Conductor resistance",
              "Insulation material and thickness",
              "Insulation resistance",
              "Voltage withstand",
              "Messenger tensile or breaking-load requirements",
              "Cable dimensions and visual workmanship",
            ].map((test) => (
              <li key={test} className="bg-white p-5 text-sm font-semibold">{test}<span className="mt-2 block text-xs font-normal leading-5 text-[#6E635D]">Confirm method, acceptance limits and records from the applicable specification.</span></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[35%_65%]">
          <div><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#983B23]">Technical summary</p><h2 className="mt-3 text-4xl font-extrabold">Specification register</h2><p className="mt-5 text-sm leading-7 text-[#6E635D]">No dimensions or test results are published unless they are confirmed by approved Clamshell manufacturing data.</p></div>
          <div className="overflow-x-auto border border-[#E3D7C8] bg-white">
            <table className="w-full min-w-[620px] text-left text-sm"><tbody>{[
              ["Primary reference", "IS 14255:1995 as named in the project brief; current status and amendments require verification."],
              ["Reference combinations", "16–95 mm² values are supplied design references, not approved manufacturer data."],
              ["10 mm² phase", "Custom design; technical approval required."],
              ["120 mm² phase", "Extended design; messenger and construction require manufacturer verification."],
              ["Separate neutral", "Not included in the messenger-cum-neutral base designation."],
              ["Voltage grade", "Not supplied; confirm on approved datasheet."],
              ["BIS certification", "No certification claim is made on this page."],
              ["Manufacturing status", "Current product data marks AB Cable as proposed; manufacturing has not commenced."],
            ].map(([label, value]) => <tr key={label} className="border-b border-[#EDE3D7] last:border-0"><th className="w-[42%] p-4 align-top text-[#6E635D]">{label}</th><td className="p-4 font-semibold">{value}</td></tr>)}</tbody></table>
          </div>
        </div>
      </section>

      <section className="bg-[#1A1614] py-20 text-white">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#D96B4F]">Product gallery</p><h2 className="mt-3 text-4xl font-extrabold">Structure and application references</h2>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-white/70">These supplied visuals are general product or construction references, not verified size-specific Clamshell product photographs or certified engineering drawings.</p>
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
              <label className="text-xs font-bold text-[#6E635D]">Phase size<select value={phaseSize} onChange={(e) => { const nextSize = e.target.value; setPhaseSize(nextSize); const reference = abCableSizeSpecifications.find((item) => String(item.size) === nextSize); if (reference?.messengerNeutralSize) setMessengerSize(String(reference.messengerNeutralSize)); }} className="mt-2 h-12 w-full border border-[#E3D7C8] px-3 text-sm">{abCableSizes.map((size) => <option key={size}>{size}</option>)}</select></label>
              <label className="flex items-center gap-3 text-sm font-bold"><input type="checkbox" checked={separateNeutral} onChange={(e) => setSeparateNeutral(e.target.checked)} />Add a separate insulated neutral</label>
              {separateNeutral && <label className="text-xs font-bold text-[#6E635D]">Separate neutral size<select value={neutralSize} onChange={(e) => setNeutralSize(e.target.value)} className="mt-2 h-12 w-full border border-[#E3D7C8] px-3 text-sm">{abCableSizes.map((size) => <option key={size}>{size}</option>)}</select></label>}
              <label className="text-xs font-bold text-[#6E635D]">Messenger-cum-neutral size<select value={messengerSize} onChange={(e) => setMessengerSize(e.target.value)} className="mt-2 h-12 w-full border border-[#E3D7C8] px-3 text-sm">{abCableSizes.map((size) => <option key={size}>{size}</option>)}</select><span className="mt-1 block font-normal leading-5">{configurationMatchesReference ? "Matches supplied reference pairing; not a verified Clamshell SKU." : "Custom or extended pairing; technical approval is required."}</span></label>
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
                ["Messenger-cum-neutral", `${messengerType}, ${messengerSize} sq.mm`],
                ["Separate neutral", separateNeutral ? `${neutralSize} sq.mm, added core` : "Not selected"],
                ["Street-light", streetLight ? `${streetSize} sq.mm` : "Not selected"],
                ["Insulation", insulation],
                ["Status", configurationMatchesReference ? "Reference pairing — approval still required" : "Custom/extended — engineering review required"],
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

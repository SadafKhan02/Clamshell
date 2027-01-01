"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Cog,
  Fan,
  Factory,
  Gauge,
  Layers3,
  Zap,
} from "lucide-react";
import { useMemo, useState } from "react";
import { buildWhatsAppHref } from "@/components/whatsapp-share-button";
import {
  calculateSuperEnamelledRequirement,
  superEnamelledWireSpecifications,
} from "@/data/super-enamelled-wire-specifications";

type Material = "copper" | "aluminium";
type QuantityUnit = "m" | "km" | "kg";

const materials: Record<Material, { label: string; color: string }> = {
  copper: { label: "Copper", color: "#B85C38" },
  aluminium: { label: "Aluminium", color: "#A7ADB3" },
};

const applications = [
  {
    title: "Electric Motors",
    description: "Insulated winding conductors form coils in electric motor designs.",
    icon: Cog,
  },
  {
    title: "Transformers",
    description: "Used in transformer windings where the selected enamel system is suitable.",
    icon: Zap,
  },
  {
    title: "Electrical Generators",
    description: "Winding conductor for generator designs with specified insulation requirements.",
    icon: Factory,
  },
  {
    title: "Fans and Pumps",
    description: "Common winding applications in fan, pump and appliance motors.",
    icon: Fan,
  },
  {
    title: "Industrial Machinery",
    description: "Can be used in motor winding assemblies across industrial equipment.",
    icon: Gauge,
  },
  {
    title: "Coils and Inductors",
    description: "Supports compact electromagnetic coils when selected for the design.",
    icon: Layers3,
  },
];

function EnamelCrossSection({
  material,
  diameterMm,
  buildUpMm,
}: {
  material: Material;
  diameterMm?: number | null;
  buildUpMm?: number | null;
}) {
  const coreRadius = diameterMm
    ? Math.min(102, Math.max(24, diameterMm * 45))
    : 99;
  const coatingRadius = buildUpMm
    ? Math.min(28, buildUpMm * 45)
    : coreRadius * 0.33;
  const outerRadius = coreRadius + coatingRadius;
  const bareDiameter = diameterMm ? `${formatNumber(diameterMm)} mm` : "(d)";
  const finishedDiameter =
    diameterMm && buildUpMm
      ? `${formatNumber(diameterMm + 2 * buildUpMm)} mm`
      : "(D)";

  return (
    <svg viewBox="0 0 640 420" role="img" aria-label={`Schematic ${materials[material].label.toLowerCase()} super enamelled wire cross-section${diameterMm ? ` for a ${formatNumber(diameterMm)} millimetre bare conductor` : ""}`} className="h-auto w-full">
      <defs>
        <marker id="enamel-arrow" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto-start-reverse"><path d="M0 0 8 4 0 8Z" fill="#D96B4F" /></marker>
      </defs>
      <rect width="640" height="420" rx="18" fill="#FBF7F2" />
      <text x="44" y="40" fill="#4A2D1A" fontSize="15" fontWeight="700">Round wire cross-section · schematic</text>
      <circle cx="270" cy="210" r={outerRadius} fill="#65A6A1" stroke="#315D5C" strokeWidth="3" />
      <circle cx="270" cy="210" r={coreRadius} fill={materials[material].color} stroke="#4A2D1A" strokeWidth="4" />
      <text x="270" y="216" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="700">{materials[material].label} conductor</text>
      <path d="m344 141 87-68h152" fill="none" stroke="#785135" strokeWidth="2" />
      <circle cx="344" cy="141" r="4" fill="#D96B4F" />
      <text x="443" y="59" fill="#4A2D1A" fontSize="12" fontWeight="700">Enamel insulation coating</text>
      <line x1={270 - coreRadius} y1="210" x2={270 + coreRadius} y2="210" stroke="#D96B4F" strokeWidth="2" markerStart="url(#enamel-arrow)" markerEnd="url(#enamel-arrow)" />
      <text x="270" y="239" textAnchor="middle" fill="#983B23" fontSize="12" fontWeight="700">Bare conductor {bareDiameter}</text>
      <line x1={270 - outerRadius} y1="371" x2={270 + outerRadius} y2="371" stroke="#D96B4F" strokeWidth="2" markerStart="url(#enamel-arrow)" markerEnd="url(#enamel-arrow)" />
      <line x1={270 - outerRadius} y1={210 + outerRadius + 8} x2={270 - outerRadius} y2="383" stroke="#D96B4F" strokeWidth="2" />
      <line x1={270 + outerRadius} y1={210 + outerRadius + 8} x2={270 + outerRadius} y2="383" stroke="#D96B4F" strokeWidth="2" />
      <text x="270" y="399" textAnchor="middle" fill="#983B23" fontSize="12" fontWeight="700">Finished overall diameter {finishedDiameter}</text>
      <line x1={270 + coreRadius} y1="210" x2="400" y2="179" stroke="#D96B4F" strokeWidth="2" markerEnd="url(#enamel-arrow)" />
      <text x="411" y="184" fill="#983B23" fontSize="11" fontWeight="700">Coating build-up</text>
      <rect x="472" y="254" width="130" height="54" rx="10" fill="#fff" stroke="#E3D7C8" />
      <circle cx="490" cy="273" r="6" fill={materials[material].color} /><text x="503" y="277" fill="#4A2D1A" fontSize="10">Conductor</text>
      <circle cx="490" cy="291" r="6" fill="#65A6A1" /><text x="503" y="295" fill="#4A2D1A" fontSize="10">Enamel</text>
    </svg>
  );
}

function EnamelCoatingDrawing() {
  return (
    <svg viewBox="0 0 640 420" role="img" aria-label="Enlarged schematic of an electrical enamel layer coating a copper wire surface" className="h-auto w-full">
      <defs><marker id="enamel-detail-arrow" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0 8 4 0 8Z" fill="#D96B4F" /></marker></defs>
      <rect width="640" height="420" rx="18" fill="#FBF7F2" />
      <text x="44" y="40" fill="#4A2D1A" fontSize="15" fontWeight="700">Enlarged coating detail · schematic</text>
      <rect x="71" y="159" width="475" height="142" rx="71" fill="#B85C38" stroke="#4A2D1A" strokeWidth="4" />
      <rect x="71" y="130" width="475" height="29" rx="14" fill="#65A6A1" stroke="#315D5C" strokeWidth="3" />
      <rect x="71" y="301" width="475" height="29" rx="14" fill="#65A6A1" stroke="#315D5C" strokeWidth="3" />
      <path d="m314 158 57-70h160" fill="none" stroke="#785135" strokeWidth="2" />
      <circle cx="314" cy="158" r="4" fill="#D96B4F" />
      <text x="385" y="68" fill="#4A2D1A" fontSize="12" fontWeight="700">Insulating enamel layer</text>
      <path d="m350 225 115 73h92" fill="none" stroke="#785135" strokeWidth="2" />
      <circle cx="350" cy="225" r="4" fill="#D96B4F" />
      <text x="471" y="322" fill="#4A2D1A" fontSize="12" fontWeight="700">Conductor surface</text>
      <line x1="284" y1="132" x2="284" y2="158" stroke="#D96B4F" strokeWidth="2" markerStart="url(#enamel-detail-arrow)" markerEnd="url(#enamel-detail-arrow)" />
      <text x="298" y="148" fill="#983B23" fontSize="11" fontWeight="700">Build-up</text>
      <line x1="74" y1="371" x2="543" y2="371" stroke="#D96B4F" strokeWidth="2" markerStart="url(#enamel-detail-arrow)" markerEnd="url(#enamel-detail-arrow)" />
      <text x="308" y="399" textAnchor="middle" fill="#983B23" fontSize="12" fontWeight="700">Finished wire diameter includes enamel coating</text>
    </svg>
  );
}

function ProductComparison({ material, enamelled }: { material: Material; enamelled: boolean }) {
  return (
    <svg viewBox="0 0 320 180" role="img" aria-label={`Schematic ${enamelled ? "enamel-coated" : "bare"} ${materials[material].label.toLowerCase()} winding wire cross-section`} className="h-auto w-full">
      <rect width="320" height="180" rx="14" fill="#FBF7F2" />
      {enamelled && <circle cx="160" cy="78" r="48" fill="#65A6A1" stroke="#315D5C" strokeWidth="2" />}
      <circle cx="160" cy="78" r={enamelled ? "35" : "48"} fill={materials[material].color} stroke="#4A2D1A" strokeWidth="3" />
      <text x="160" y="153" textAnchor="middle" fill="#4A2D1A" fontSize="12" fontWeight="700">{enamelled ? "Super enamelled" : "Bare conductor"} · {materials[material].label}</text>
    </svg>
  );
}

const formatNumber = (value: number, maximumFractionDigits = 3) =>
  new Intl.NumberFormat("en-IN", { maximumFractionDigits }).format(value);

export function SuperEnamelledWireProductPage() {
  const [material, setMaterial] = useState<Material>("copper");
  const [diameterMm, setDiameterMm] = useState("");
  const [insulationGrade, setInsulationGrade] = useState("");
  const [customGrade, setCustomGrade] = useState("");
  const [buildUpMm, setBuildUpMm] = useState("");
  const [quantity, setQuantity] = useState("");
  const [quantityUnit, setQuantityUnit] = useState<QuantityUnit>("m");

  const diameter = Number(diameterMm);
  const validDiameter = Number.isFinite(diameter) && diameter > 0;
  const buildUp = buildUpMm.trim() ? Number(buildUpMm) : null;
  const validBuildUp =
    buildUp !== null && Number.isFinite(buildUp) && buildUp > 0 ? buildUp : null;
  const gradeForCalculation =
    insulationGrade && insulationGrade !== "To be confirmed"
      ? insulationGrade === "Customer-specified grade"
        ? customGrade.trim() || null
        : insulationGrade
      : null;

  const result = useMemo(() => {
    const parsedQuantity = Number(quantity);
    if (!quantity.trim() || !Number.isFinite(parsedQuantity) || parsedQuantity <= 0) return null;
    return calculateSuperEnamelledRequirement({
      diameterMm: diameter,
      material,
      quantity: parsedQuantity,
      quantityUnit,
      insulationGrade: gradeForCalculation,
      enamelBuildUpMm: buildUpMm.trim() ? buildUp : null,
    });
  }, [buildUp, buildUpMm, diameter, gradeForCalculation, material, quantity, quantityUnit]);

  const requiredQuantity =
    quantity.trim() && Number.isFinite(Number(quantity)) && Number(quantity) > 0
      ? `${formatNumber(Number(quantity))} ${quantityUnit}`
      : "Not provided";
  const estimatedLength = result ? `${formatNumber(result.totalLengthM)} m` : "—";
  const estimatedBareWeight = result ? `${formatNumber(result.totalBareWeightKg)} kg bare conductor` : "—";
  const selectedGrade = insulationGrade === "Customer-specified grade"
    ? customGrade || insulationGrade
    : insulationGrade || "Not selected";
  const finishedDiameter = result?.finishedDiameterMm
    ? `${formatNumber(result.finishedDiameterMm)} mm${result.finishedDiameterSource === "customer-entered coating build-up" ? " (build-up estimate)" : ""}`
    : "Not estimated; coating build-up unavailable";
  const whatsappMessage = [
    "Hello Clamshell Infrastructure,",
    "",
    "I want to enquire about Super Enamelled Wire.",
    `Product: ${materials[material].label} Super Enamelled Wire`,
    `Bare conductor diameter: ${validDiameter ? `${formatNumber(diameter)} mm` : "Not provided (enter a positive value)"}`,
    `Insulation grade: ${selectedGrade}`,
    `Enamel coating build-up: ${validBuildUp ? `${formatNumber(validBuildUp)} mm per side` : "Not provided"}`,
    `Customer requested quantity: ${requiredQuantity}`,
    `Estimated required length: ${result ? estimatedLength : "Not calculated"}`,
    `Estimated bare ${materials[material].label} weight: ${estimatedBareWeight}`,
    `Estimated finished diameter: ${finishedDiameter}`,
    "",
    "Please share your quotation, availability and technical specifications.",
    "",
    "Thank you.",
  ].join("\n");
  const whatsappHref = buildWhatsAppHref(whatsappMessage);

  const inputClass =
    "h-12 w-full rounded-xl border border-[#E3D7C8] bg-white px-4 text-sm text-[#1A1614] outline-none transition focus:border-[#D96B4F] focus:ring-2 focus:ring-[#D96B4F]/15";

  return (
    <div className="w-full bg-white text-[#1A1614]">
      <section aria-labelledby="enamel-hero-heading" className="bg-white">
        <div className="relative isolate overflow-hidden bg-[#FBF7F2] lg:min-h-[29rem]">
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:min-h-[29rem] lg:px-8">
            <div className="relative z-20 flex min-h-0 flex-col justify-center py-7 sm:py-9 lg:min-h-[29rem] lg:w-[60%] lg:py-8">
              <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 hidden w-[110%] bg-[#FBF7F2] lg:block lg:[clip-path:polygon(0_0,100%_0,68%_100%,0_100%)]" />
              <nav aria-label="Breadcrumb" className="relative z-10 text-sm text-[#6E635D]">
                <ol className="flex flex-wrap items-center gap-2">
                  <li><Link href="/" className="transition-colors hover:text-[#D96B4F]">Home</Link></li>
                  <li aria-hidden="true">/</li>
                  <li><Link href="/product" className="transition-colors hover:text-[#D96B4F]">Products</Link></li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page" className="font-semibold text-[#4A2D1A]">Super Enamelled Wire</li>
                </ol>
              </nav>
              <div className="relative z-10 mt-8 sm:mt-10">
                <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#D96B4F]"><span aria-hidden="true" className="h-px w-6 bg-[#D96B4F]" />Electrical winding conductor</p>
                <h1 id="enamel-hero-heading" className="mt-4 text-4xl font-black leading-[1.05] tracking-tight text-[#4A2D1A] sm:text-5xl xl:text-6xl"><span className="mt-1 block text-[#D96B4F]">Super Enamelled Wire</span></h1>
                <p className="mt-5 max-w-xl text-base font-bold leading-7 text-[#4A2D1A] sm:text-lg">Insulated Round Conductor for Electrical Windings</p>
                <p className="mt-3 max-w-[34rem] text-sm leading-7 text-[#573A29] sm:text-base">Copper or aluminium conductor with a thin electrical-grade enamel coating. Available sizes, insulation grades and supply require technical confirmation.</p>
              </div>
              <div className="relative z-10 mt-7 flex flex-col gap-3 sm:flex-row">
                <Link href="#enamel-calculator" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#4A2D1A] px-6 text-sm font-bold text-white transition-colors hover:bg-[#654128] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B4F] sm:w-fit">Calculate Requirement <ArrowDown className="h-4 w-4" /></Link>
                <Link href="#enamel-whatsapp" className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-[#D96B4F] px-6 text-sm font-bold text-[#983B23] transition-colors hover:bg-[#FEF4F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B4F] sm:w-fit">WhatsApp Enquiry</Link>
              </div>
            </div>
          </div>
          <figure className="group relative aspect-[4/3] w-full overflow-hidden bg-[#F6F1EC] sm:aspect-[16/9] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:h-full lg:w-[48%] lg:[clip-path:polygon(25%_0,100%_0,100%_100%,0_100%)]">
            <Image src="/super-enamelled.jpg" alt="Enamel-coated winding wire wound on multiple spools" fill priority sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
          </figure>
        </div>
      </section>

      <section id="enamel-sizes" className="scroll-mt-24 border-y border-[#E3D7C8] bg-white px-4 py-12 sm:px-6 lg:px-8" aria-labelledby="enamel-sizes-heading">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D96B4F]">Size and dimensions</p>
            <h2 id="enamel-sizes-heading" className="mt-3 text-2xl font-black tracking-tight text-[#4A2D1A] sm:text-3xl">Available Wire Sizes</h2>
            <p className="mt-3 text-sm leading-6 text-[#6E635D]">{superEnamelledWireSpecifications.productStatus === "proposed" ? "No approved size list or insulation grade is available in the current project data. Share your required bare diameter and grade for a technical review." : "Published dimensions are listed from approved product specification data."}</p>
          </div>
          <div className="overflow-x-auto rounded-[14px] border border-[#E3D7C8] bg-[#FBF7F2]">
            <table className="w-full min-w-[690px] text-left text-xs">
              <thead className="bg-white text-[10px] font-bold uppercase tracking-wide text-[#6E635D]"><tr><th scope="col" className="px-3 py-3">Bare diameter (mm)</th><th scope="col" className="px-3 py-3">Material</th><th scope="col" className="px-3 py-3">Insulation grade</th><th scope="col" className="px-3 py-3">Build-up (mm)</th><th scope="col" className="px-3 py-3">Finished diameter (mm)</th></tr></thead>
              <tbody>
                {superEnamelledWireSpecifications.sizes.length ? superEnamelledWireSpecifications.sizes.map((size) => (
                  <tr key={`${size.material}-${size.bareDiameterMm}-${size.insulationGrade}`} className="border-t border-[#E3D7C8]"><td className="px-3 py-3">{size.bareDiameterMm}</td><td className="px-3 py-3 capitalize">{size.material}</td><td className="px-3 py-3">{size.insulationGrade}</td><td className="px-3 py-3">{size.enamelBuildUpMm}</td><td className="px-3 py-3">{size.finishedDiameterMm}</td></tr>
                )) : <tr><td colSpan={5} className="px-4 py-5 text-sm leading-6 text-[#6E635D]">No approved diameter or insulation-grade data is published. Send your custom wire requirement for confirmation.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="enamel-construction" className="scroll-mt-24 border-b border-[#E3D7C8] bg-[#F7F9FB] px-4 py-14 sm:px-6 lg:px-8" aria-labelledby="enamel-construction-heading">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-8 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D96B4F]">Product construction</p>
              <h2 id="enamel-construction-heading" className="mt-3 text-3xl font-black tracking-tight text-[#4A2D1A] sm:text-4xl">What is Super Enamelled Wire?</h2>
              <p className="mt-5 text-sm leading-7 text-[#6E635D]">Super Enamelled Wire is an electrical winding conductor made from copper or aluminium and coated with a thin layer of electrical-grade insulating enamel. It is used in electrical winding applications where electrical insulation, compact winding arrangements and reliable performance are required.</p>
              <div className="mt-5 flex flex-wrap gap-2 text-xs">
                {(["copper", "aluminium"] as const).map((item) => <button key={item} type="button" onClick={() => setMaterial(item)} aria-pressed={material === item} className={`rounded-full border px-3 py-1.5 font-bold capitalize transition ${material === item ? "border-[#4A2D1A] bg-[#4A2D1A] text-white" : "border-[#D8CDBC] bg-white text-[#4A2D1A] hover:border-[#D96B4F]"}`}>{item}</button>)}
              </div>
              <p className="mt-4 text-xs leading-5 text-[#6E635D]">Illustrations are schematic, not to scale. Coating thickness, grade and thermal class depend on an approved product specification.</p>
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
              <figure className="group overflow-hidden rounded-[16px] border border-[#E3D7C8] bg-white shadow-[0_12px_36px_rgba(16,42,67,.06)]"><div className="overflow-hidden p-2 transition-transform duration-300 group-hover:scale-[1.03]"><EnamelCrossSection material={material} diameterMm={validDiameter ? diameter : null} buildUpMm={validBuildUp} /></div><figcaption className="border-t border-[#E3D7C8] px-4 py-3 text-xs font-bold text-[#4A2D1A]">Conductor core and enamel coating</figcaption></figure>
              <figure className="group overflow-hidden rounded-[16px] border border-[#E3D7C8] bg-white shadow-[0_12px_36px_rgba(16,42,67,.06)]"><div className="overflow-hidden p-2 transition-transform duration-300 group-hover:scale-[1.03]"><EnamelCoatingDrawing /></div><figcaption className="border-t border-[#E3D7C8] px-4 py-3 text-xs font-bold text-[#4A2D1A]">Enlarged enamel coating view</figcaption></figure>
            </div>
          </div>
          <div className="mt-8">
            <h3 className="text-sm font-extrabold text-[#4A2D1A]">Bare and Insulated Wire Comparison</h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {([
                ["copper", false, "Bare copper wire"],
                ["aluminium", false, "Bare aluminium wire"],
                ["copper", true, "Super enamelled copper wire"],
                ["aluminium", true, "Super enamelled aluminium wire"],
              ] as const).map(([itemMaterial, enamelled, label]) => <figure key={`${itemMaterial}-${enamelled}`} className="overflow-hidden rounded-[12px] border border-[#E3D7C8] bg-white"><ProductComparison material={itemMaterial} enamelled={enamelled} /><figcaption className="border-t border-[#E3D7C8] px-3 py-2 text-[10px] font-bold text-[#6E635D]">{label} · schematic</figcaption></figure>)}
            </div>
          </div>
        </div>
      </section>

      <section id="enamel-applications" className="scroll-mt-24 px-4 py-14 sm:px-6 lg:px-8" aria-labelledby="enamel-applications-heading">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D96B4F]">Applications and gallery</p><h2 id="enamel-applications-heading" className="mt-3 text-3xl font-black tracking-tight text-[#4A2D1A] sm:text-4xl">Applications of Super Enamelled Wire</h2><p className="mt-3 text-sm leading-6 text-[#6E635D]">The available spool photograph is shown in the gallery. Application cards are technical illustrations because no relevant motor, generator or winding photographs are in the current site assets.</p></div>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {applications.map(({ title, description, icon: Icon }, index) => <article key={title} className="group overflow-hidden rounded-[14px] border border-[#E3D7C8] bg-white transition-shadow hover:shadow-[0_14px_32px_rgba(16,42,67,.10)]"><div className="relative grid aspect-[16/8] place-items-center overflow-hidden bg-[#F6F1EC]"><div className="absolute inset-0 bg-[linear-gradient(135deg,#F6F1EC_0%,#EDE3D7_100%)]" /><div className="relative grid h-20 w-20 place-items-center rounded-full border border-[#D8CDBC] bg-white shadow-sm transition-transform duration-300 group-hover:scale-110"><Icon className="h-9 w-9 text-[#B85C38]" strokeWidth={1.35} aria-hidden="true" /><span className="absolute -bottom-2 rounded-full bg-[#4A2D1A] px-2 py-1 text-[9px] font-bold text-white">0{index + 1}</span></div><span className="absolute bottom-3 right-3 text-[9px] font-bold uppercase tracking-[0.12em] text-[#785135]">Illustration</span></div><div className="p-4"><h3 className="text-sm font-extrabold text-[#4A2D1A]">{title}</h3><p className="mt-2 text-xs leading-5 text-[#6E635D]">{description}</p></div></article>)}
          </div>
          <div className="mt-8 grid gap-4 lg:grid-cols-[1.15fr_.85fr]">
            <figure className="group overflow-hidden rounded-[16px] border border-[#E3D7C8] bg-[#F6F1EC]">
              <div className="relative aspect-[16/8] overflow-hidden"><Image src="/super-enamelled.jpg" alt="Actual enamelled winding wire coils on spools" fill sizes="(max-width: 1024px) 100vw, 60vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" /></div>
              <figcaption className="border-t border-[#E3D7C8] bg-white px-4 py-3 text-xs font-bold text-[#4A2D1A]">Enamelled winding wire on spools · product reference photograph</figcaption>
            </figure>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <figure className="overflow-hidden rounded-[12px] border border-[#E3D7C8] bg-white"><ProductComparison material="copper" enamelled={false} /><figcaption className="border-t border-[#E3D7C8] px-3 py-2 text-xs font-bold text-[#4A2D1A]">Bare copper conductor · schematic</figcaption></figure>
              <figure className="overflow-hidden rounded-[12px] border border-[#E3D7C8] bg-white"><ProductComparison material="aluminium" enamelled={true} /><figcaption className="border-t border-[#E3D7C8] px-3 py-2 text-xs font-bold text-[#4A2D1A]">Enamel-coated wire detail · schematic</figcaption></figure>
            </div>
          </div>
        </div>
      </section>

      <section id="enamel-calculator" className="scroll-mt-20 bg-[#F7F9FB] px-4 py-14 sm:px-6 lg:px-8" aria-labelledby="enamel-calculator-heading">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D96B4F]">Requirement calculator</p><h2 id="enamel-calculator-heading" className="mt-3 text-3xl font-black tracking-tight text-[#4A2D1A] sm:text-4xl">Calculate Your Super Enamelled Wire Requirements</h2><p className="mt-3 text-sm leading-6 text-[#6E635D]">Select conductor material, bare diameter and quantity. Calculate an estimated bare-metal requirement and share your enquiry by WhatsApp.</p></div>
          <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1.1fr_.9fr]">
            <div className="rounded-[18px] border border-[#E3D7C8] bg-white p-5 shadow-[0_12px_36px_rgba(16,42,67,.05)] sm:p-7">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-bold text-[#4A2D1A]">Conductor material<select value={material} onChange={(event) => setMaterial(event.target.value as Material)} className={inputClass}><option value="copper">Copper Super Enamelled Wire</option><option value="aluminium">Aluminium Super Enamelled Wire</option></select></label>
                <label className="grid gap-2 text-sm font-bold text-[#4A2D1A]">Bare conductor diameter<span className="flex items-center rounded-xl border border-[#E3D7C8] bg-white focus-within:border-[#D96B4F] focus-within:ring-2 focus-within:ring-[#D96B4F]/15"><input type="number" min="0.000001" step="any" inputMode="decimal" value={diameterMm} onChange={(event) => setDiameterMm(event.target.value)} className="h-12 min-w-0 flex-1 rounded-xl bg-transparent px-4 text-sm font-medium text-[#1A1614] outline-none" /><span className="px-4 text-xs font-semibold text-[#6E635D]">mm</span></span></label>
                <label className="grid gap-2 text-sm font-bold text-[#4A2D1A]">Enamel insulation grade<select value={insulationGrade} onChange={(event) => setInsulationGrade(event.target.value)} className={inputClass}><option value="">Select or confirm grade</option><option value="To be confirmed">To be confirmed</option><option value="Customer-specified grade">Customer-specified grade</option></select></label>
                {insulationGrade === "Customer-specified grade" && <label className="grid gap-2 text-sm font-bold text-[#4A2D1A]">Customer grade specification<input value={customGrade} onChange={(event) => setCustomGrade(event.target.value)} placeholder="Enter requested grade or standard" className={inputClass} /></label>}
                <label className="grid gap-2 text-sm font-bold text-[#4A2D1A] sm:col-span-2">Enamel insulation build-up, if known<span className="flex items-center rounded-xl border border-[#E3D7C8] bg-white focus-within:border-[#D96B4F] focus-within:ring-2 focus-within:ring-[#D96B4F]/15"><input type="number" min="0.000001" step="any" inputMode="decimal" value={buildUpMm} onChange={(event) => setBuildUpMm(event.target.value)} className="h-12 min-w-0 flex-1 rounded-xl bg-transparent px-4 text-sm font-medium text-[#1A1614] outline-none" /><span className="px-4 text-xs font-semibold text-[#6E635D]">mm per side</span></span></label>
                <div className="grid gap-2 text-sm font-bold text-[#4A2D1A] sm:col-span-2">Required quantity<div className="grid gap-3 sm:grid-cols-[1fr_auto]"><span className="flex items-center rounded-xl border border-[#E3D7C8] bg-white focus-within:border-[#D96B4F] focus-within:ring-2 focus-within:ring-[#D96B4F]/15"><input type="number" min="0.000001" step="any" inputMode="decimal" value={quantity} onChange={(event) => setQuantity(event.target.value)} className="h-12 min-w-0 flex-1 rounded-xl bg-transparent px-4 text-sm font-medium text-[#1A1614] outline-none" /><span className="px-4 text-xs font-semibold text-[#6E635D]">{quantityUnit}</span></span><div className="flex rounded-xl border border-[#E3D7C8] bg-[#FBF7F2] p-1" aria-label="Quantity unit">{([["m", "Metres"], ["km", "Kilometres"], ["kg", "Weight"]] as const).map(([unit, label]) => <button key={unit} type="button" onClick={() => setQuantityUnit(unit)} aria-pressed={quantityUnit === unit} className={`rounded-lg px-3 text-xs font-bold transition ${quantityUnit === unit ? "bg-[#4A2D1A] text-white" : "text-[#6E635D] hover:text-[#4A2D1A]"}`}>{label}</button>)}</div></div></div>
              </div>
              {(diameterMm || quantity || buildUpMm) && !result && <p className="mt-4 text-xs font-semibold text-[#983B23]" role="status">Enter valid positive diameter, coating build-up when supplied, and quantity.</p>}
              <p className="mt-5 border-t border-[#EDE3D7] pt-4 text-[11px] leading-5 text-[#6E635D]">Estimate includes bare conductor mass only. Enamel mass and thermal class are not estimated; confirm grade and finished dimensions against an approved specification.</p>
            </div>
            <aside className="rounded-[18px] border border-[#D8CDBC] bg-white p-5 shadow-[0_12px_36px_rgba(16,42,67,.05)] sm:p-6" aria-labelledby="enamel-summary-heading">
              <h3 id="enamel-summary-heading" className="text-lg font-black text-[#4A2D1A]">Live Requirement Summary</h3>
              <div className="mt-4 overflow-hidden rounded-[12px] border border-[#E3D7C8] bg-[#FBF7F2]"><EnamelCrossSection material={material} diameterMm={validDiameter ? diameter : null} buildUpMm={validBuildUp} /></div>
              <dl className="mt-4 divide-y divide-[#EDE3D7]">
                {[
                  ["Product", `${materials[material].label} Super Enamelled Wire`],
                  ["Material", materials[material].label],
                  ["Bare conductor diameter", validDiameter ? `${formatNumber(diameter)} mm` : diameterMm ? "Invalid; enter a positive value" : "—"],
                  ["Bare conductor cross-sectional area", result ? `${formatNumber(result.areaMm2)} mm²` : "—"],
                  ["Insulation grade", selectedGrade],
                  ["Customer quantity", requiredQuantity],
                  ["Estimated length", estimatedLength],
                  ["Estimated bare conductor weight", estimatedBareWeight],
                  ["Finished diameter", finishedDiameter],
                ].map(([label, value]) => <div key={label} className="flex justify-between gap-4 py-2.5 text-xs"><dt className="text-[#6E635D]">{label}</dt><dd className="max-w-[62%] text-right font-bold text-[#1A1614]">{value}</dd></div>)}
              </dl>
              {result && <p className="mt-3 text-xs text-[#6E635D]">Bare conductor rate: {formatNumber(result.bareWeightPerMetreKg * 1000)} g/m. Enamel mass is excluded.</p>}
              <p className="mt-3 text-[10px] leading-4 text-[#6E635D]">Estimates are for preliminary planning and are not guaranteed product weights.</p>
            </aside>
          </div>
        </div>
      </section>

      <section id="enamel-whatsapp" className="scroll-mt-20 bg-[#331E11] px-4 py-12 text-white sm:px-6 lg:px-8" aria-labelledby="enamel-whatsapp-heading">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#F5D7CD]">WhatsApp enquiry</p><h2 id="enamel-whatsapp-heading" className="mt-2 text-2xl font-black leading-tight sm:text-3xl">Ready to discuss your winding wire requirement?</h2><p className="mt-3 text-sm leading-6 text-white/75">Your selected material, dimensions, grade request and estimate will be included in the message.</p></div>
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 text-sm font-extrabold text-white transition-colors hover:bg-[#1DA851] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#128C4A] sm:w-fit">Send Requirement on WhatsApp <ArrowRight className="h-4 w-4" /></a>
        </div>
      </section>
    </div>
  );
}

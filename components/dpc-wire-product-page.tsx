"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Check,
  CircleHelp,
  Factory,
  Gauge,
  Layers3,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { useMemo, useState } from "react";
import { buildWhatsAppHref } from "@/components/whatsapp-share-button";
import {
  calculateDpcRequirement,
  dpcWireSpecifications,
} from "@/data/dpc-wire-specifications";
import type { ProductEntry } from "@/data/products";

type Material = "copper" | "aluminium";
type Shape = "round" | "rectangular";
type QuantityUnit = "m" | "km" | "kg";

const materialDetails: Record<Material, { label: string; color: string }> = {
  copper: { label: "Copper", color: "#B85C38" },
  aluminium: { label: "Aluminium", color: "#A7ADB3" },
};

const applications = [
  {
    title: "Distribution Transformers",
    description: "Used in suitable paper-insulated transformer winding designs.",
    icon: Factory,
  },
  {
    title: "Power Transformers",
    description: "Selected for winding layouts that specify paper-covered conductors.",
    icon: Zap,
  },
  {
    title: "Transformer Winding Coils",
    description: "Insulation layers separate turns in transformer winding assemblies.",
    icon: Layers3,
  },
  {
    title: "Electrical Reactors",
    description: "Can be specified for electromagnetic reactor winding applications.",
    icon: Gauge,
  },
  {
    title: "Specialised Inductors",
    description: "Used where a paper-insulated conductor suits the coil design.",
    icon: CircleHelp,
  },
];

function DpcCrossSection({ material }: { material: Material }) {
  const conductorColor = materialDetails[material].color;
  return (
    <svg
      viewBox="0 0 640 460"
      role="img"
      aria-label={`Schematic ${materialDetails[material].label.toLowerCase()} DPC wire cross-section with conductor, two paper layers, and diameter dimensions`}
      className="h-auto w-full"
    >
      <defs>
        <marker id="dpc-dimension-arrow" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto-start-reverse">
          <path d="M0 0 8 4 0 8Z" fill="#D96B4F" />
        </marker>
      </defs>
      <rect width="640" height="460" rx="18" fill="#FBF7F2" />
      <circle cx="268" cy="228" r="152" fill="#F2D99D" stroke="#785135" strokeWidth="3" />
      <circle cx="268" cy="228" r="123" fill="#D6B77D" stroke="#785135" strokeWidth="3" />
      <circle cx="268" cy="228" r="91" fill={conductorColor} stroke="#4A2D1A" strokeWidth="4" />
      <text x="231" y="234" fill="#fff" fontSize="18" fontWeight="700">{materialDetails[material].label}</text>
      <line x1="268" y1="228" x2="268" y2="137" stroke="#D96B4F" strokeWidth="2" markerEnd="url(#dpc-dimension-arrow)" />
      <line x1="268" y1="228" x2="420" y2="228" stroke="#D96B4F" strokeWidth="2" markerEnd="url(#dpc-dimension-arrow)" />
      <text x="82" y="47" fill="#4A2D1A" fontSize="16" fontWeight="700">Round DPC wire cross-section</text>
      <path d="M208 161 115 106H26" fill="none" stroke="#785135" strokeWidth="2" />
      <circle cx="208" cy="161" r="4" fill="#D96B4F" />
      <text x="24" y="91" fill="#4A2D1A" fontSize="13" fontWeight="700">Bare conductor</text>
      <path d="m370 157 73-64h146" fill="none" stroke="#785135" strokeWidth="2" />
      <circle cx="370" cy="157" r="4" fill="#D96B4F" />
      <text x="455" y="79" fill="#4A2D1A" fontSize="13" fontWeight="700">First paper layer</text>
      <path d="m383 126 80-78h143" fill="none" stroke="#785135" strokeWidth="2" />
      <circle cx="383" cy="126" r="4" fill="#D96B4F" />
      <text x="455" y="35" fill="#4A2D1A" fontSize="13" fontWeight="700">Second paper layer</text>
      <line x1="177" y1="228" x2="359" y2="228" stroke="#D96B4F" strokeWidth="2" markerStart="url(#dpc-dimension-arrow)" markerEnd="url(#dpc-dimension-arrow)" />
      <text x="210" y="257" fill="#983B23" fontSize="12" fontWeight="700">Bare diameter (d)</text>
      <line x1="116" y1="410" x2="420" y2="410" stroke="#D96B4F" strokeWidth="2" markerStart="url(#dpc-dimension-arrow)" markerEnd="url(#dpc-dimension-arrow)" />
      <line x1="116" y1="387" x2="116" y2="421" stroke="#D96B4F" strokeWidth="2" />
      <line x1="420" y1="387" x2="420" y2="421" stroke="#D96B4F" strokeWidth="2" />
      <text x="185" y="440" fill="#983B23" fontSize="13" fontWeight="700">Finished overall diameter (D)</text>
      <rect x="463" y="300" width="146" height="70" rx="10" fill="#fff" stroke="#E3D7C8" />
      <circle cx="481" cy="321" r="7" fill={conductorColor} />
      <text x="495" y="325" fill="#4A2D1A" fontSize="11">Conductor</text>
      <circle cx="481" cy="346" r="7" fill="#D6B77D" />
      <text x="495" y="350" fill="#4A2D1A" fontSize="11">Paper insulation</text>
    </svg>
  );
}

function PaperWrapDiagram() {
  return (
    <svg
      viewBox="0 0 640 460"
      role="img"
      aria-label="Schematic DPC paper tape wrapping illustration showing overlap of two beige insulation layers around a copper conductor"
      className="h-auto w-full"
    >
      <defs>
        <marker id="dpc-wrap-arrow" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
          <path d="M0 0 8 4 0 8Z" fill="#D96B4F" />
        </marker>
      </defs>
      <rect width="640" height="460" rx="18" fill="#FBF7F2" />
      <path d="M76 258c0-112 488-112 488 0s-488 112-488 0Z" fill="#B85C38" stroke="#4A2D1A" strokeWidth="4" />
      <path d="M76 258c0-112 488-112 488 0" fill="none" stroke="#F2D99D" strokeWidth="46" strokeDasharray="66 15" />
      <path d="M76 258c0 112 488 112 488 0" fill="none" stroke="#D6B77D" strokeWidth="46" strokeDasharray="66 15" />
      <path d="M76 258c0-112 488-112 488 0" fill="none" stroke="#785135" strokeWidth="2" strokeDasharray="7 7" />
      <line x1="320" y1="83" x2="320" y2="156" stroke="#D96B4F" strokeWidth="2" markerEnd="url(#dpc-wrap-arrow)" />
      <text x="233" y="62" fill="#4A2D1A" fontSize="15" fontWeight="700">Paper tape wraps around conductor</text>
      <path d="m349 176 98-78h103" fill="none" stroke="#785135" strokeWidth="2" />
      <circle cx="349" cy="176" r="4" fill="#D96B4F" />
      <text x="456" y="90" fill="#4A2D1A" fontSize="13" fontWeight="700">Tape overlap</text>
      <path d="m307 353-99 54H90" fill="none" stroke="#785135" strokeWidth="2" />
      <circle cx="307" cy="353" r="4" fill="#D96B4F" />
      <text x="84" y="431" fill="#4A2D1A" fontSize="13" fontWeight="700">Copper / aluminium core</text>
      <rect x="468" y="340" width="138" height="64" rx="10" fill="#fff" stroke="#E3D7C8" />
      <rect x="483" y="354" width="17" height="11" rx="2" fill="#F2D99D" />
      <text x="507" y="364" fill="#4A2D1A" fontSize="11">Paper layer 1</text>
      <rect x="483" y="379" width="17" height="11" rx="2" fill="#D6B77D" />
      <text x="507" y="389" fill="#4A2D1A" fontSize="11">Paper layer 2</text>
    </svg>
  );
}

function NumberField({
  label,
  value,
  onChange,
  unit,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  unit: string;
}) {
  return (
    <label className="grid gap-2 text-sm font-bold text-[#4A2D1A]">
      {label}
      <span className="flex items-center rounded-xl border border-[#E3D7C8] bg-white focus-within:border-[#D96B4F] focus-within:ring-2 focus-within:ring-[#D96B4F]/15">
        <input
          type="number"
          min="0"
          step="any"
          inputMode="decimal"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="h-12 min-w-0 flex-1 rounded-xl bg-transparent px-4 text-sm font-medium text-[#1A1614] outline-none"
        />
        <span className="px-4 text-xs font-semibold text-[#6E635D]">{unit}</span>
      </span>
    </label>
  );
}

const formatNumber = (value: number, maximumFractionDigits = 3) =>
  new Intl.NumberFormat("en-IN", { maximumFractionDigits }).format(value);

export function DpcWireProductPage({ product }: { product: ProductEntry }) {
  const [material, setMaterial] = useState<Material>("copper");
  const [shape, setShape] = useState<Shape>("round");
  const [diameterMm, setDiameterMm] = useState("");
  const [widthMm, setWidthMm] = useState("");
  const [thicknessMm, setThicknessMm] = useState("");
  const [paper, setPaper] = useState("");
  const [quantity, setQuantity] = useState("");
  const [quantityUnit, setQuantityUnit] = useState<QuantityUnit>("m");

  const result = useMemo(() => {
    const parsedQuantity = Number(quantity);
    if (!quantity.trim() || !Number.isFinite(parsedQuantity) || parsedQuantity <= 0) {
      return null;
    }

    return calculateDpcRequirement({
      shape,
      diameterMm: Number(diameterMm),
      widthMm: Number(widthMm),
      thicknessMm: Number(thicknessMm),
      material,
      quantity: parsedQuantity,
      quantityUnit,
    });
  }, [diameterMm, material, quantity, quantityUnit, shape, thicknessMm, widthMm]);

  const requestedLength = result
    ? `${formatNumber(result.totalLengthM)} m`
    : "Enter valid positive dimensions and quantity";
  const requestedWeight = result
    ? `${formatNumber(result.totalBareWeightKg)} kg bare conductor`
    : "—";
  const dimensionSummary =
    shape === "round"
      ? `Bare diameter: ${diameterMm || "—"} mm`
      : `Bare width: ${widthMm || "—"} mm; thickness: ${thicknessMm || "—"} mm`;
  const requiredQuantity =
    quantity.trim() && Number.isFinite(Number(quantity)) && Number(quantity) > 0
      ? `${formatNumber(Number(quantity))} ${quantityUnit}`
      : "Not provided";
  const whatsappMessage = [
    "Hello Clamshell Infrastructure,",
    "",
    "I want to enquire about DPC Wire.",
    `Product: ${materialDetails[material].label} DPC ${shape === "round" ? "Wire" : "Strip"}`,
    `Shape: ${shape === "round" ? "Round" : "Rectangular"}`,
    dimensionSummary,
    `Paper covering: ${paper || "Not selected"}`,
    `Customer requested quantity: ${requiredQuantity}`,
    `Estimated required length: ${result ? requestedLength : "Not calculated"}`,
    `Estimated bare conductor area: ${result ? `${formatNumber(result.areaMm2)} mm²` : "Not calculated"}`,
    `Estimated bare ${materialDetails[material].label} weight: ${requestedWeight}`,
    "Finished paper-covered dimensions / weight: To be confirmed against approved product specifications.",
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
      <section aria-labelledby="dpc-hero-heading" className="bg-white">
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
                  <li aria-current="page" className="font-semibold text-[#4A2D1A]">DPC Wire</li>
                </ol>
              </nav>
              <div className="relative z-10 mt-8 sm:mt-10">
                <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#D96B4F]">
                  <span aria-hidden="true" className="h-px w-6 bg-[#D96B4F]" />
                  Electrical winding conductor
                </p>
                <h1 id="dpc-hero-heading" className="mt-4 text-4xl font-black leading-[1.05] tracking-tight text-[#4A2D1A] sm:text-5xl xl:text-6xl">
                  <span className="mt-1 block text-[#D96B4F]">{product.name}</span>
                </h1>
                <p className="mt-5 max-w-xl text-base font-bold leading-7 text-[#4A2D1A] sm:text-lg">
                  Double Paper Covered Wire for Transformer Winding Applications
                </p>
                <p className="mt-3 max-w-[34rem] text-sm leading-7 text-[#573A29] sm:text-base">
                  Copper or aluminium winding conductor with electrical-grade paper covering. Product range and availability remain subject to technical confirmation.
                </p>
              </div>
              <div className="relative z-10 mt-7 flex flex-col gap-3 sm:flex-row">
                <Link href="#dpc-calculator" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#4A2D1A] px-6 text-sm font-bold text-white transition-colors hover:bg-[#654128] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B4F] sm:w-fit">
                  Calculate Requirement <ArrowDown className="h-4 w-4" />
                </Link>
                <Link href="/contact?product=DPC%20Wire" className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-[#D96B4F] px-6 text-sm font-bold text-[#983B23] transition-colors hover:bg-[#FEF4F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B4F] sm:w-fit">
                  Technical Enquiry
                </Link>
              </div>
            </div>
          </div>
          <figure className="group relative aspect-[4/3] w-full overflow-hidden bg-[#F6F1EC] sm:aspect-[16/9] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:h-full lg:w-[48%] lg:[clip-path:polygon(25%_0,100%_0,100%_100%,0_100%)]">
            <Image src="/images/dpc-wire-hero.svg" alt={`Illustration of round copper ${product.name} with two overlapping paper layers and a cross-section`} fill priority sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
          </figure>
        </div>
      </section>

      <section id="dpc-construction" className="scroll-mt-24 border-b border-[#E3D7C8] bg-[#F7F9FB] px-4 py-14 sm:px-6 sm:py-18 lg:px-8" aria-labelledby="dpc-construction-heading">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-8 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D96B4F]">Product construction</p>
              <h2 id="dpc-construction-heading" className="mt-3 text-3xl font-black tracking-tight text-[#4A2D1A] sm:text-4xl">What is Double Paper Covered (DPC) Wire?</h2>
              <p className="mt-5 text-sm leading-7 text-[#6E635D]">
                DPC Wire, also known as Double Paper Covered Wire, is an electrical winding conductor made from high-conductivity copper or aluminium and covered with electrical-grade insulating paper. It is primarily used in transformer windings and other electrical equipment where reliable insulation, thermal performance and mechanical strength are essential.
              </p>
              <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#E3D7C8] bg-white p-4">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#D96B4F]" />
                <p className="text-xs leading-5 text-[#6E635D]">Engineering illustrations are schematic, not to scale. Actual sizes and finished dimensions must come from an approved product specification.</p>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <figure className="group overflow-hidden rounded-[16px] border border-[#E3D7C8] bg-white shadow-[0_12px_36px_rgba(16,42,67,.06)]">
                <div className="overflow-hidden p-2 transition-transform duration-300 group-hover:scale-[1.04]"><DpcCrossSection material={material} /></div>
                <figcaption className="border-t border-[#E3D7C8] px-4 py-3 text-xs font-bold text-[#4A2D1A]">Round DPC cross-section · {materialDetails[material].label} conductor</figcaption>
              </figure>
              <figure className="group overflow-hidden rounded-[16px] border border-[#E3D7C8] bg-white shadow-[0_12px_36px_rgba(16,42,67,.06)]">
                <div className="overflow-hidden p-2 transition-transform duration-300 group-hover:scale-[1.04]"><PaperWrapDiagram /></div>
                <figcaption className="border-t border-[#E3D7C8] px-4 py-3 text-xs font-bold text-[#4A2D1A]">Paper wrapping with overlap</figcaption>
              </figure>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-2 text-xs">
            <span className="font-bold text-[#4A2D1A]">View conductor colour:</span>
            {(["copper", "aluminium"] as const).map((item) => (
              <button key={item} type="button" onClick={() => setMaterial(item)} aria-pressed={material === item} className={`rounded-full border px-3 py-1.5 font-bold capitalize transition ${material === item ? "border-[#4A2D1A] bg-[#4A2D1A] text-white" : "border-[#D8CDBC] bg-white text-[#4A2D1A] hover:border-[#D96B4F]"}`}>{item}</button>
            ))}
            <span className="ml-auto text-[#6E635D]">Hover section images to zoom.</span>
          </div>
        </div>
      </section>

      <section id="dpc-applications" className="scroll-mt-24 px-4 py-14 sm:px-6 sm:py-18 lg:px-8" aria-labelledby="dpc-applications-heading">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D96B4F]">Applications and visuals</p>
            <h2 id="dpc-applications-heading" className="mt-3 text-3xl font-black tracking-tight text-[#4A2D1A] sm:text-4xl">Where is DPC Wire Used?</h2>
            <p className="mt-3 text-sm leading-6 text-[#6E635D]">Application illustrations below are schematic. No product-specific DPC Wire or transformer winding photographs are available in the current website assets.</p>
          </div>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {applications.map(({ title, description, icon: Icon }, index) => (
              <article key={title} className="group overflow-hidden rounded-[14px] border border-[#E3D7C8] bg-white transition-shadow hover:shadow-[0_14px_32px_rgba(16,42,67,.10)]">
                <div className="relative grid aspect-[16/9] place-items-center overflow-hidden bg-[#F6F1EC]">
                  <div className="absolute inset-0 bg-[linear-gradient(135deg,#F6F1EC_0%,#EDE3D7_100%)]" />
                  <div className="relative grid h-24 w-24 place-items-center rounded-full border border-[#D8CDBC] bg-white shadow-sm transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-10 w-10 text-[#B85C38]" strokeWidth={1.35} aria-hidden="true" />
                    <span className="absolute -bottom-2 rounded-full bg-[#4A2D1A] px-2 py-1 text-[9px] font-bold uppercase tracking-wide text-white">0{index + 1}</span>
                  </div>
                  <span className="absolute bottom-3 right-3 text-[9px] font-bold uppercase tracking-[0.12em] text-[#785135]">Illustration</span>
                </div>
                <div className="p-4"><h3 className="text-sm font-extrabold text-[#4A2D1A]">{title}</h3><p className="mt-2 text-xs leading-5 text-[#6E635D]">{description}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="dpc-calculator" className="scroll-mt-20 bg-[#F7F9FB] px-4 py-14 sm:px-6 sm:py-18 lg:px-8" aria-labelledby="dpc-calculator-heading">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D96B4F]">Requirement calculator</p>
            <h2 id="dpc-calculator-heading" className="mt-3 text-3xl font-black tracking-tight text-[#4A2D1A] sm:text-4xl">Calculate Your DPC Wire Requirements</h2>
            <p className="mt-3 text-sm leading-6 text-[#6E635D]">Select conductor specifications, estimate bare-metal requirements and send your enquiry directly to our WhatsApp.</p>
          </div>

          <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1.1fr_.9fr]">
            <div className="rounded-[18px] border border-[#E3D7C8] bg-white p-5 shadow-[0_12px_36px_rgba(16,42,67,.05)] sm:p-7">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-bold text-[#4A2D1A]">Conductor material
                  <select value={material} onChange={(event) => setMaterial(event.target.value as Material)} className={inputClass}>
                    <option value="copper">Copper DPC Wire</option>
                    <option value="aluminium">Aluminium DPC Wire</option>
                  </select>
                </label>
                <label className="grid gap-2 text-sm font-bold text-[#4A2D1A]">Product shape
                  <select value={shape} onChange={(event) => setShape(event.target.value as Shape)} className={inputClass}>
                    <option value="round">Round DPC Wire</option>
                    <option value="rectangular" disabled={!dpcWireSpecifications.dpcStripManufactured}>Rectangular DPC Strip{dpcWireSpecifications.dpcStripManufactured ? "" : " (not confirmed)"}</option>
                  </select>
                </label>
                {shape === "round" ? (
                  <NumberField label="Bare conductor diameter" unit="mm" value={diameterMm} onChange={setDiameterMm} />
                ) : (
                  <>
                    <NumberField label="Bare conductor width" unit="mm" value={widthMm} onChange={setWidthMm} />
                    <NumberField label="Bare conductor thickness" unit="mm" value={thicknessMm} onChange={setThicknessMm} />
                  </>
                )}
                <label className="grid gap-2 text-sm font-bold text-[#4A2D1A]">Paper insulation specification
                  <select value={paper} onChange={(event) => setPaper(event.target.value)} className={inputClass}>
                    <option value="">Select requirement</option>
                    <option value="Double paper - confirm specification">Double paper - confirm specification</option>
                    <option value="Fine double paper - confirm specification">Fine double paper - confirm specification</option>
                    <option value="Multiple paper - confirm specification">Multiple paper - confirm specification</option>
                    <option value="Customer specification">Customer specification</option>
                  </select>
                </label>
                <div className="grid gap-2 text-sm font-bold text-[#4A2D1A] sm:col-span-2">
                  Required quantity
                  <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
                    <span className="flex items-center rounded-xl border border-[#E3D7C8] bg-white focus-within:border-[#D96B4F] focus-within:ring-2 focus-within:ring-[#D96B4F]/15">
                      <input type="number" min="0" step="any" inputMode="decimal" value={quantity} onChange={(event) => setQuantity(event.target.value)} className="h-12 min-w-0 flex-1 rounded-xl bg-transparent px-4 text-sm font-medium text-[#1A1614] outline-none" />
                      <span className="px-4 text-xs font-semibold text-[#6E635D]">{quantityUnit}</span>
                    </span>
                    <div className="flex rounded-xl border border-[#E3D7C8] bg-[#FBF7F2] p-1" aria-label="Quantity unit">
                      {([
                        ["m", "Metres"],
                        ["km", "Kilometres"],
                        ["kg", "Weight"],
                      ] as const).map(([unit, label]) => (
                        <button key={unit} type="button" onClick={() => setQuantityUnit(unit)} aria-pressed={quantityUnit === unit} className={`rounded-lg px-3 text-xs font-bold transition ${quantityUnit === unit ? "bg-[#4A2D1A] text-white" : "text-[#6E635D] hover:text-[#4A2D1A]"}`}>{label}</button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              {!result && (quantity || diameterMm || widthMm || thicknessMm) && (
                <p className="mt-4 text-xs font-semibold text-[#983B23]" role="status">Enter positive dimensions and quantity to calculate an estimate.</p>
              )}
              <p className="mt-5 border-t border-[#EDE3D7] pt-4 text-[11px] leading-5 text-[#6E635D]">Estimate covers bare conductor only; paper mass is excluded. Finished dimensions require confirmed paper build-up. Estimates are not guaranteed manufacturing weights.</p>
            </div>

            <aside className="rounded-[18px] border border-[#D8CDBC] bg-white p-5 shadow-[0_12px_36px_rgba(16,42,67,.05)] sm:p-7" aria-labelledby="dpc-summary-heading">
              <div className="flex items-center justify-between gap-4">
                <h3 id="dpc-summary-heading" className="text-lg font-black text-[#4A2D1A]">Requirement Summary</h3>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF4F0] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[#983B23]"><Check className="h-3 w-3" /> Estimate</span>
              </div>
              <dl className="mt-5 divide-y divide-[#EDE3D7]">
                <div className="flex justify-between gap-4 py-3 text-sm"><dt className="text-[#6E635D]">Material</dt><dd className="text-right font-bold text-[#1A1614]">{materialDetails[material].label}</dd></div>
                <div className="flex justify-between gap-4 py-3 text-sm"><dt className="text-[#6E635D]">Product type</dt><dd className="text-right font-bold text-[#1A1614]">{shape === "round" ? "Round DPC Wire" : "Rectangular DPC Strip"}</dd></div>
                <div className="flex justify-between gap-4 py-3 text-sm"><dt className="text-[#6E635D]">Conductor dimensions</dt><dd className="max-w-[60%] text-right font-bold text-[#1A1614]">{dimensionSummary}</dd></div>
                <div className="flex justify-between gap-4 py-3 text-sm"><dt className="text-[#6E635D]">Paper covering</dt><dd className="text-right font-bold text-[#1A1614]">{paper || "Not selected"}</dd></div>
                <div className="flex justify-between gap-4 py-3 text-sm"><dt className="text-[#6E635D]">Finished dimensions</dt><dd className="max-w-[60%] text-right font-bold text-[#1A1614]">Not estimated without approved paper build-up</dd></div>
                <div className="flex justify-between gap-4 py-3 text-sm"><dt className="text-[#6E635D]">Required quantity</dt><dd className="text-right font-bold text-[#1A1614]">{requiredQuantity}</dd></div>
                <div className="flex justify-between gap-4 py-3 text-sm"><dt className="text-[#6E635D]">Estimated length</dt><dd className="text-right font-bold text-[#1A1614]">{result ? requestedLength : "—"}</dd></div>
              </dl>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-[#FBF7F2] p-4"><p className="text-[10px] font-bold uppercase tracking-wide text-[#6E635D]">Conductor area</p><p className="mt-2 text-lg font-black text-[#4A2D1A]">{result ? `${formatNumber(result.areaMm2)} mm²` : "—"}</p></div>
                <div className="rounded-xl bg-[#FBF7F2] p-4"><p className="text-[10px] font-bold uppercase tracking-wide text-[#6E635D]">Est. bare weight</p><p className="mt-2 text-lg font-black text-[#4A2D1A]">{requestedWeight}</p></div>
              </div>
              <p className="mt-3 text-xs text-[#6E635D]">{result ? `Bare metal rate: ${formatNumber(result.bareWeightPerMetreKg * 1000)} g/m. Paper mass not included.` : "Estimated finished dimensions are unavailable without an approved paper build-up."}</p>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 text-sm font-extrabold text-white transition-colors hover:bg-[#1DA851] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#128C4A]">
                Send Requirement on WhatsApp <ArrowRight className="h-4 w-4" />
              </a>
              <p className="mt-3 text-center text-[10px] leading-4 text-[#6E635D]">WhatsApp message opens with your entered specifications and current estimate.</p>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}

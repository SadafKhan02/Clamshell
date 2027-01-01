"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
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
  calculateDpcStripRequirement,
  dpcStripSpecifications,
} from "@/data/dpc-strip-specifications";

type Material = "copper" | "aluminium";
type QuantityUnit = "m" | "km" | "kg";

const materialDetails: Record<Material, { label: string; color: string }> = {
  copper: { label: "Copper", color: "#B85C38" },
  aluminium: { label: "Aluminium", color: "#A7ADB3" },
};

const applications = [
  {
    title: "Distribution Transformer Windings",
    description: "Rectangular conductor geometry can be selected for transformer winding designs.",
    icon: Factory,
  },
  {
    title: "Power Transformer Windings",
    description: "Paper-covered strip is specified to suit the winding and insulation design.",
    icon: Zap,
  },
  {
    title: "Low-Voltage Transformer Coils",
    description: "Flat conductors can support compact winding layouts when specified by design.",
    icon: Layers3,
  },
  {
    title: "High-Voltage Transformer Applications",
    description: "Use depends on the engineered insulation system and approved conductor design.",
    icon: ShieldCheck,
  },
  {
    title: "Electrical Reactors",
    description: "Can be considered for reactor windings with suitable paper insulation.",
    icon: Gauge,
  },
  {
    title: "Specialised Electromagnetic Equipment",
    description: "Used where rectangular, paper-insulated winding conductors are specified.",
    icon: CircleHelp,
  },
];

function DimensionedStripDrawing({
  material,
  widthMm,
  thicknessMm,
}: {
  material: Material;
  widthMm: string;
  thicknessMm: string;
}) {
  const width = Number(widthMm);
  const thickness = Number(thicknessMm);
  const valid = Number.isFinite(width) && width > 0 && Number.isFinite(thickness) && thickness > 0;
  const scale = valid ? Math.min(270 / width, 105 / thickness) : 1;
  const conductorWidth = valid ? Math.max(12, width * scale) : 220;
  const conductorThickness = valid ? Math.max(10, thickness * scale) : 72;
  const x = 320 - conductorWidth / 2;
  const y = 188 - conductorThickness / 2;
  const color = materialDetails[material].color;

  return (
    <svg viewBox="0 0 640 390" role="img" aria-label={`Live bare rectangular ${materialDetails[material].label.toLowerCase()} strip cross-section, width ${widthMm || "not entered"} millimetres and thickness ${thicknessMm || "not entered"} millimetres`} className="h-auto w-full">
      <defs>
        <marker id="strip-dimension-arrow" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto-start-reverse">
          <path d="M0 0 8 4 0 8Z" fill="#D96B4F" />
        </marker>
      </defs>
      <rect width="640" height="390" rx="18" fill="#FBF7F2" />
      <text x="54" y="46" fill="#4A2D1A" fontSize="16" fontWeight="700">Live bare-conductor cross-section</text>
      <rect x={x} y={y} width={conductorWidth} height={conductorThickness} rx="3" fill={color} stroke="#4A2D1A" strokeWidth="3" />
      <line x1={x} y1={y + conductorThickness + 31} x2={x + conductorWidth} y2={y + conductorThickness + 31} stroke="#D96B4F" strokeWidth="2" markerStart="url(#strip-dimension-arrow)" markerEnd="url(#strip-dimension-arrow)" />
      <line x1={x} y1={y + conductorThickness + 12} x2={x} y2={y + conductorThickness + 40} stroke="#D96B4F" strokeWidth="2" />
      <line x1={x + conductorWidth} y1={y + conductorThickness + 12} x2={x + conductorWidth} y2={y + conductorThickness + 40} stroke="#D96B4F" strokeWidth="2" />
      <text x="320" y={y + conductorThickness + 57} textAnchor="middle" fill="#983B23" fontSize="14" fontWeight="700">W {valid ? `· ${widthMm} mm` : ""}</text>
      <line x1={x - 30} y1={y} x2={x - 30} y2={y + conductorThickness} stroke="#D96B4F" strokeWidth="2" markerStart="url(#strip-dimension-arrow)" markerEnd="url(#strip-dimension-arrow)" />
      <line x1={x - 42} y1={y} x2={x - 19} y2={y} stroke="#D96B4F" strokeWidth="2" />
      <line x1={x - 42} y1={y + conductorThickness} x2={x - 19} y2={y + conductorThickness} stroke="#D96B4F" strokeWidth="2" />
      <text x={x - 45} y={y + conductorThickness / 2 + 5} textAnchor="end" fill="#983B23" fontSize="14" fontWeight="700">T {valid ? `· ${thicknessMm} mm` : ""}</text>
      <text x="320" y="350" textAnchor="middle" fill="#6E635D" fontSize="12">Bare strip only · insulation build-up is not drawn to scale</text>
    </svg>
  );
}

function PaperWrapDrawing() {
  return (
    <svg viewBox="0 0 640 390" role="img" aria-label="Engineering illustration of two electrical-grade paper tapes wrapped around a rectangular strip with overlapping edges" className="h-auto w-full">
      <defs>
        <marker id="strip-wrap-arrow" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
          <path d="M0 0 8 4 0 8Z" fill="#D96B4F" />
        </marker>
      </defs>
      <rect width="640" height="390" rx="18" fill="#FBF7F2" />
      <text x="45" y="45" fill="#4A2D1A" fontSize="16" fontWeight="700">Paper wrapping around rectangular conductor</text>
      <path d="M126 156 435 156 510 207 201 207 126 156Z" fill="#B85C38" stroke="#4A2D1A" strokeWidth="3" />
      <path d="M201 207h309v73H201v-73Z" fill="#9E4A2B" stroke="#4A2D1A" strokeWidth="3" />
      <path d="m126 156 75 51v73l-75-51v-73Z" fill="#78391F" stroke="#4A2D1A" strokeWidth="3" />
      <path d="m114 143 327 1 88 60-329 2-86-63Z" fill="none" stroke="#F2D99D" strokeWidth="18" strokeDasharray="32 10" />
      <path d="m102 132 330 0 101 69-332 0-99-69Z" fill="none" stroke="#D6B77D" strokeWidth="8" strokeDasharray="28 9" />
      <path d="m341 121 103-64h123" fill="none" stroke="#785135" strokeWidth="2" />
      <circle cx="341" cy="121" r="4" fill="#D96B4F" />
      <text x="444" y="52" fill="#4A2D1A" fontSize="12" fontWeight="700">Paper layers</text>
      <path d="m448 177 56-23h89" fill="none" stroke="#785135" strokeWidth="2" />
      <circle cx="448" cy="177" r="4" fill="#D96B4F" />
      <text x="510" y="145" fill="#4A2D1A" fontSize="12" fontWeight="700">Tape overlap</text>
      <line x1="287" y1="102" x2="351" y2="151" stroke="#D96B4F" strokeWidth="2" markerEnd="url(#strip-wrap-arrow)" />
      <text x="123" y="326" fill="#4A2D1A" fontSize="13" fontWeight="700">Illustrative wrap arrangement only; actual construction is specification-dependent.</text>
    </svg>
  );
}

function StripGalleryDrawing({ material, covered }: { material: Material; covered: boolean }) {
  const color = materialDetails[material].color;
  return (
    <svg viewBox="0 0 320 180" role="img" aria-label={`${covered ? "Schematic paper-covered" : "Schematic bare"} ${materialDetails[material].label.toLowerCase()} rectangular conductor`} className="h-auto w-full">
      <rect width="320" height="180" rx="14" fill="#FBF7F2" />
      {covered && <rect x="70" y="48" width="180" height="84" rx="8" fill="#F2D99D" stroke="#785135" strokeWidth="2" />}
      {covered && <rect x="78" y="56" width="164" height="68" rx="5" fill="#D6B77D" stroke="#785135" strokeWidth="2" />}
      <rect x={covered ? 88 : 70} y={covered ? 66 : 48} width={covered ? 144 : 180} height={covered ? 48 : 84} rx="3" fill={color} stroke="#4A2D1A" strokeWidth="3" />
      <text x="160" y="157" textAnchor="middle" fill="#4A2D1A" fontSize="12" fontWeight="700">{covered ? "Paper covered" : "Bare conductor"} · {materialDetails[material].label}</text>
    </svg>
  );
}

const formatNumber = (value: number, maximumFractionDigits = 3) =>
  new Intl.NumberFormat("en-IN", { maximumFractionDigits }).format(value);

export function DpcStripProductPage() {
  const [material, setMaterial] = useState<Material>("copper");
  const [widthMm, setWidthMm] = useState("");
  const [thicknessMm, setThicknessMm] = useState("");
  const [paperType, setPaperType] = useState("");
  const [paperLayers, setPaperLayers] = useState("2");
  const [customPaper, setCustomPaper] = useState("");
  const [quantity, setQuantity] = useState("");
  const [quantityUnit, setQuantityUnit] = useState<QuantityUnit>("m");

  const result = useMemo(() => {
    const parsedQuantity = Number(quantity);
    if (!quantity.trim() || !Number.isFinite(parsedQuantity) || parsedQuantity <= 0) return null;
    return calculateDpcStripRequirement({
      widthMm: Number(widthMm),
      thicknessMm: Number(thicknessMm),
      material,
      quantity: parsedQuantity,
      quantityUnit,
      paperLayers: Number(paperLayers),
    });
  }, [material, paperLayers, quantity, quantityUnit, thicknessMm, widthMm]);

  const requiredQuantity =
    quantity.trim() && Number.isFinite(Number(quantity)) && Number(quantity) > 0
      ? `${formatNumber(Number(quantity))} ${quantityUnit}`
      : "Not provided";
  const requestedLength = result ? `${formatNumber(result.totalLengthM)} m` : "—";
  const estimatedWeight = result ? `${formatNumber(result.totalBareWeightKg)} kg bare conductor` : "—";
  const selectedPaper = paperType === "Custom specification" ? customPaper || paperType : paperType || "Not selected";
  const finishedDimensions = result?.finishedWidthMm && result.finishedThicknessMm
    ? `${formatNumber(result.finishedWidthMm)} × ${formatNumber(result.finishedThicknessMm)} mm`
    : "Not estimated; approved paper build-up unavailable";
  const whatsappMessage = [
    "Hello Clamshell Infrastructure,",
    "",
    "I want to enquire about DPC Strip.",
    `Product: ${materialDetails[material].label} DPC Strip`,
    `Width: ${widthMm || "Not provided"} mm`,
    `Thickness: ${thicknessMm || "Not provided"} mm`,
    `Cross-sectional area: ${result ? `${formatNumber(result.areaMm2)} mm²` : "Not calculated"}`,
    `Paper type: ${selectedPaper}`,
    `Paper layers: ${paperLayers || "Not provided"}`,
    `Customer requested quantity: ${requiredQuantity}`,
    `Estimated required length: ${result ? requestedLength : "Not calculated"}`,
    `Estimated bare ${materialDetails[material].label} weight: ${estimatedWeight}`,
    `Estimated finished dimensions: ${finishedDimensions}`,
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
      <section aria-labelledby="dpc-strip-hero-heading" className="bg-white">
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
                  <li aria-current="page" className="font-semibold text-[#4A2D1A]">DPC Strip</li>
                </ol>
              </nav>
              <div className="relative z-10 mt-8 sm:mt-10">
                <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#D96B4F]"><span aria-hidden="true" className="h-px w-6 bg-[#D96B4F]" />Electrical winding conductor</p>
                <h1 id="dpc-strip-hero-heading" className="mt-4 text-4xl font-black leading-[1.05] tracking-tight text-[#4A2D1A] sm:text-5xl xl:text-6xl"><span className="mt-1 block text-[#D96B4F]">DPC Strip</span></h1>
                <p className="mt-5 max-w-xl text-base font-bold leading-7 text-[#4A2D1A] sm:text-lg">Double Paper Covered Rectangular Conductor</p>
                <p className="mt-3 max-w-[34rem] text-sm leading-7 text-[#573A29] sm:text-base">Copper or aluminium rectangular winding conductor with electrical-grade paper tapes. Product range and availability require technical confirmation.</p>
              </div>
              <div className="relative z-10 mt-7 flex flex-col gap-3 sm:flex-row">
                <Link href="#dpc-strip-calculator" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#4A2D1A] px-6 text-sm font-bold text-white transition-colors hover:bg-[#654128] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B4F] sm:w-fit">Calculate Requirement <ArrowDown className="h-4 w-4" /></Link>
                <Link href="#dpc-strip-whatsapp" className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-[#D96B4F] px-6 text-sm font-bold text-[#983B23] transition-colors hover:bg-[#FEF4F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B4F] sm:w-fit">WhatsApp Enquiry</Link>
              </div>
            </div>
          </div>
          <figure className="group relative aspect-[4/3] w-full overflow-hidden bg-[#F6F1EC] sm:aspect-[16/9] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:h-full lg:w-[48%] lg:[clip-path:polygon(25%_0,100%_0,100%_100%,0_100%)]">
            <Image src="/images/dpc-strip-hero.svg" alt="Technical illustration of rectangular copper DPC strip with paper tape and rectangular cross-section" fill priority sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
          </figure>
        </div>
      </section>

      <section id="dpc-strip-sizes" className="scroll-mt-24 border-y border-[#E3D7C8] bg-white px-4 py-12 sm:px-6 lg:px-8" aria-labelledby="dpc-strip-sizes-heading">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D96B4F]">Size and dimensions</p>
            <h2 id="dpc-strip-sizes-heading" className="mt-3 text-2xl font-black tracking-tight text-[#4A2D1A] sm:text-3xl">Available DPC Strip Sizes</h2>
            <p className="mt-3 text-sm leading-6 text-[#6E635D]">
              {dpcStripSpecifications.productStatus === "proposed"
                ? "No approved size list is available. DPC Strip is listed as a proposed product in the current project data; share your dimensions for a technical review."
                : "Published dimensions are listed from the configurable, approved product specification data."}
            </p>
          </div>
          <div className="overflow-x-auto rounded-[14px] border border-[#E3D7C8] bg-[#FBF7F2]">
            <table className="w-full min-w-[700px] text-left text-xs">
              <thead className="bg-white text-[10px] font-bold uppercase tracking-wide text-[#6E635D]">
                <tr>
                  <th scope="col" className="px-3 py-3">Width (mm)</th>
                  <th scope="col" className="px-3 py-3">Thickness (mm)</th>
                  <th scope="col" className="px-3 py-3">Material</th>
                  <th scope="col" className="px-3 py-3">Paper covering</th>
                  <th scope="col" className="px-3 py-3">Finished W × T (mm)</th>
                </tr>
              </thead>
              <tbody>
                {dpcStripSpecifications.sizes.length ? dpcStripSpecifications.sizes.map((size) => (
                  <tr key={`${size.material}-${size.widthMm}-${size.thicknessMm}`} className="border-t border-[#E3D7C8]">
                    <td className="px-3 py-3">{size.widthMm}</td>
                    <td className="px-3 py-3">{size.thicknessMm}</td>
                    <td className="px-3 py-3 capitalize">{size.material}</td>
                    <td className="px-3 py-3">{size.paperCoveringMm} mm build-up</td>
                    <td className="px-3 py-3">{size.finishedWidthMm} × {size.finishedThicknessMm}</td>
                  </tr>
                )) : (
                  <tr><td colSpan={5} className="px-4 py-5 text-sm leading-6 text-[#6E635D]">No approved manufacturing sizes are published. Use the calculator for a bare-conductor estimate or send your required dimensions for confirmation.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="dpc-strip-construction" className="scroll-mt-24 border-b border-[#E3D7C8] bg-[#F7F9FB] px-4 py-14 sm:px-6 lg:px-8" aria-labelledby="dpc-strip-construction-heading">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-8 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D96B4F]">Product construction</p>
              <h2 id="dpc-strip-construction-heading" className="mt-3 text-3xl font-black tracking-tight text-[#4A2D1A] sm:text-4xl">What is Double Paper Covered (DPC) Strip?</h2>
              <p className="mt-5 text-sm leading-7 text-[#6E635D]">DPC Strip, also known as Double Paper Covered Strip, is a rectangular electrical winding conductor made from high-conductivity copper or aluminium and insulated with electrical-grade paper tapes. It is primarily used in transformer winding assemblies and other electromagnetic equipment where rectangular conductor geometry, electrical insulation and thermal performance are important.</p>
              <div className="mt-5 flex flex-wrap gap-2 text-xs">
                {(["copper", "aluminium"] as const).map((item) => <button key={item} type="button" onClick={() => setMaterial(item)} aria-pressed={material === item} className={`rounded-full border px-3 py-1.5 font-bold capitalize transition ${material === item ? "border-[#4A2D1A] bg-[#4A2D1A] text-white" : "border-[#D8CDBC] bg-white text-[#4A2D1A] hover:border-[#D96B4F]"}`}>{item}</button>)}
              </div>
              <p className="mt-4 text-xs leading-5 text-[#6E635D]">Technical schematics only; not to scale and not approved manufacturing drawings.</p>
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
              <figure className="group overflow-hidden rounded-[16px] border border-[#E3D7C8] bg-white shadow-[0_12px_36px_rgba(16,42,67,.06)]">
                <div className="overflow-hidden p-2 transition-transform duration-300 group-hover:scale-[1.03]">
                  <svg viewBox="0 0 640 440" role="img" aria-label={`Rectangular DPC strip cross-section showing ${material} conductor, two paper layers, bare width W, thickness T, and finished dimensions`} className="h-auto w-full">
                    <defs><marker id="strip-cross-arrow" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto-start-reverse"><path d="M0 0 8 4 0 8Z" fill="#D96B4F" /></marker></defs>
                    <rect width="640" height="440" rx="18" fill="#FBF7F2" />
                    <text x="52" y="42" fill="#4A2D1A" fontSize="15" fontWeight="700">Rectangular cross-section · schematic</text>
                    <rect x="144" y="125" width="300" height="180" rx="5" fill="#F2D99D" stroke="#785135" strokeWidth="3" />
                    <rect x="160" y="141" width="268" height="148" rx="3" fill="#D6B77D" stroke="#785135" strokeWidth="3" />
                    <rect x="180" y="161" width="228" height="108" rx="2" fill={materialDetails[material].color} stroke="#4A2D1A" strokeWidth="4" />
                    <text x="294" y="220" textAnchor="middle" fill="white" fontSize="15" fontWeight="700">{materialDetails[material].label} conductor</text>
                    <line x1="180" y1="324" x2="408" y2="324" stroke="#D96B4F" strokeWidth="2" markerStart="url(#strip-cross-arrow)" markerEnd="url(#strip-cross-arrow)" />
                    <text x="294" y="349" textAnchor="middle" fill="#983B23" fontSize="13" fontWeight="700">Bare conductor width (W)</text>
                    <line x1="462" y1="161" x2="462" y2="269" stroke="#D96B4F" strokeWidth="2" markerStart="url(#strip-cross-arrow)" markerEnd="url(#strip-cross-arrow)" />
                    <text x="477" y="220" fill="#983B23" fontSize="13" fontWeight="700">T</text>
                    <path d="m424 149 81-59h112" fill="none" stroke="#785135" strokeWidth="2" />
                    <circle cx="424" cy="149" r="4" fill="#D96B4F" />
                    <text x="500" y="78" fill="#4A2D1A" fontSize="12" fontWeight="700">First paper layer</text>
                    <path d="m441 132 88-76h87" fill="none" stroke="#785135" strokeWidth="2" />
                    <circle cx="441" cy="132" r="4" fill="#D96B4F" />
                    <text x="535" y="45" fill="#4A2D1A" fontSize="12" fontWeight="700">Second paper layer</text>
                    <line x1="144" y1="390" x2="444" y2="390" stroke="#D96B4F" strokeWidth="2" markerStart="url(#strip-cross-arrow)" markerEnd="url(#strip-cross-arrow)" />
                    <text x="294" y="414" textAnchor="middle" fill="#983B23" fontSize="12" fontWeight="700">Finished overall width</text>
                    <text x="52" y="114" fill="#6E635D" fontSize="11">Finished overall thickness = bare T + specified covering</text>
                  </svg>
                </div>
                <figcaption className="border-t border-[#E3D7C8] px-4 py-3 text-xs font-bold text-[#4A2D1A]">Rectangular DPC Strip cross-section</figcaption>
              </figure>
              <figure className="group overflow-hidden rounded-[16px] border border-[#E3D7C8] bg-white shadow-[0_12px_36px_rgba(16,42,67,.06)]">
                <div className="overflow-hidden p-2 transition-transform duration-300 group-hover:scale-[1.03]"><PaperWrapDrawing /></div>
                <figcaption className="border-t border-[#E3D7C8] px-4 py-3 text-xs font-bold text-[#4A2D1A]">Enlarged paper wrapping and overlap</figcaption>
              </figure>
            </div>
          </div>
          <div className="mt-8">
            <h3 className="text-sm font-extrabold text-[#4A2D1A]">Conductor Shape Comparison</h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {([
                ["Copper", "Bare conductor", false, "copper"],
                ["Copper", "Paper-covered schematic", true, "copper"],
                ["Aluminium", "Bare conductor", false, "aluminium"],
                ["Aluminium", "Paper-covered schematic", true, "aluminium"],
              ] as const).map(([name, label, covered, key]) => (
                <figure key={`${key}-${covered ? "covered" : "bare"}`} className="overflow-hidden rounded-[12px] border border-[#E3D7C8] bg-white">
                  <StripGalleryDrawing material={key} covered={covered} />
                  <figcaption className="border-t border-[#E3D7C8] px-3 py-2 text-[10px] font-bold text-[#6E635D]">{name} · {label}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="dpc-strip-applications" className="scroll-mt-24 px-4 py-14 sm:px-6 lg:px-8" aria-labelledby="dpc-strip-applications-heading">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D96B4F]">Applications and gallery</p>
            <h2 id="dpc-strip-applications-heading" className="mt-3 text-3xl font-black tracking-tight text-[#4A2D1A] sm:text-4xl">Applications of DPC Strip</h2>
            <p className="mt-3 text-sm leading-6 text-[#6E635D]">Application illustrations are schematic. No approved DPC Strip or transformer-winding product photographs were found in the current website assets.</p>
          </div>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {applications.map(({ title, description, icon: Icon }, index) => (
              <article key={title} className="group overflow-hidden rounded-[14px] border border-[#E3D7C8] bg-white transition-shadow hover:shadow-[0_14px_32px_rgba(16,42,67,.10)]">
                <div className="relative grid aspect-[16/8] place-items-center overflow-hidden bg-[#F6F1EC]">
                  <div className="absolute inset-0 bg-[linear-gradient(135deg,#F6F1EC_0%,#EDE3D7_100%)]" />
                  <div className="relative grid h-20 w-20 place-items-center rounded-full border border-[#D8CDBC] bg-white shadow-sm transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-9 w-9 text-[#B85C38]" strokeWidth={1.35} aria-hidden="true" />
                    <span className="absolute -bottom-2 rounded-full bg-[#4A2D1A] px-2 py-1 text-[9px] font-bold text-white">0{index + 1}</span>
                  </div>
                  <span className="absolute bottom-3 right-3 text-[9px] font-bold uppercase tracking-[0.12em] text-[#785135]">Illustration</span>
                </div>
                <div className="p-4"><h3 className="text-sm font-extrabold text-[#4A2D1A]">{title}</h3><p className="mt-2 text-xs leading-5 text-[#6E635D]">{description}</p></div>
              </article>
            ))}
          </div>
          <div className="mt-8 rounded-[16px] border border-[#E3D7C8] bg-[#FBF7F2] p-5 sm:p-6">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div><h3 className="text-lg font-black text-[#4A2D1A]">DPC Strip Construction Gallery</h3><p className="mt-1 text-xs text-[#6E635D]">Vector references for bare and paper-covered rectangular conductors.</p></div>
              <span className="text-[10px] font-bold uppercase tracking-wide text-[#785135]">Schematic illustrations · not product photographs</span>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {([
                ["copper", false, "Copper strip"],
                ["copper", true, "Copper DPC strip"],
                ["aluminium", false, "Aluminium strip"],
                ["aluminium", true, "Aluminium DPC strip"],
              ] as const).map(([name, covered, label]) => (
                <figure key={`${name}-${covered}`} className="overflow-hidden rounded-[12px] border border-[#E3D7C8] bg-white">
                  <StripGalleryDrawing material={name} covered={covered} />
                  <figcaption className="border-t border-[#E3D7C8] px-3 py-2 text-xs font-bold text-[#4A2D1A]">{label}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="dpc-strip-calculator" className="scroll-mt-20 bg-[#F7F9FB] px-4 py-14 sm:px-6 lg:px-8" aria-labelledby="dpc-strip-calculator-heading">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D96B4F]">Requirement calculator</p>
            <h2 id="dpc-strip-calculator-heading" className="mt-3 text-3xl font-black tracking-tight text-[#4A2D1A] sm:text-4xl">Calculate Your DPC Strip Requirements</h2>
            <p className="mt-3 text-sm leading-6 text-[#6E635D]">Select conductor material, dimensions and insulation requirements. Estimate bare conductor weight and share your complete requirement by WhatsApp.</p>
          </div>
          <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1.1fr_.9fr]">
            <div className="rounded-[18px] border border-[#E3D7C8] bg-white p-5 shadow-[0_12px_36px_rgba(16,42,67,.05)] sm:p-7">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-bold text-[#4A2D1A]">Conductor material
                  <select value={material} onChange={(event) => setMaterial(event.target.value as Material)} className={inputClass}><option value="copper">Copper DPC Strip</option><option value="aluminium">Aluminium DPC Strip</option></select>
                </label>
                <label className="grid gap-2 text-sm font-bold text-[#4A2D1A]">Paper type
                  <select value={paperType} onChange={(event) => setPaperType(event.target.value)} className={inputClass}><option value="">Select paper requirement</option><option value="Electrical-grade insulating paper">Electrical-grade insulating paper</option><option value="Customer-specified paper">Customer-specified paper</option><option value="Custom specification">Custom specification</option></select>
                </label>
                <label className="grid gap-2 text-sm font-bold text-[#4A2D1A]">Width
                  <span className="flex items-center rounded-xl border border-[#E3D7C8] bg-white focus-within:border-[#D96B4F] focus-within:ring-2 focus-within:ring-[#D96B4F]/15"><input type="number" min="0.000001" step="any" inputMode="decimal" value={widthMm} onChange={(event) => setWidthMm(event.target.value)} className="h-12 min-w-0 flex-1 rounded-xl bg-transparent px-4 text-sm font-medium text-[#1A1614] outline-none" /><span className="px-4 text-xs font-semibold text-[#6E635D]">mm</span></span>
                </label>
                <label className="grid gap-2 text-sm font-bold text-[#4A2D1A]">Thickness
                  <span className="flex items-center rounded-xl border border-[#E3D7C8] bg-white focus-within:border-[#D96B4F] focus-within:ring-2 focus-within:ring-[#D96B4F]/15"><input type="number" min="0.000001" step="any" inputMode="decimal" value={thicknessMm} onChange={(event) => setThicknessMm(event.target.value)} className="h-12 min-w-0 flex-1 rounded-xl bg-transparent px-4 text-sm font-medium text-[#1A1614] outline-none" /><span className="px-4 text-xs font-semibold text-[#6E635D]">mm</span></span>
                </label>
                <label className="grid gap-2 text-sm font-bold text-[#4A2D1A]">Number of paper layers
                  <input type="number" min="1" step="1" value={paperLayers} onChange={(event) => setPaperLayers(event.target.value)} className={inputClass} />
                </label>
                {paperType === "Custom specification" && <label className="grid gap-2 text-sm font-bold text-[#4A2D1A]">Custom insulation specification
                  <input value={customPaper} onChange={(event) => setCustomPaper(event.target.value)} placeholder="Describe paper grade or covering" className={inputClass} />
                </label>}
                <div className="grid gap-2 text-sm font-bold text-[#4A2D1A] sm:col-span-2">Required quantity
                  <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
                    <span className="flex items-center rounded-xl border border-[#E3D7C8] bg-white focus-within:border-[#D96B4F] focus-within:ring-2 focus-within:ring-[#D96B4F]/15"><input type="number" min="0.000001" step="any" inputMode="decimal" value={quantity} onChange={(event) => setQuantity(event.target.value)} className="h-12 min-w-0 flex-1 rounded-xl bg-transparent px-4 text-sm font-medium text-[#1A1614] outline-none" /><span className="px-4 text-xs font-semibold text-[#6E635D]">{quantityUnit}</span></span>
                    <div className="flex rounded-xl border border-[#E3D7C8] bg-[#FBF7F2] p-1" aria-label="Quantity unit">
                      {([["m", "Metres"], ["km", "Kilometres"], ["kg", "Weight"]] as const).map(([unit, label]) => <button key={unit} type="button" onClick={() => setQuantityUnit(unit)} aria-pressed={quantityUnit === unit} className={`rounded-lg px-3 text-xs font-bold transition ${quantityUnit === unit ? "bg-[#4A2D1A] text-white" : "text-[#6E635D] hover:text-[#4A2D1A]"}`}>{label}</button>)}
                    </div>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-xs text-[#6E635D]">Enter positive width, thickness, paper layers and quantity. Paper mass is excluded; finished dimensions are shown only for a matching approved size record.</p>
            </div>
            <aside className="rounded-[18px] border border-[#D8CDBC] bg-white p-5 shadow-[0_12px_36px_rgba(16,42,67,.05)] sm:p-6" aria-labelledby="dpc-strip-summary-heading">
              <h3 id="dpc-strip-summary-heading" className="text-lg font-black text-[#4A2D1A]">Live Requirement Summary</h3>
              <div className="mt-4 overflow-hidden rounded-[12px] border border-[#E3D7C8] bg-[#FBF7F2]">
                <DimensionedStripDrawing material={material} widthMm={widthMm} thicknessMm={thicknessMm} />
              </div>
              <dl className="mt-4 divide-y divide-[#EDE3D7]">
                {[
                  ["Product", `${materialDetails[material].label} DPC Strip`],
                  ["Width", `${widthMm || "—"} mm`],
                  ["Thickness", `${thicknessMm || "—"} mm`],
                  ["Cross-sectional area", result ? `${formatNumber(result.areaMm2)} mm²` : "—"],
                  ["Paper type / layers", `${selectedPaper} · ${paperLayers || "—"} layers`],
                  ["Customer quantity", requiredQuantity],
                  ["Estimated length", requestedLength],
                  ["Estimated bare conductor weight", estimatedWeight],
                  ["Estimated finished W × T", finishedDimensions],
                ].map(([label, value]) => <div key={label} className="flex justify-between gap-4 py-2.5 text-xs"><dt className="text-[#6E635D]">{label}</dt><dd className="max-w-[62%] text-right font-bold text-[#1A1614]">{value}</dd></div>)}
              </dl>
              {(widthMm || thicknessMm || quantity) && !result && <p className="mt-3 text-xs font-semibold text-[#983B23]" role="status">Enter valid positive dimensions, a positive whole number of paper layers and quantity.</p>}
              <p className="mt-3 text-[10px] leading-4 text-[#6E635D]">Bare metal estimate only; not a guaranteed manufacturing weight. Paper-covered product weight and dimensions require approved insulation data.</p>
            </aside>
          </div>
        </div>
      </section>

      <section id="dpc-strip-whatsapp" className="scroll-mt-20 bg-[#331E11] px-4 py-12 text-white sm:px-6 lg:px-8" aria-labelledby="dpc-strip-whatsapp-heading">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#F5D7CD]">WhatsApp enquiry</p>
            <h2 id="dpc-strip-whatsapp-heading" className="mt-2 text-2xl font-black leading-tight sm:text-3xl">Ready to discuss your DPC Strip requirement?</h2>
            <p className="mt-3 text-sm leading-6 text-white/75">Your selected material, dimensions, paper request and current estimate will be included in the message.</p>
          </div>
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 text-sm font-extrabold text-white transition-colors hover:bg-[#1DA851] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#128C4A] sm:w-fit">Send Requirement on WhatsApp <ArrowRight className="h-4 w-4" /></a>
        </div>
      </section>
    </div>
  );
}

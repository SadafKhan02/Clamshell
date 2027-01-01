"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowDown,
  ArrowRight,
  Cog,
  Factory,
  Magnet,
  Shapes,
  Zap,
} from "lucide-react";
import { useId, useMemo, useState } from "react";
import { buildWhatsAppHref } from "@/components/whatsapp-share-button";
import {
  calculateEnamelledStripRequirement,
  enamelledStripSpecifications,
} from "@/data/enamelled-strip-specifications";

type Material = "copper" | "aluminium";
type QuantityUnit = "m" | "km" | "kg";
type SizeMaterialFilter = "all" | Material;

const materials: Record<Material, { label: string; color: string }> = {
  copper: { label: "Copper", color: "#B85C38" },
  aluminium: { label: "Aluminium", color: "#A7ADB3" },
};

const applications = [
  {
    title: "Power Transformer Windings",
    description: "Rectangular enamelled conductors can be specified for winding designs.",
    icon: Zap,
  },
  {
    title: "Distribution Transformers",
    description: "Strip geometry supports winding layouts selected for the transformer design.",
    icon: Factory,
  },
  {
    title: "Electrical Reactors",
    description: "Enamelled strip can be used where the required insulation system is confirmed.",
    icon: Activity,
  },
  {
    title: "Specialised Inductors",
    description: "Flat conductor profiles can support compact electromagnetic winding arrangements.",
    icon: Magnet,
  },
  {
    title: "Electromagnetic Equipment",
    description: "Use depends on conductor dimensions and an approved enamel specification.",
    icon: Cog,
  },
  {
    title: "Rectangular Coil Windings",
    description: "Rectangular sections are selected to suit the coil design and winding process.",
    icon: Shapes,
  },
];

const formatNumber = (value: number, maximumFractionDigits = 3) =>
  new Intl.NumberFormat("en-IN", { maximumFractionDigits }).format(value);

function StripCrossSection({
  material,
  widthMm,
  thicknessMm,
  buildUpMm,
}: {
  material: Material;
  widthMm?: number | null;
  thicknessMm?: number | null;
  buildUpMm?: number | null;
}) {
  const markerId = useId().replace(/:/g, "");
  const hasDimensions =
    widthMm !== null &&
    widthMm !== undefined &&
    thicknessMm !== null &&
    thicknessMm !== undefined &&
    Number.isFinite(widthMm) &&
    widthMm > 0 &&
    Number.isFinite(thicknessMm) &&
    thicknessMm > 0;
  const scale = hasDimensions
    ? Math.min(250 / widthMm, 94 / thicknessMm)
    : 1;
  const coreWidth = hasDimensions
    ? Math.max(54, Math.min(250, widthMm * scale))
    : 220;
  const coreHeight = hasDimensions
    ? Math.max(26, Math.min(94, thicknessMm * scale))
    : 78;
  const coating =
    buildUpMm && Number.isFinite(buildUpMm) && buildUpMm > 0
      ? Math.min(18, Math.max(4, buildUpMm * scale))
      : 12;
  const outerWidth = coreWidth + coating * 2;
  const outerHeight = coreHeight + coating * 2;
  const left = 320 - coreWidth / 2;
  const top = 170 - coreHeight / 2;
  const finishedWidth =
    hasDimensions && buildUpMm
      ? `${formatNumber(widthMm + 2 * buildUpMm)} mm`
      : "not specified";
  const finishedThickness =
    hasDimensions && buildUpMm
      ? `${formatNumber(thicknessMm + 2 * buildUpMm)} mm`
      : "not specified";

  return (
    <svg
      viewBox="0 0 640 390"
      role="img"
      aria-label={`Schematic enamelled ${materials[material].label.toLowerCase()} rectangular conductor cross-section${hasDimensions ? `, bare width ${formatNumber(widthMm)} millimetres and thickness ${formatNumber(thicknessMm)} millimetres` : ""}`}
      className="h-auto w-full"
    >
      <defs>
        <marker
          id={markerId}
          markerWidth="8"
          markerHeight="8"
          refX="4"
          refY="4"
          orient="auto-start-reverse"
        >
          <path d="M0 0 8 4 0 8Z" fill="#D96B4F" />
        </marker>
      </defs>
      <rect width="640" height="390" rx="18" fill="#FBF7F2" />
      <text x="42" y="40" fill="#4A2D1A" fontSize="15" fontWeight="700">
        Rectangular enamelled strip · schematic
      </text>
      <rect
        x={320 - outerWidth / 2}
        y={170 - outerHeight / 2}
        width={outerWidth}
        height={outerHeight}
        rx="8"
        fill="#65A6A1"
        stroke="#315D5C"
        strokeWidth="3"
      />
      <rect
        x={left}
        y={top}
        width={coreWidth}
        height={coreHeight}
        rx="4"
        fill={materials[material].color}
        stroke="#4A2D1A"
        strokeWidth="3"
      />
      <text
        x="320"
        y="176"
        textAnchor="middle"
        fill="#fff"
        fontSize="13"
        fontWeight="700"
      >
        {materials[material].label} conductor
      </text>
      <line
        x1={left}
        y1="270"
        x2={left + coreWidth}
        y2="270"
        stroke="#D96B4F"
        strokeWidth="2"
        markerStart={`url(#${markerId})`}
        markerEnd={`url(#${markerId})`}
      />
      <text
        x="320"
        y="294"
        textAnchor="middle"
        fill="#983B23"
        fontSize="12"
        fontWeight="700"
      >
        Bare width W{hasDimensions ? ` · ${formatNumber(widthMm)} mm` : ""}
      </text>
      <line
        x1="466"
        y1={top}
        x2="466"
        y2={top + coreHeight}
        stroke="#D96B4F"
        strokeWidth="2"
        markerStart={`url(#${markerId})`}
        markerEnd={`url(#${markerId})`}
      />
      <text x="480" y="176" fill="#983B23" fontSize="12" fontWeight="700">
        T{hasDimensions ? ` · ${formatNumber(thicknessMm)} mm` : ""}
      </text>
      <path
        d={`M${left + coreWidth} ${top + 5}l54-48h120`}
        fill="none"
        stroke="#785135"
        strokeWidth="2"
      />
      <circle cx={left + coreWidth} cy={top + 5} r="4" fill="#D96B4F" />
      <text x="443" y="106" fill="#4A2D1A" fontSize="11" fontWeight="700">
        Enamel on all sides
      </text>
      <text
        x="320"
        y="350"
        textAnchor="middle"
        fill="#6E635D"
        fontSize="11"
      >
        Finished W × T: {finishedWidth} × {finishedThickness}
      </text>
      <text
        x="320"
        y="370"
        textAnchor="middle"
        fill="#6E635D"
        fontSize="10"
      >
        Illustration not to scale · enamel weight excluded
      </text>
    </svg>
  );
}

function EnamelCoatingDetail({ material }: { material: Material }) {
  const markerId = useId().replace(/:/g, "");

  return (
    <svg
      viewBox="0 0 640 390"
      role="img"
      aria-label="Schematic enlarged rectangular enamelled strip showing coating coverage around flat faces and corners"
      className="h-auto w-full"
    >
      <defs>
        <marker
          id={markerId}
          markerWidth="8"
          markerHeight="8"
          refX="4"
          refY="4"
          orient="auto"
        >
          <path d="M0 0 8 4 0 8Z" fill="#D96B4F" />
        </marker>
      </defs>
      <rect width="640" height="390" rx="18" fill="#FBF7F2" />
      <text x="42" y="40" fill="#4A2D1A" fontSize="15" fontWeight="700">
        Enamel coverage detail · schematic
      </text>
      <path
        d="M98 142Q98 116 124 116h354q26 0 26 26v102q0 26-26 26H124q-26 0-26-26V142Z"
        fill="#65A6A1"
        stroke="#315D5C"
        strokeWidth="4"
      />
      <path
        d="M124 151q0-12 12-12h330q12 0 12 12v84q0 12-12 12H136q-12 0-12-12v-84Z"
        fill={materials[material].color}
        stroke="#4A2D1A"
        strokeWidth="3"
      />
      <text
        x="289"
        y="199"
        textAnchor="middle"
        fill="#fff"
        fontSize="15"
        fontWeight="700"
      >
        {materials[material].label} conductor
      </text>
      <path d="m486 130 44-50h72" fill="none" stroke="#785135" strokeWidth="2" />
      <circle cx="486" cy="130" r="4" fill="#D96B4F" />
      <text x="528" y="68" fill="#4A2D1A" fontSize="11" fontWeight="700">
        Enamel layer
      </text>
      <path d="m125 235-52 60H45" fill="none" stroke="#785135" strokeWidth="2" />
      <circle cx="125" cy="235" r="4" fill="#D96B4F" />
      <text x="44" y="316" fill="#4A2D1A" fontSize="11" fontWeight="700">
        Rounded profile and corners
      </text>
      <line
        x1="333"
        y1="116"
        x2="333"
        y2="139"
        stroke="#D96B4F"
        strokeWidth="2"
        markerStart={`url(#${markerId})`}
        markerEnd={`url(#${markerId})`}
      />
      <text x="347" y="131" fill="#983B23" fontSize="11" fontWeight="700">
        Build-up
      </text>
      <text
        x="320"
        y="360"
        textAnchor="middle"
        fill="#6E635D"
        fontSize="11"
      >
        Coating shown for explanation only; actual coverage is specification-dependent.
      </text>
    </svg>
  );
}

function StripShapeComparison({
  material,
  enamelled,
}: {
  material: Material;
  enamelled: boolean;
}) {
  return (
    <svg
      viewBox="0 0 320 180"
      role="img"
      aria-label={`Schematic ${enamelled ? "enamelled" : "bare"} ${materials[material].label.toLowerCase()} rectangular strip cross-section`}
      className="h-auto w-full"
    >
      <rect width="320" height="180" rx="14" fill="#FBF7F2" />
      {enamelled && (
        <rect
          x="63"
          y="46"
          width="194"
          height="85"
          rx="12"
          fill="#65A6A1"
          stroke="#315D5C"
          strokeWidth="2"
        />
      )}
      <rect
        x={enamelled ? 73 : 63}
        y={enamelled ? 56 : 46}
        width={enamelled ? 174 : 194}
        height={enamelled ? 65 : 85}
        rx="8"
        fill={materials[material].color}
        stroke="#4A2D1A"
        strokeWidth="3"
      />
      <text
        x="160"
        y="157"
        textAnchor="middle"
        fill="#4A2D1A"
        fontSize="12"
        fontWeight="700"
      >
        {enamelled ? "Enamelled" : "Bare"} {materials[material].label} strip
      </text>
    </svg>
  );
}

export function EnamelledStripProductPage() {
  const [material, setMaterial] = useState<Material>("copper");
  const [widthMm, setWidthMm] = useState("");
  const [thicknessMm, setThicknessMm] = useState("");
  const [insulationGrade, setInsulationGrade] = useState("");
  const [customGrade, setCustomGrade] = useState("");
  const [buildUpMm, setBuildUpMm] = useState("");
  const [quantity, setQuantity] = useState("");
  const [quantityUnit, setQuantityUnit] = useState<QuantityUnit>("m");
  const [materialFilter, setMaterialFilter] = useState<SizeMaterialFilter>("all");
  const [widthFilter, setWidthFilter] = useState("");
  const [thicknessFilter, setThicknessFilter] = useState("");
  const [gradeFilter, setGradeFilter] = useState("");

  const width = Number(widthMm);
  const thickness = Number(thicknessMm);
  const buildUp = buildUpMm.trim() ? Number(buildUpMm) : null;
  const validBuildUp =
    buildUp !== null && Number.isFinite(buildUp) && buildUp > 0
      ? buildUp
      : null;
  const validDimensions =
    Number.isFinite(width) &&
    width > 0 &&
    Number.isFinite(thickness) &&
    thickness > 0;
  const gradeForCalculation =
    insulationGrade === "Customer-specified grade"
      ? customGrade.trim() || null
      : insulationGrade || null;

  const result = useMemo(() => {
    const parsedQuantity = Number(quantity);
    if (!quantity.trim() || !Number.isFinite(parsedQuantity) || parsedQuantity <= 0) {
      return null;
    }

    return calculateEnamelledStripRequirement({
      widthMm: width,
      thicknessMm: thickness,
      material,
      quantity: parsedQuantity,
      quantityUnit,
      insulationGrade: gradeForCalculation,
      enamelBuildUpMm: buildUpMm.trim() ? buildUp : null,
    });
  }, [
    buildUp,
    buildUpMm,
    gradeForCalculation,
    material,
    quantity,
    quantityUnit,
    thickness,
    width,
  ]);

  const filteredSizes = enamelledStripSpecifications.sizes.filter((size) => {
    const exactWidth = widthFilter.trim() ? Number(widthFilter) : null;
    const exactThickness = thicknessFilter.trim() ? Number(thicknessFilter) : null;
    return (
      (materialFilter === "all" || size.material === materialFilter) &&
      (exactWidth === null || size.widthMm === exactWidth) &&
      (exactThickness === null || size.thicknessMm === exactThickness) &&
      size.insulationGrade.toLowerCase().includes(gradeFilter.trim().toLowerCase())
    );
  });

  const availableGrades = Array.from(
    new Set(
      enamelledStripSpecifications.sizes
        .filter((size) => size.material === material)
        .map((size) => size.insulationGrade),
    ),
  );
  const selectedGrade =
    insulationGrade === "Customer-specified grade"
      ? customGrade.trim() || "Customer-specified grade"
      : insulationGrade || "Not specified; confirm with supplier";
  const requestedQuantity =
    quantity.trim() && Number.isFinite(Number(quantity)) && Number(quantity) > 0
      ? `${formatNumber(Number(quantity))} ${quantityUnit}`
      : "Not provided";
  const requestedLength = result ? `${formatNumber(result.totalLengthM)} m` : "—";
  const estimatedBareWeight = result
    ? `${formatNumber(result.totalBareWeightKg)} kg bare conductor`
    : "—";
  const finishedDimensions =
    result?.finishedWidthMm !== null && result?.finishedWidthMm !== undefined &&
    result.finishedThicknessMm !== null && result.finishedThicknessMm !== undefined
      ? `${formatNumber(result.finishedWidthMm)} × ${formatNumber(result.finishedThicknessMm)} mm${
          result.finishedDimensionsSource === "customer-entered coating build-up"
            ? " (build-up estimate)"
            : ""
        }`
      : "Not estimated; coating build-up unavailable";
  const whatsappMessage = [
    "Hello Clamshell Infrastructure,",
    "",
    "I want to enquire about Enamelled Strip.",
    `Product: ${materials[material].label} Enamelled Strip`,
    `Bare conductor width: ${widthMm || "Not provided"} mm`,
    `Bare conductor thickness: ${thicknessMm || "Not provided"} mm`,
    `Bare cross-sectional area: ${
      result ? `${formatNumber(result.areaMm2)} mm²` : "Not calculated"
    }`,
    `Enamel insulation grade: ${selectedGrade}`,
    `Enamel build-up: ${
      validBuildUp ? `${formatNumber(validBuildUp)} mm per side` : "Not provided"
    }`,
    `Customer requested quantity: ${requestedQuantity}`,
    `Estimated required length: ${result ? requestedLength : "Not calculated"}`,
    `Estimated bare ${materials[material].label} weight: ${estimatedBareWeight}`,
    `Estimated finished width × thickness: ${finishedDimensions}`,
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
      <section
        aria-labelledby="enamelled-strip-hero-heading"
        className="bg-white"
      >
        <div className="relative isolate overflow-hidden bg-[#FBF7F2] lg:min-h-[29rem]">
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:min-h-[29rem] lg:px-8">
            <div className="relative z-20 flex min-h-0 flex-col justify-center py-7 sm:py-9 lg:min-h-[29rem] lg:w-[60%] lg:py-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 hidden w-[110%] bg-[#FBF7F2] lg:block lg:[clip-path:polygon(0_0,100%_0,68%_100%,0_100%)]"
              />
              <nav
                aria-label="Breadcrumb"
                className="relative z-10 text-sm text-[#6E635D]"
              >
                <ol className="flex flex-wrap items-center gap-2">
                  <li><Link href="/" className="transition-colors hover:text-[#D96B4F]">Home</Link></li>
                  <li aria-hidden="true">/</li>
                  <li><Link href="/product" className="transition-colors hover:text-[#D96B4F]">Products</Link></li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page" className="font-semibold text-[#4A2D1A]">Enamelled Strip</li>
                </ol>
              </nav>
              <div className="relative z-10 mt-8 sm:mt-10">
                <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#D96B4F]">
                  <span aria-hidden="true" className="h-px w-6 bg-[#D96B4F]" />
                  Electrical winding conductor
                </p>
                <h1
                  id="enamelled-strip-hero-heading"
                  className="mt-4 text-4xl font-black leading-[1.05] tracking-tight text-[#4A2D1A] sm:text-5xl xl:text-6xl"
                >
                  <span className="mt-1 block text-[#D96B4F]">Enamelled Strip</span>
                </h1>
                <p className="mt-5 max-w-xl text-base font-bold leading-7 text-[#4A2D1A] sm:text-lg">
                  Insulated Rectangular Conductor for Electrical Windings
                </p>
                <p className="mt-3 max-w-[34rem] text-sm leading-7 text-[#573A29] sm:text-base">
                  Copper or aluminium strip with electrical-grade enamel
                  insulation. Approved dimensions, coating and supply require
                  technical confirmation.
                </p>
              </div>
              <div className="relative z-10 mt-7 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="#enamelled-strip-calculator"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#4A2D1A] px-6 text-sm font-bold text-white transition-colors hover:bg-[#654128] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B4F] sm:w-fit"
                >
                  Calculate Requirement <ArrowDown className="h-4 w-4" />
                </Link>
                <Link
                  href="#enamelled-strip-whatsapp"
                  className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-[#D96B4F] px-6 text-sm font-bold text-[#983B23] transition-colors hover:bg-[#FEF4F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B4F] sm:w-fit"
                >
                  WhatsApp Enquiry
                </Link>
              </div>
            </div>
          </div>
          <figure className="group relative aspect-[4/3] w-full overflow-hidden bg-[#F6F1EC] sm:aspect-[16/9] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:h-full lg:w-[48%] lg:[clip-path:polygon(25%_0,100%_0,100%_100%,0_100%)]">
            <Image
              src="/images/enamelled-strip-hero.svg"
              alt="Schematic illustration of a copper rectangular conductor with enamel coating and a cross-section detail"
              fill
              priority
              sizes="(min-width: 1024px) 48vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </figure>
        </div>
      </section>

      <section
        id="enamelled-strip-sizes"
        className="scroll-mt-24 border-y border-[#E3D7C8] bg-white px-4 py-12 sm:px-6 lg:px-8"
        aria-labelledby="enamelled-strip-sizes-heading"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D96B4F]">Size and dimensions</p>
              <h2 id="enamelled-strip-sizes-heading" className="mt-3 text-2xl font-black tracking-tight text-[#4A2D1A] sm:text-3xl">
                Available Enamelled Strip Sizes
              </h2>
              <p className="mt-3 text-sm leading-6 text-[#6E635D]">
                {enamelledStripSpecifications.productStatus === "proposed"
                  ? "No approved dimensions or enamel grades are published in the current product data. Submit your custom dimensions for technical confirmation."
                  : "Published dimensions are sourced from the configurable approved product specification data."}
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <label className="grid gap-1 text-[11px] font-bold text-[#6E635D]">
                Material
                <select
                  value={materialFilter}
                  onChange={(event) => setMaterialFilter(event.target.value as SizeMaterialFilter)}
                  className={inputClass}
                >
                  <option value="all">All materials</option>
                  <option value="copper">Copper</option>
                  <option value="aluminium">Aluminium</option>
                </select>
              </label>
              <label className="grid gap-1 text-[11px] font-bold text-[#6E635D]">
                Width (mm)
                <input type="number" min="0" step="any" value={widthFilter} onChange={(event) => setWidthFilter(event.target.value)} placeholder="Any width" className={inputClass} />
              </label>
              <label className="grid gap-1 text-[11px] font-bold text-[#6E635D]">
                Thickness (mm)
                <input type="number" min="0" step="any" value={thicknessFilter} onChange={(event) => setThicknessFilter(event.target.value)} placeholder="Any thickness" className={inputClass} />
              </label>
              <label className="grid gap-1 text-[11px] font-bold text-[#6E635D]">
                Insulation grade
                <input value={gradeFilter} onChange={(event) => setGradeFilter(event.target.value)} placeholder="Search grade" className={inputClass} />
              </label>
            </div>
          </div>
          <div className="mt-5 overflow-x-auto rounded-[14px] border border-[#E3D7C8] bg-[#FBF7F2]">
            <table className="w-full min-w-[880px] text-left text-xs">
              <thead className="bg-white text-[10px] font-bold uppercase tracking-wide text-[#6E635D]">
                <tr>
                  <th scope="col" className="px-3 py-3">Bare width (mm)</th>
                  <th scope="col" className="px-3 py-3">Bare thickness (mm)</th>
                  <th scope="col" className="px-3 py-3">Material</th>
                  <th scope="col" className="px-3 py-3">Enamel grade</th>
                  <th scope="col" className="px-3 py-3">Build-up (mm/side)</th>
                  <th scope="col" className="px-3 py-3">Finished W × T (mm)</th>
                </tr>
              </thead>
              <tbody>
                {filteredSizes.length ? filteredSizes.map((size) => (
                  <tr key={`${size.material}-${size.widthMm}-${size.thicknessMm}-${size.insulationGrade}`} className="border-t border-[#E3D7C8]">
                    <td className="px-3 py-3">{size.widthMm}</td>
                    <td className="px-3 py-3">{size.thicknessMm}</td>
                    <td className="px-3 py-3 capitalize">{size.material}</td>
                    <td className="px-3 py-3">{size.insulationGrade}</td>
                    <td className="px-3 py-3">{size.enamelBuildUpMm}</td>
                    <td className="px-3 py-3">{size.finishedWidthMm} × {size.finishedThicknessMm}</td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={6} className="px-4 py-5 text-sm leading-6 text-[#6E635D]">
                      No approved sizes match these filters. Send your width, thickness, material and enamel grade for a custom-size review.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <Link href="#enamelled-strip-calculator" className="mt-4 inline-flex text-sm font-bold text-[#983B23] underline decoration-[#D96B4F] underline-offset-4 hover:text-[#4A2D1A]">
            Request a custom strip size <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </div>
      </section>

      <section
        id="enamelled-strip-construction"
        className="scroll-mt-24 border-b border-[#E3D7C8] bg-[#F7F9FB] px-4 py-14 sm:px-6 lg:px-8"
        aria-labelledby="enamelled-strip-construction-heading"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-8 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D96B4F]">Product construction</p>
              <h2 id="enamelled-strip-construction-heading" className="mt-3 text-3xl font-black tracking-tight text-[#4A2D1A] sm:text-4xl">
                What is Enamelled Strip?
              </h2>
              <p className="mt-5 text-sm leading-7 text-[#6E635D]">
                Enamelled Strip is a flat rectangular electrical winding conductor made from copper or aluminium and coated with electrical-grade insulating enamel. It is used in winding applications where rectangular conductor geometry, electrical insulation and efficient winding arrangements are required.
              </p>
              <div className="mt-5 flex flex-wrap gap-2 text-xs">
                {(["copper", "aluminium"] as const).map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setMaterial(item)}
                    aria-pressed={material === item}
                    className={`rounded-full border px-3 py-1.5 font-bold capitalize transition ${
                      material === item
                        ? "border-[#4A2D1A] bg-[#4A2D1A] text-white"
                        : "border-[#D8CDBC] bg-white text-[#4A2D1A] hover:border-[#D96B4F]"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
              <p className="mt-4 text-xs leading-5 text-[#6E635D]">
                Drawings are schematic, not to scale or approved manufacturing drawings. Enamel is shown on all profile surfaces; actual coating build-up depends on the approved specification.
              </p>
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
              <figure className="group overflow-hidden rounded-[16px] border border-[#E3D7C8] bg-white shadow-[0_12px_36px_rgba(16,42,67,.06)]">
                <div className="overflow-hidden p-2 transition-transform duration-300 group-hover:scale-[1.03]">
                  <StripCrossSection material={material} />
                </div>
                <figcaption className="border-t border-[#E3D7C8] px-4 py-3 text-xs font-bold text-[#4A2D1A]">
                  Rectangular enamelled strip cross-section
                </figcaption>
              </figure>
              <figure className="group overflow-hidden rounded-[16px] border border-[#E3D7C8] bg-white shadow-[0_12px_36px_rgba(16,42,67,.06)]">
                <div className="overflow-hidden p-2 transition-transform duration-300 group-hover:scale-[1.03]">
                  <EnamelCoatingDetail material={material} />
                </div>
                <figcaption className="border-t border-[#E3D7C8] px-4 py-3 text-xs font-bold text-[#4A2D1A]">
                  Enlarged coating and corner coverage
                </figcaption>
              </figure>
            </div>
          </div>
          <div className="mt-8">
            <h3 className="text-sm font-extrabold text-[#4A2D1A]">Bare and Enamelled Strip Comparison</h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {([
                ["copper", false],
                ["aluminium", false],
                ["copper", true],
                ["aluminium", true],
              ] as const).map(([itemMaterial, enamelled]) => (
                <figure key={`${itemMaterial}-${enamelled}`} className="overflow-hidden rounded-[12px] border border-[#E3D7C8] bg-white">
                  <StripShapeComparison material={itemMaterial} enamelled={enamelled} />
                  <figcaption className="border-t border-[#E3D7C8] px-3 py-2 text-[10px] font-bold text-[#6E635D]">
                    {enamelled ? "Enamelled" : "Bare"} {materials[itemMaterial].label} strip · schematic
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="enamelled-strip-applications"
        className="scroll-mt-24 px-4 py-14 sm:px-6 lg:px-8"
        aria-labelledby="enamelled-strip-applications-heading"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D96B4F]">Applications and gallery</p>
            <h2 id="enamelled-strip-applications-heading" className="mt-3 text-3xl font-black tracking-tight text-[#4A2D1A] sm:text-4xl">
              Applications of Enamelled Strip
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#6E635D]">
              No product-specific enamelled strip or winding photographs are available in the current site assets. The visuals below are labeled technical illustrations, not photographs.
            </p>
          </div>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {applications.map(({ title, description, icon: Icon }, index) => (
              <article key={title} className="group overflow-hidden rounded-[14px] border border-[#E3D7C8] bg-white transition-shadow hover:shadow-[0_14px_32px_rgba(16,42,67,.10)]">
                <div className="relative grid aspect-[16/8] place-items-center overflow-hidden bg-[#F6F1EC]">
                  <div className="absolute inset-0 bg-[linear-gradient(135deg,#F6F1EC_0%,#EDE3D7_100%)]" />
                  <div className="relative grid h-20 w-20 place-items-center rounded-full border border-[#D8CDBC] bg-white shadow-sm transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-9 w-9 text-[#B85C38]" strokeWidth={1.35} aria-hidden="true" />
                    <span className="absolute -bottom-2 rounded-full bg-[#4A2D1A] px-2 py-1 text-[9px] font-bold text-white">
                      0{index + 1}
                    </span>
                  </div>
                  <span className="absolute bottom-3 right-3 text-[9px] font-bold uppercase tracking-[0.12em] text-[#785135]">
                    Illustration
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-extrabold text-[#4A2D1A]">{title}</h3>
                  <p className="mt-2 text-xs leading-5 text-[#6E635D]">{description}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-8 rounded-[16px] border border-[#E3D7C8] bg-[#FBF7F2] p-5 sm:p-6">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <h3 className="text-lg font-black text-[#4A2D1A]">Enamelled Strip Product Gallery</h3>
                <p className="mt-1 text-xs text-[#6E635D]">Rectangular conductor and enamel construction schematics.</p>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wide text-[#785135]">Illustrations · not product photographs</span>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {([
                ["copper", false, "Bare copper strip"],
                ["aluminium", false, "Bare aluminium strip"],
                ["copper", true, "Enamelled copper strip"],
                ["aluminium", true, "Enamelled aluminium strip"],
              ] as const).map(([itemMaterial, enamelled, label]) => (
                <figure key={`${itemMaterial}-${enamelled}`} className="overflow-hidden rounded-[12px] border border-[#E3D7C8] bg-white">
                  <StripShapeComparison material={itemMaterial} enamelled={enamelled} />
                  <figcaption className="border-t border-[#E3D7C8] px-3 py-2 text-xs font-bold text-[#4A2D1A]">
                    {label} · schematic
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="enamelled-strip-calculator"
        className="scroll-mt-20 bg-[#F7F9FB] px-4 py-14 sm:px-6 lg:px-8"
        aria-labelledby="enamelled-strip-calculator-heading"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D96B4F]">Requirement calculator</p>
            <h2 id="enamelled-strip-calculator-heading" className="mt-3 text-3xl font-black tracking-tight text-[#4A2D1A] sm:text-4xl">
              Calculate Your Enamelled Strip Requirements
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#6E635D]">
              Select conductor material, rectangular dimensions and insulation specifications. Estimate bare-conductor material and share your complete enquiry through WhatsApp.
            </p>
          </div>
          <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1.1fr_.9fr]">
            <div className="rounded-[18px] border border-[#E3D7C8] bg-white p-5 shadow-[0_12px_36px_rgba(16,42,67,.05)] sm:p-7">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-bold text-[#4A2D1A]">
                  Conductor material
                  <select value={material} onChange={(event) => setMaterial(event.target.value as Material)} className={inputClass}>
                    <option value="copper">Copper Enamelled Strip</option>
                    <option value="aluminium">Aluminium Enamelled Strip</option>
                  </select>
                </label>
                <label className="grid gap-2 text-sm font-bold text-[#4A2D1A]">
                  Enamel insulation grade
                  <select value={insulationGrade} onChange={(event) => setInsulationGrade(event.target.value)} className={inputClass}>
                    <option value="">Not specified; confirm with supplier</option>
                    {availableGrades.map((grade) => <option key={grade} value={grade}>{grade}</option>)}
                    <option value="Customer-specified grade">Customer-specified grade</option>
                  </select>
                </label>
                {insulationGrade === "Customer-specified grade" && (
                  <label className="grid gap-2 text-sm font-bold text-[#4A2D1A] sm:col-span-2">
                    Requested insulation grade
                    <input value={customGrade} onChange={(event) => setCustomGrade(event.target.value)} placeholder="Enter grade or customer standard" className={inputClass} />
                  </label>
                )}
                <label className="grid gap-2 text-sm font-bold text-[#4A2D1A]">
                  Bare conductor width
                  <span className="flex items-center rounded-xl border border-[#E3D7C8] bg-white focus-within:border-[#D96B4F] focus-within:ring-2 focus-within:ring-[#D96B4F]/15">
                    <input type="number" min="0.000001" step="any" inputMode="decimal" value={widthMm} onChange={(event) => setWidthMm(event.target.value)} className="h-12 min-w-0 flex-1 rounded-xl bg-transparent px-4 text-sm font-medium text-[#1A1614] outline-none" />
                    <span className="px-4 text-xs font-semibold text-[#6E635D]">mm</span>
                  </span>
                </label>
                <label className="grid gap-2 text-sm font-bold text-[#4A2D1A]">
                  Bare conductor thickness
                  <span className="flex items-center rounded-xl border border-[#E3D7C8] bg-white focus-within:border-[#D96B4F] focus-within:ring-2 focus-within:ring-[#D96B4F]/15">
                    <input type="number" min="0.000001" step="any" inputMode="decimal" value={thicknessMm} onChange={(event) => setThicknessMm(event.target.value)} className="h-12 min-w-0 flex-1 rounded-xl bg-transparent px-4 text-sm font-medium text-[#1A1614] outline-none" />
                    <span className="px-4 text-xs font-semibold text-[#6E635D]">mm</span>
                  </span>
                </label>
                <label className="grid gap-2 text-sm font-bold text-[#4A2D1A] sm:col-span-2">
                  Enamel coating build-up, if known
                  <span className="flex items-center rounded-xl border border-[#E3D7C8] bg-white focus-within:border-[#D96B4F] focus-within:ring-2 focus-within:ring-[#D96B4F]/15">
                    <input type="number" min="0.000001" step="any" inputMode="decimal" value={buildUpMm} onChange={(event) => setBuildUpMm(event.target.value)} className="h-12 min-w-0 flex-1 rounded-xl bg-transparent px-4 text-sm font-medium text-[#1A1614] outline-none" />
                    <span className="px-4 text-xs font-semibold text-[#6E635D]">mm per side</span>
                  </span>
                </label>
                <div className="grid gap-2 text-sm font-bold text-[#4A2D1A] sm:col-span-2">
                  Required quantity
                  <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
                    <span className="flex items-center rounded-xl border border-[#E3D7C8] bg-white focus-within:border-[#D96B4F] focus-within:ring-2 focus-within:ring-[#D96B4F]/15">
                      <input type="number" min="0.000001" step="any" inputMode="decimal" value={quantity} onChange={(event) => setQuantity(event.target.value)} className="h-12 min-w-0 flex-1 rounded-xl bg-transparent px-4 text-sm font-medium text-[#1A1614] outline-none" />
                      <span className="px-4 text-xs font-semibold text-[#6E635D]">{quantityUnit}</span>
                    </span>
                    <div className="flex rounded-xl border border-[#E3D7C8] bg-[#FBF7F2] p-1" aria-label="Quantity unit">
                      {([["m", "Metres"], ["km", "Kilometres"], ["kg", "Weight"]] as const).map(([unit, label]) => (
                        <button key={unit} type="button" onClick={() => setQuantityUnit(unit)} aria-pressed={quantityUnit === unit} className={`rounded-lg px-3 text-xs font-bold transition ${quantityUnit === unit ? "bg-[#4A2D1A] text-white" : "text-[#6E635D] hover:text-[#4A2D1A]"}`}>
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              {(widthMm || thicknessMm || quantity || buildUpMm) && !result && (
                <p className="mt-4 text-xs font-semibold text-[#983B23]" role="status">
                  Enter valid positive width, thickness and quantity. Any supplied enamel build-up must also be positive.
                </p>
              )}
              <p className="mt-5 border-t border-[#EDE3D7] pt-4 text-[11px] leading-5 text-[#6E635D]">
                Estimate includes bare conductor mass only. Enamel mass and unverified finished dimensions are not included. Weight and dimensions are preliminary estimates, not guaranteed production values.
              </p>
            </div>
            <aside className="rounded-[18px] border border-[#D8CDBC] bg-white p-5 shadow-[0_12px_36px_rgba(16,42,67,.05)] sm:p-6" aria-labelledby="enamelled-strip-summary-heading">
              <h3 id="enamelled-strip-summary-heading" className="text-lg font-black text-[#4A2D1A]">Live Requirement Summary</h3>
              <div className="mt-4 overflow-hidden rounded-[12px] border border-[#E3D7C8] bg-[#FBF7F2]">
                <StripCrossSection
                  material={material}
                  widthMm={validDimensions ? width : null}
                  thicknessMm={validDimensions ? thickness : null}
                  buildUpMm={validBuildUp}
                />
              </div>
              <dl className="mt-4 divide-y divide-[#EDE3D7]">
                {[
                  ["Product", `${materials[material].label} Enamelled Strip`],
                  ["Conductor material", materials[material].label],
                  ["Bare width", validDimensions ? `${formatNumber(width)} mm` : "—"],
                  ["Bare thickness", validDimensions ? `${formatNumber(thickness)} mm` : "—"],
                  ["Bare cross-sectional area", result ? `${formatNumber(result.areaMm2)} mm²` : "—"],
                  ["Enamel grade", selectedGrade],
                  ["Customer quantity", requestedQuantity],
                  ["Estimated length", requestedLength],
                  ["Estimated bare conductor weight", estimatedBareWeight],
                  ["Finished width × thickness", finishedDimensions],
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4 py-2.5 text-xs">
                    <dt className="text-[#6E635D]">{label}</dt>
                    <dd className="max-w-[62%] text-right font-bold text-[#1A1614]">{value}</dd>
                  </div>
                ))}
              </dl>
              {result && (
                <p className="mt-3 text-xs text-[#6E635D]">
                  Bare conductor rate: {formatNumber(result.bareWeightPerMetreKg * 1000)} g/m. Enamel mass is excluded.
                </p>
              )}
              <p className="mt-3 text-[10px] leading-4 text-[#6E635D]">
                Estimates are for preliminary planning and are not guaranteed product weights.
              </p>
            </aside>
          </div>
        </div>
      </section>

      <section
        id="enamelled-strip-whatsapp"
        className="scroll-mt-20 bg-[#331E11] px-4 py-12 text-white sm:px-6 lg:px-8"
        aria-labelledby="enamelled-strip-whatsapp-heading"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#F5D7CD]">WhatsApp enquiry</p>
            <h2 id="enamelled-strip-whatsapp-heading" className="mt-2 text-2xl font-black leading-tight sm:text-3xl">
              Ready to discuss your Enamelled Strip requirement?
            </h2>
            <p className="mt-3 text-sm leading-6 text-white/75">
              Your selected material, rectangular dimensions, insulation request and estimate will be included in the message.
            </p>
          </div>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 text-sm font-extrabold text-white transition-colors hover:bg-[#1DA851] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#128C4A] sm:w-fit"
          >
            Send Requirement on WhatsApp <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>
    </div>
  );
}

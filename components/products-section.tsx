"use client";

import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  FileSpreadsheet,
  Layers,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import {
  products,
  type ConductorSpecificationRow,
  type ProductEntry,
} from "@/data/products";
import { buildWhatsAppHref } from "@/components/whatsapp-share-button";

const AVAILABLE_ON_REQUEST = "Available on Request";

interface ProductHighlight {
  label: string;
  value: string;
}

interface ProductSpecificationTable {
  columns: string[];
  rows: string[][];
  note?: string;
}

interface ProductTab {
  id: string;
  label: string;
  category: string;
  heading: string;
  description: string;
  features: string[];
  highlights: ProductHighlight[];
  table: ProductSpecificationTable;
  applications: { title: string; description: string }[];
  manufacturingProcess?: string[];
  enquiryProduct: string;
}

function getProduct(slug: string): ProductEntry {
  const product = products.find((entry) => entry.routeSlug === slug);
  if (!product) {
    throw new Error(`Missing product catalogue data for "${slug}".`);
  }
  return product;
}

function getRequiredSpecification(product: ProductEntry, label: string): string {
  const specification = product.details.specifications.find(
    (entry) => entry.label.toLowerCase() === label.toLowerCase(),
  );
  if (!specification) {
    throw new Error(`Missing ${label} for ${product.name}.`);
  }
  return specification.value;
}

function getConductorRows(product: ProductEntry): ConductorSpecificationRow[] {
  const rows = product.details.conductorSpecificationTable;
  if (!rows?.length) {
    throw new Error(`Missing conductor catalogue rows for ${product.name}.`);
  }
  return rows;
}

const pscSpecifications = [
  {
    length: "8.0 Meters",
    workingLoad: "140 kg / 200 kg",
    ultimateLoad: "350 kg / 500 kg",
    topDimension: "105 x 90 mm",
    bottomDimension: "290 x 105 mm",
    plantingDepth: "1.50 Meters",
    application: "LT Overhead Lines, Rural Distribution & Street Lighting",
  },
  {
    length: "9.0 Meters",
    workingLoad: "200 kg / 300 kg",
    ultimateLoad: "500 kg / 750 kg",
    topDimension: "120 x 95 mm",
    bottomDimension: "320 x 120 mm",
    plantingDepth: "1.50 Meters",
    application: "11 kV High Tension Feeders & Urban Grid Substations",
  },
  {
    length: "9.5 Meters",
    workingLoad: "300 kg / 400 kg",
    ultimateLoad: "750 kg / 1000 kg",
    topDimension: "140 x 105 mm",
    bottomDimension: "340 x 140 mm",
    plantingDepth: "1.60 Meters",
    application: "Heavy-Gauge 11 kV & 33 kV Distribution Corridors",
  },
  {
    length: "11.0 Meters",
    workingLoad: "350 kg / 400 kg",
    ultimateLoad: "875 kg / 1000 kg",
    topDimension: "150 x 120 mm",
    bottomDimension: "390 x 150 mm",
    plantingDepth: "1.80 Meters",
    application: "33 kV Sub-Transmission Lines & River/Roadway Crossing",
  },
  {
    length: "13.0 Meters",
    workingLoad: "400 kg / 500 kg",
    ultimateLoad: "1000 kg / 1250 kg",
    topDimension: "165 x 135 mm",
    bottomDimension: "440 x 165 mm",
    plantingDepth: "2.00 Meters",
    application: "High-Clearance 33 kV Lines, Railway Electrification",
  },
];

const pscTab: ProductTab = {
  id: "psc-poles",
  label: "PSC Poles",
  category: "PSC Pole Infrastructure",
  heading: "Pre-Stressed Concrete (PSC) Poles",
  description:
    "Clamshell's PSC poles are manufactured by pre-tensioning high-tensile steel wire tendons inside heavy steel moulds, followed by the controlled pouring of high-density M42-M50 concrete mix. The compressive stress induced into the concrete counteracts external tension induced by gale wind loads and cable pull, preventing cracks and deflections.",
  features: [
    "Immune to rust, termites, atmospheric rot & fire",
    "Factor of Safety 2.5 on Ultimate Transverse Load",
    "High-grade M50 concrete with low water-cement ratio",
    "Full grounding earthing terminal embedded internally",
    "Available with customized cross-arm fixing holes",
    "Certified under IS:1678 & REC specifications",
  ],
  highlights: [
    { label: "IS Code Reference", value: "IS 1678 : 1998" },
    { label: "High Tensile Wire", value: "4.00mm Dia (IS 1785 Part-I)" },
    { label: "UTS of Prestress Wire", value: "1750 N/mm²" },
    { label: "Earthing Wire", value: "4mm GI Wire Continuous" },
    { label: "Design Service Life", value: "50+ Years" },
  ],
  table: {
    columns: [
      "Length",
      "Working Load",
      "Ultimate Load",
      "Top Dimension",
      "Bottom Dimension",
      "Planting Depth",
      "Primary Application",
    ],
    rows: pscSpecifications.map((specification) => [
      specification.length,
      specification.workingLoad,
      specification.ultimateLoad,
      specification.topDimension,
      specification.bottomDimension,
      specification.plantingDepth,
      specification.application,
    ]),
  },
  applications: pscSpecifications.map((specification) => ({
    title: specification.application,
    description: "",
  })),
  enquiryProduct: "PSC Poles",
};

const railProducts = products.filter((product) =>
  product.routeSlug.endsWith("-rail-pole"),
);
const railApplications = getProduct("13m-60kgm-rail-pole").details.applications;
const railTab: ProductTab = {
  id: "rail-poles",
  label: "Rail Poles",
  category: "Rail Poles",
  heading: "Prestressed Concrete Rail Poles",
  description:
    "The current Rail Pole catalogue lists 11 m and 13 m variants by weight per metre. Product dimensions, working load and design capacity are not provided in the project data and should be confirmed for the specific requirement.",
  features: [
    "Four listed catalogue variants across two lengths and section weights",
    "Length and weight per metre are the available listed specifications",
    "Project-specific technical review before quotation",
    "Custom requirements can be submitted through the enquiry form",
  ],
  highlights: [
    { label: "Listed lengths", value: "11 m and 13 m" },
    { label: "Listed weight per metre", value: "52 kg/m and 60 kg/m" },
    { label: "Dimensions", value: AVAILABLE_ON_REQUEST },
    { label: "Working load / design capacity", value: AVAILABLE_ON_REQUEST },
    { label: "Material", value: AVAILABLE_ON_REQUEST },
  ],
  table: {
    columns: ["Product Type", "Length", "Weight per metre", "Application"],
    rows: railProducts.map((product) => [
      product.name,
      getRequiredSpecification(product, "Length"),
      getRequiredSpecification(product, "Weight per metre"),
      railApplications[0]?.description || railApplications[0]?.title || AVAILABLE_ON_REQUEST,
    ]),
    note:
      "Only length and weight per metre are listed in the project data. Dimensions, load capacity and material are not specified.",
  },
  applications: railApplications,
  enquiryProduct: "Rail Poles",
};

function getWireProduct(slug: string): ProductEntry {
  return getProduct(slug);
}

function createWireTab(
  slug: string,
  id: string,
  label: string,
  highlights: ProductHighlight[],
  columns: string[],
  rows: string[][],
  note?: string,
): ProductTab {
  const product = getWireProduct(slug);
  return {
    id,
    label,
    category: `Wire & Cable · ${product.details.projectStatus ?? "Proposed Product"}`,
    heading: product.name,
    description: product.details.introduction,
    features: product.details.features,
    highlights,
    table: {
      columns,
      rows,
      note:
        note ??
        "This category is marked as a proposed product in the project data. Final sizes and ratings require factory confirmation.",
    },
    applications: product.details.applications,
    manufacturingProcess: product.details.manufacturingProcess,
    enquiryProduct: product.name,
  };
}

const abCable = getWireProduct("ab-cable");
const abCableRange =
  abCable.details.specifications.find((specification) =>
    specification.label.toLowerCase().includes("range"),
  )?.value ?? AVAILABLE_ON_REQUEST;
const applicationText = (product: ProductEntry) =>
  product.details.applications.map((application) => application.title).join(" ");

const abCableTab = createWireTab(
  "ab-cable",
  "ab-cable",
  "AB Cable",
  [
    { label: "Phase conductor", value: "Aluminium" },
    { label: "Phase insulation", value: "XLPE" },
    { label: "Messenger", value: "Bare aluminium-alloy" },
    { label: "Cable construction", value: "Insulated cores twisted around the messenger" },
  ],
  [
    "Product Type",
    "Number of Cores",
    "Conductor Material",
    "Cross-sectional Area",
    "Phase Insulation",
    "Messenger Material",
    "Application",
  ],
  [[
    "Aerial Bunched Cable",
    AVAILABLE_ON_REQUEST,
    "Aluminium",
    `${abCableRange} (project-listed; confirm configuration)`,
    "XLPE",
    "Bare aluminium-alloy",
    applicationText(abCable),
  ]],
);

const conductor = getWireProduct("conductor");
const conductorApplications = applicationText(conductor);
const conductorNote =
  "The existing project table is presented as reference data only: this product category is proposed and all configuration values require factory confirmation. The Squirrel breaking-load entry is excluded because the project data flags it for confirmation.";
const conductorTab = createWireTab(
  "conductor",
  "conductor",
  "Conductor",
  [
    { label: "Conductor", value: "Aluminium alloy" },
    { label: "Reinforcing core", value: "Galvanised steel wire" },
    { label: "Stranding", value: "Concentric layers; adjacent layers laid in opposite directions" },
    { label: "Core protection", value: "Greasing if required for coastal or polluted areas" },
  ],
  [
    "Conductor Type",
    "Aluminium Alloy Specification",
    "Steel Core",
    "Number of Strands",
    "Cross-sectional Area",
    "Overall Diameter",
    "Application",
  ],
  getConductorRows(conductor).map((row) => [
    row.conductor,
    AVAILABLE_ON_REQUEST,
    "Galvanised steel",
    `${row.aluminiumStrands} aluminium + ${row.steelStrands} steel`,
    `${row.nominalArea} mm²`,
    `${row.overallDiameter} mm`,
    conductorApplications,
  ]),
  conductorNote,
);

const enamelledFlatWire = getWireProduct("enamelled-flat-wire");
const enamelledFlatWireTab = createWireTab(
  "enamelled-flat-wire",
  "enamelled-flat-wire",
  "Enamelled Flat Wire",
  [
    { label: "Conductor", value: "Copper / aluminium" },
    { label: "Section", value: "Rectangular, with rounded corners" },
    { label: "Insulation", value: "Enamel varnish applied in multiple passes" },
    { label: "Manufacture", value: "Rolled, annealed and oven-cured" },
  ],
  [
    "Conductor Material",
    "Cross-sectional Width",
    "Thickness",
    "Corner Radius",
    "Enamel Insulation",
    "Thermal Class",
    "Application",
  ],
  [[
    "Copper / aluminium",
    AVAILABLE_ON_REQUEST,
    AVAILABLE_ON_REQUEST,
    AVAILABLE_ON_REQUEST,
    "Enamel coating; exact system Available on Request",
    AVAILABLE_ON_REQUEST,
    applicationText(enamelledFlatWire),
  ]],
);

const dpcStrip = getWireProduct("dpc-strip");
const dpcStripTab = createWireTab(
  "dpc-strip",
  "dpc-strip",
  "DPC Strip",
  [
    { label: "Conductor", value: "Copper / aluminium" },
    { label: "Section", value: "Flat strip" },
    { label: "Insulation", value: "Two overlapping paper layers" },
    { label: "In-service detail", value: "Paper is impregnated with transformer oil" },
  ],
  [
    "Conductor Material",
    "Strip Width",
    "Strip Thickness",
    "Paper Insulation Layers",
    "Paper Type",
    "Application",
  ],
  [[
    "Copper / aluminium",
    AVAILABLE_ON_REQUEST,
    AVAILABLE_ON_REQUEST,
    "Two layers",
    "Special insulating paper; exact type Available on Request",
    applicationText(dpcStrip),
  ]],
);

const superEnamelledWire = getWireProduct("super-enamelled-wire");
const superEnamelledWireTab = createWireTab(
  "super-enamelled-wire",
  "super-enamelled-wire",
  "Super Enamelled Wire",
  [
    { label: "Conductor", value: "Copper / aluminium" },
    { label: "Construction", value: "Fine round wire" },
    { label: "Insulation", value: "Thin, smooth and uniform enamel film" },
    { label: "Enamel examples", value: "Polyester or polyester-imide; exact type Available on Request" },
  ],
  [
    "Conductor Material",
    "Wire Diameter",
    "Enamel Type",
    "Insulation Thickness",
    "Thermal Class",
    "Application",
  ],
  [[
    "Copper / aluminium",
    AVAILABLE_ON_REQUEST,
    "Heat-resistant enamel; exact type Available on Request",
    AVAILABLE_ON_REQUEST,
    AVAILABLE_ON_REQUEST,
    applicationText(superEnamelledWire),
  ]],
);

const dpcWire = getWireProduct("dpc-wire");
const dpcWireTab = createWireTab(
  "dpc-wire",
  "dpc-wire",
  "DPC Wire",
  [
    { label: "Conductor", value: "Copper / aluminium" },
    { label: "Section", value: "Round wire" },
    { label: "Insulation", value: "Two overlapping electrical-grade paper layers" },
    { label: "In-service detail", value: "Used in windings immersed in insulating oil" },
  ],
  [
    "Conductor Material",
    "Wire Diameter",
    "Paper Insulation Layers",
    "Paper Type",
    "Application",
  ],
  [[
    "Copper / aluminium",
    AVAILABLE_ON_REQUEST,
    "Two layers",
    "Electrical-grade paper; exact type Available on Request",
    applicationText(dpcWire),
  ]],
);

const productTabs: ProductTab[] = [
  pscTab,
  railTab,
  abCableTab,
  conductorTab,
  enamelledFlatWireTab,
  dpcStripTab,
  superEnamelledWireTab,
  dpcWireTab,
];

const tabIcons = [Zap, Layers, Cpu, ShieldCheck, Sparkles, Layers, ShieldCheck, Sparkles];

function ProductHighlights({ items }: { items: ProductHighlight[] }) {
  return (
    <aside className="rounded-2xl border border-[#E3D7C8] bg-[#FAF7F2] p-5 sm:p-6">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#785135]">
        <FileSpreadsheet className="h-4 w-4 text-[#D96B4F]" aria-hidden="true" />
        <h4>Technical Highlights</h4>
      </div>
      <dl className="mt-4 space-y-2.5">
        {items.map((item) => (
          <div
            key={item.label}
            className="grid grid-cols-1 gap-1 border-b border-[#E3D7C8] py-2 last:border-b-0 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] sm:gap-3"
          >
            <dt className="text-xs text-[#6E635D]">{item.label}</dt>
            <dd className="text-xs font-bold leading-relaxed text-[#1A1614] sm:text-right">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}

export function ProductsSection() {
  const [activeTab, setActiveTab] = useState(productTabs[0]);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const enquiryHref = buildWhatsAppHref([
    "Hello, I would like to request a quotation.",
    `Selected product category: ${activeTab.label}`,
    `Product: ${activeTab.enquiryProduct}`,
    "Please share pricing and availability.",
  ].join("\n"));

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number,
  ) => {
    let nextIndex: number | undefined;
    if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % productTabs.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + productTabs.length) % productTabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = productTabs.length - 1;
    }

    if (nextIndex === undefined) return;
    event.preventDefault();
    setActiveTab(productTabs[nextIndex]);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      id="products"
      className="w-full scroll-mt-16 border-b border-[#E3D7C8] bg-[#FBF7F2] py-20 sm:py-28"
    >
      <style>{`
        @keyframes catalogueTabFade {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FEF4F0] px-3.5 py-1 text-xs font-bold text-[#D96B4F]">
              <span>CLAMSHELL PRODUCT PORTFOLIO</span>
            </div>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-[#1A1614] sm:text-4xl md:text-5xl">
              Poles, Conductors &amp; Winding Materials
            </h2>
            <p className="mt-3 text-sm text-[#573A29] sm:text-base">
              Explore utility and rail poles alongside overhead conductors,
              cables and transformer or motor winding materials. Specifications
              not confirmed in the catalogue are marked Available on Request.
            </p>
          </div>
          <Link
            href="#quote-tool"
            className="inline-flex min-h-12 items-center gap-2 self-start rounded-full bg-[#785135] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#573A29] md:self-auto"
          >
            <span>Launch Pole Configurator</span>
            <ArrowRight className="h-4 w-4 text-[#D96B4F]" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-6 md:hidden">
          <label
            htmlFor="mobile-product-select"
            className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#785135]"
          >
            Select a product
          </label>
          <select
            id="mobile-product-select"
            value={activeTab.id}
            onChange={(event) => {
              const selectedTab = productTabs.find(
                (tab) => tab.id === event.currentTarget.value,
              );
              if (selectedTab) setActiveTab(selectedTab);
            }}
            className="min-h-12 w-full rounded-xl border border-[#E3D7C8] bg-white px-4 py-3 text-sm font-bold text-[#573A29] shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96B4F]"
          >
            {productTabs.map((tab) => (
              <option key={tab.id} value={tab.id}>
                {tab.label}
              </option>
            ))}
          </select>
        </div>

        <div
          role="tablist"
          aria-label="Clamshell products"
          className="mt-6 hidden grid-cols-4 gap-x-3 gap-y-7 overflow-visible px-1 pt-6 pb-2 md:grid xl:grid-cols-8"
        >
          {productTabs.map((tab, index) => {
            const Icon = tabIcons[index];
            const isCurrent = activeTab.id === tab.id;
            return (
              <button
                key={tab.id}
                id={`product-tab-${tab.id}`}
                type="button"
                role="tab"
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                aria-selected={isCurrent}
                aria-controls={`product-panel-${tab.id}`}
                tabIndex={isCurrent ? 0 : -1}
                onClick={() => setActiveTab(tab)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={`relative flex h-[84px] w-full min-w-0 flex-col items-center justify-end rounded-2xl border px-2 pt-7 pb-3 text-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96B4F] ${
                  isCurrent
                    ? "border-[#D96B4F] bg-[#FEF4F0] text-[#D96B4F] shadow-sm"
                    : "border-[#E3D7C8] bg-white text-[#1A1614] hover:border-[#D6B6A8] hover:bg-[#FFFCFA]"
                }`}
              >
                <span
                  className={`absolute top-[-22px] left-1/2 z-10 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full border-4 border-white shadow-sm transition-colors ${
                    isCurrent ? "bg-[#D96B4F]" : "bg-[#F5EDE6]"
                  }`}
                >
                  <Icon
                    className={`h-5 w-5 ${isCurrent ? "text-white" : "text-[#785135]"}`}
                    aria-hidden="true"
                  />
                </span>
                <span className="flex h-8 w-full items-center justify-center text-center text-xs font-bold leading-tight">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>

        <div
          key={activeTab.id}
          id={`product-panel-${activeTab.id}`}
          role="tabpanel"
          aria-labelledby={`product-tab-${activeTab.id}`}
          tabIndex={0}
          className="mt-6 space-y-8 rounded-3xl border border-[#E3D7C8] bg-white p-5 shadow-sm sm:p-8 lg:p-10"
          style={{ animation: "catalogueTabFade 240ms ease-out" }}
        >
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <span className="text-xs font-bold uppercase tracking-wider text-[#D96B4F]">
                {activeTab.category}
              </span>
              <h3 className="text-2xl font-extrabold text-[#1A1614] sm:text-3xl">
                {activeTab.heading}
              </h3>
              <p className="text-sm leading-relaxed text-[#4A2D1A] sm:text-base">
                {activeTab.description}
              </p>

              <ul className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
                {activeTab.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#D96B4F]"
                      aria-hidden="true"
                    />
                    <span className="text-xs leading-relaxed text-[#4A2D1A] sm:text-sm">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4 lg:col-span-5">
              <ProductHighlights items={activeTab.highlights} />
              <a
                href={enquiryHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#D96B4F] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#C4573B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#785135] focus-visible:ring-offset-2"
              >
                <span>Request Quotation for {activeTab.label}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

"use client";

import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Cog,
  Droplets,
  Factory,
  Flame,
  Gauge,
  Layers,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface ManufacturingStage {
  name: string;
  description: string;
  icon: LucideIcon;
}

interface ManufacturingProduct {
  id: string;
  name: string;
  status: string;
  introduction: string;
  stages: ManufacturingStage[];
  qualityChecks: string[];
  qualitySummary?: string;
  showQualitySection?: boolean;
}

const pscStages: ManufacturingStage[] = [
  {
    name: "Mould Preparation & Formwork Calibration",
    icon: Cog,
    description:
      "Heavy-duty CNC steel moulds are thoroughly inspected, aligned with laser precision, and coated with biodegradable mould release agent to ensure mirror-smooth demoulding without surface pitting or micro-spalling.",
  },
  {
    name: "HT Wire Layout & Hydraulic Pre-Tensioning",
    icon: Gauge,
    description:
      "High-tensile steel wires (IS 1785, 4mm dia, 1750 MPa) are laced through precision guide plates and tensioned simultaneously using multi-jack hydraulic pullers up to 75-80% of their ultimate tensile strength.",
  },
  {
    name: "Automated Computerized Concrete Batching",
    icon: Factory,
    description:
      "Our automated batching plants weigh crushed basalt aggregate, graded sand, micro-silica, and high-strength 53 Grade OPC cement with electronic load cells to guarantee a perfectly balanced low-water/cement ratio M50 mix.",
  },
  {
    name: "High-Frequency Compaction & Air Elimination",
    icon: Layers,
    description:
      "As the concrete enters the moulds, high-frequency external bed vibrators and needle vibrators consolidate the mix, forcing all trapped air to the surface and achieving ultimate molecular packing density.",
  },
  {
    name: "Accelerated Steam & Hydrothermal Curing",
    icon: Flame,
    description:
      "Moulds are enclosed in thermal curing hoods where saturated steam is gradually introduced under regulated heating ramps. This accelerates hydration, enabling concrete to achieve 70% compressive strength in just 8 hours.",
  },
  {
    name: "De-Tensioning & 28-Day Curing Ponds",
    icon: Droplets,
    description:
      "Pre-stressing hydraulic jacks slowly release tendon tension, smoothly transferring immense compressive force into the concrete core. Demoulded poles are marked with unique serial QR codes and transferred to water curing ponds.",
  },
];

const pscQualityChecks = [
  "Mould preparation: Laser-straight mould alignment to ±1mm tolerance; dual-locking mechanical pins preventing slurry leakage; eco-friendly vegetable-based mould release oil.",
  "Pre-tensioning: Digital load cell monitoring of wire tension force; automatic slippage lock-off wedge grips; continuous 4mm GI earthing wire laid parallel.",
  "Concrete batching: Computer-controlled pan mixers with moisture sensors; zero manual batching error with computerized telemetry; polycarboxylate-based superplasticizer for void-free flow.",
  "Compaction: 3,000 to 4,500 VPM vibration frequency; complete encasement of prestressing tendons; near-zero capillary permeability in hardened matrix.",
  "Steam curing: Computerized temperature gradient monitoring; prevents thermal shock and shrinkage cracking; enables swift same-day demoulding without micro-stress.",
  "De-tensioning and curing: Controlled slow-release de-tensioning prevents shock; complete 28-day water pond submersion curing; QR code tracking of batch, date, plant, and load rating.",
];

const manufacturingProducts: ManufacturingProduct[] = [
  {
    id: "psc-poles",
    name: "PSC Poles",
    status: "Existing PSC Pole process information",
    introduction:
      "The existing PSC Pole process information covers mould preparation, prestressing, concrete batching, compaction, curing and pole release.",
    stages: pscStages,
    qualityChecks: pscQualityChecks,
    qualitySummary:
      "Mould, tensioning, batching, compaction and curing controls documented.",
    showQualitySection: false,
  },
  {
    id: "ab-cable",
    name: "AB Cable",
    status: "Proposed product workflow",
    introduction:
      "The supplied workflow describes aluminium phase cores insulated with XLPE and twisted around a bare aluminium-alloy messenger conductor.",
    stages: [
      {
        name: "Wire Drawing",
        description:
          "Aluminium rod is drawn through a series of dies to the required conductor wire diameter.",
        icon: Cog,
      },
      {
        name: "Stranding and Compacting",
        description:
          "Drawn wires are stranded together and compacted into round cores of the specified cross-section.",
        icon: Layers,
      },
      {
        name: "Insulation",
        description:
          "XLPE insulation is extruded over each phase core and cured to withstand heat, sunlight and weather.",
        icon: Flame,
      },
      {
        name: "Messenger Preparation",
        description:
          "A bare aluminium-alloy conductor is stranded to act as the supporting messenger and neutral.",
        icon: Factory,
      },
      {
        name: "Bunching",
        description:
          "The insulated phase cores are twisted around the messenger in a fixed lay length.",
        icon: Sparkles,
      },
      {
        name: "Testing and Dispatch",
        description:
          "The cable is tested for conductor resistance, insulation thickness and voltage withstand, then wound on drums.",
        icon: Gauge,
      },
    ],
    qualityChecks: [
      "Conductor resistance",
      "Insulation thickness",
      "Voltage withstand",
    ],
  },
  {
    id: "conductor",
    name: "Conductor",
    status: "Proposed product workflow",
    introduction:
      "The supplied workflow describes aluminium-alloy wires stranded in concentric layers around a galvanised, zinc-coated steel core.",
    stages: [
      {
        name: "Wire Drawing",
        description:
          "Aluminium alloy rod is drawn through dies to the required wire size.",
        icon: Cog,
      },
      {
        name: "Steel Core Preparation",
        description:
          "Galvanised zinc-coated steel wire is prepared for the centre core to resist rust.",
        icon: Factory,
      },
      {
        name: "Stranding",
        description:
          "Alloy wires are stranded in concentric layers over the steel core, with each layer laid in the opposite direction to the one below.",
        icon: Layers,
      },
      {
        name: "Greasing (If Required)",
        description:
          "The core can be greased for additional protection in coastal or polluted areas.",
        icon: Droplets,
      },
      {
        name: "Testing",
        description:
          "Tensile strength, elongation, wire diameter, lay length and electrical resistance are tested.",
        icon: Gauge,
      },
      {
        name: "Drumming and Dispatch",
        description:
          "The finished conductor is wound on drums for transport and installation.",
        icon: ArrowRight,
      },
    ],
    qualityChecks: [
      "Tensile strength",
      "Elongation",
      "Wire diameter",
      "Lay length",
      "Electrical resistance",
    ],
  },
  {
    id: "enamelled-flat-wire",
    name: "Enamelled Flat Wire",
    status: "Proposed product workflow",
    introduction:
      "The supplied workflow covers drawing and rolling a flat rectangular conductor, applying enamel insulation, curing, testing and spooling.",
    stages: [
      {
        name: "Drawing and Rolling",
        description:
          "Conductor rod is drawn and rolled into the required flat rectangular width and thickness, with rounded corners.",
        icon: Cog,
      },
      {
        name: "Annealing",
        description:
          "The strip is heat-treated to improve softness and flexibility.",
        icon: Flame,
      },
      {
        name: "Enamel Coating",
        description:
          "Enamel varnish is applied in several thin passes to build up the specified film thickness.",
        icon: Droplets,
      },
      {
        name: "Oven Curing",
        description:
          "Each layer passes through a hot oven to cure into a smooth, hard film.",
        icon: Flame,
      },
      {
        name: "Testing",
        description:
          "Dimensions, enamel thickness, continuity, flexibility, adhesion and breakdown voltage are checked.",
        icon: Gauge,
      },
      {
        name: "Spooling",
        description: "Approved wire is wound on spools for supply.",
        icon: Factory,
      },
    ],
    qualityChecks: [
      "Dimensions",
      "Enamel thickness",
      "Continuity",
      "Flexibility",
      "Adhesion",
      "Breakdown voltage",
    ],
  },
  {
    id: "dpc-strip",
    name: "DPC Strip",
    status: "Proposed product workflow",
    introduction:
      "The supplied workflow describes copper or aluminium strip preparation, annealing and cleaning, double-paper covering, quality inspection and drumming.",
    stages: [
      {
        name: "Drawing and Rolling",
        description:
          "Copper/aluminium rod is drawn and rolled into a flat strip of the required width and thickness.",
        icon: Cog,
      },
      {
        name: "Annealing and Cleaning",
        description:
          "The strip is annealed for softness and cleaned so paper wraps evenly.",
        icon: Flame,
      },
      {
        name: "Paper Covering",
        description:
          "Two layers of insulating paper tape are wrapped over the strip, with each layer overlapping the previous one.",
        icon: Layers,
      },
      {
        name: "Quality Check",
        description:
          "Strip size, paper thickness, covering tightness and insulation quality are inspected.",
        icon: Gauge,
      },
      {
        name: "Drumming",
        description:
          "Approved strip is wound on drums for supply to transformer manufacturers.",
        icon: Factory,
      },
    ],
    qualityChecks: [
      "Strip size",
      "Paper thickness",
      "Covering tightness",
      "Insulation quality",
    ],
  },
  {
    id: "super-enamelled-wire",
    name: "Super Enamelled Wire",
    status: "Proposed product workflow",
    introduction:
      "The supplied workflow describes drawing and annealing fine copper or aluminium wire, applying super enamel, curing, testing and spooling.",
    stages: [
      {
        name: "Wire Drawing",
        description:
          "Copper/aluminium rod is drawn through diamond or carbide dies to the required fine round wire size.",
        icon: Cog,
      },
      {
        name: "Annealing",
        description:
          "Wire is annealed in a controlled atmosphere so it becomes soft, ductile and bright.",
        icon: Flame,
      },
      {
        name: "Enamel Coating",
        description:
          "Super enamel varnish is applied in several thin passes for an even film.",
        icon: Droplets,
      },
      {
        name: "Oven Curing",
        description:
          "Each coat is baked in an enamelling oven to create a smooth, tough film.",
        icon: Flame,
      },
      {
        name: "Testing",
        description:
          "Conductor diameter, film thickness, pinholes, elongation, adhesion and breakdown voltage are tested.",
        icon: Gauge,
      },
      {
        name: "Spooling",
        description:
          "Approved wire is wound on spools in a neat layered pattern.",
        icon: Factory,
      },
    ],
    qualityChecks: [
      "Conductor diameter",
      "Film thickness",
      "Pinholes",
      "Elongation",
      "Adhesion",
      "Breakdown voltage",
    ],
  },
  {
    id: "dpc-wire",
    name: "DPC Wire",
    status: "Proposed product workflow",
    introduction:
      "The supplied workflow describes round copper or aluminium wire preparation, annealing, double-paper covering, inspection and spooling.",
    stages: [
      {
        name: "Wire Drawing",
        description:
          "Copper/aluminium rod is drawn to the required round wire size through a series of dies.",
        icon: Cog,
      },
      {
        name: "Annealing",
        description:
          "Wire is annealed to soften it so it can be wound into coils without cracking.",
        icon: Flame,
      },
      {
        name: "Paper Covering",
        description:
          "Two layers of insulating paper tape are wrapped around the wire, with overlapping layers to leave no bare spots.",
        icon: Layers,
      },
      {
        name: "Inspection",
        description:
          "Wire size, paper covering thickness and tightness of the wrap are checked.",
        icon: Gauge,
      },
      {
        name: "Spooling",
        description:
          "Approved wire is wound on spools for supply to transformer and coil manufacturers.",
        icon: Factory,
      },
    ],
    qualityChecks: [
      "Wire size",
      "Paper covering thickness",
      "Tightness of the wrap",
    ],
  },
];

const productIcons: LucideIcon[] = [Factory, Layers, Gauge, Layers, Droplets, Flame, Sparkles];

export function OperationsSection() {
  const [activeProductIndex, setActiveProductIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeProduct = manufacturingProducts[activeProductIndex];
  const statusLabel =
    activeProduct.status === "Proposed product workflow"
      ? "Proposed workflow - not confirmed in-house"
      : activeProduct.status;

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number,
  ) => {
    let nextIndex: number | undefined;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (currentIndex + 1) % manufacturingProducts.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex =
        (currentIndex - 1 + manufacturingProducts.length) %
        manufacturingProducts.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = manufacturingProducts.length - 1;
    }

    if (nextIndex === undefined) return;
    event.preventDefault();
    setActiveProductIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      id="operations"
      className="w-full scroll-mt-16 border-b border-[#E3D7C8] bg-[#FFFDFB] py-6 sm:py-8"
    >
      <style>{"@keyframes manufacturingProductFade{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:translateY(0)}}"}</style>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="max-w-5xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#FEF4F0] px-3.5 py-1 text-xs font-bold text-[#D96B4F]">
            <span>MANUFACTURING INFRASTRUCTURE</span>
          </div>
          <h2 className="mt-2 text-3xl font-extrabold leading-tight tracking-tight text-[#1A1614] sm:text-4xl">
            Product-Wise Manufacturing Processes
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#573A29]">
            Existing PSC Pole stages and proposed wire product workflows.
          </p>
        </header>

        <div className="mt-4 md:hidden">
          <label
            htmlFor="mobile-manufacturing-product"
            className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#785135]"
          >
            Manufacturing product
          </label>
          <select
            id="mobile-manufacturing-product"
            value={activeProductIndex}
            onChange={(event) =>
              setActiveProductIndex(Number(event.currentTarget.value))
            }
            className="min-h-12 w-full rounded-xl border border-[#E3D7C8] bg-white px-4 py-3 text-sm font-bold text-[#573A29] shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96B4F]"
          >
            {manufacturingProducts.map((product, index) => (
              <option key={product.id} value={index}>
                {product.name}
              </option>
            ))}
          </select>
        </div>

        <div
          role="tablist"
          aria-label="Select a product manufacturing process"
          className="mt-6 hidden grid-cols-4 gap-x-3 gap-y-7 overflow-visible px-1 pt-6 pb-2 md:grid xl:grid-cols-7"
        >
          {manufacturingProducts.map((product, index) => {
            const Icon = productIcons[index];
            const isSelected = activeProductIndex === index;
            return (
              <button
                key={product.id}
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                id={"manufacturing-tab-" + product.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={"manufacturing-panel-" + product.id}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveProductIndex(index)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={`relative flex h-[84px] w-full min-w-0 flex-col items-center justify-end rounded-2xl border px-2 pt-7 pb-3 text-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96B4F] ${
                  isSelected
                    ? "border-[#D96B4F] bg-[#FEF4F0] text-[#D96B4F] shadow-sm"
                    : "border-[#E3D7C8] bg-white text-[#1A1614] hover:border-[#D6B6A8] hover:bg-[#FFFCFA]"
                }`}
              >
                <span
                  className={`absolute top-[-22px] left-1/2 z-10 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full border-4 border-white shadow-sm transition-colors ${
                    isSelected ? "bg-[#D96B4F]" : "bg-[#F5EDE6]"
                  }`}
                >
                  <Icon
                    className={"h-5 w-5 " + (isSelected ? "text-white" : "text-[#785135]")}
                    aria-hidden="true"
                  />
                </span>
                <span className="flex h-8 w-full items-center justify-center text-center text-xs font-bold leading-tight">
                  {product.name}
                </span>
              </button>
            );
          })}
        </div>

        <div
          key={activeProduct.id}
          id={"manufacturing-panel-" + activeProduct.id}
          role="tabpanel"
          aria-labelledby={"manufacturing-tab-" + activeProduct.id}
          tabIndex={0}
          className="mt-4 min-w-0"
          style={{ animation: "manufacturingProductFade 220ms ease-out" }}
        >
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#D96B4F]">
                  Process Overview
                </span>
                <span className="rounded-full border border-[#E3D7C8] bg-white px-2.5 py-1 text-[10px] font-semibold text-[#785135]">
                  {statusLabel}
                </span>
              </div>
              <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="text-2xl font-extrabold leading-tight text-[#1A1614] sm:text-3xl">
                  {activeProduct.name}
                </h3>
                <p className="text-sm font-bold text-[#785135]">
                Manufacturing Process
                </p>
              </div>
              <p className="mt-1 max-w-4xl text-sm leading-relaxed text-[#573A29]">
                {activeProduct.introduction}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-3 self-start rounded-2xl border border-[#E3D7C8] bg-white px-4 py-2.5 sm:self-auto">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FEF4F0] text-sm font-black text-[#D96B4F]">
                {String(activeProduct.stages.length).padStart(2, "0")}
              </div>
              <div>
                <p className="text-xs font-bold text-[#1A1614]">Manufacturing Stages</p>
                <p className="text-[10px] text-[#6E635D]">
                  {activeProduct.stages.length === 0 ? "No stages documented" : "Documented workflow"}
                </p>
              </div>
            </div>
          </div>

          {activeProduct.stages.length > 0 ? (
            <div
              id="manufacturing-stage-grid"
              className="mt-4 grid auto-rows-fr grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3"
            >
              {activeProduct.stages.map((stage, index) => {
                const Icon = stage.icon;
                const stageNumber = String(index + 1).padStart(2, "0");
                const progress = ((index + 1) / activeProduct.stages.length) * 100;
                return (
                  <article
                    key={stage.name}
                    className="group flex h-full flex-col rounded-2xl border border-[#E3D7C8] bg-white p-3 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D6B6A8] hover:shadow-md"
                  >
                    <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
                      <span className="text-2xl font-black leading-none tracking-tight text-[#E8D9D0]">
                        {stageNumber}
                      </span>
                      <h4 className="text-sm font-extrabold leading-snug text-[#1A1614] sm:text-base">
                        {stage.name}
                      </h4>
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FEF4F0] text-[#D96B4F] transition-colors group-hover:bg-[#D96B4F] group-hover:text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </div>
                    <p className="mt-2 flex-1 text-sm leading-5 text-[#573A29]">
                      {stage.description}
                    </p>
                    <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#F0E7DF] pt-2">
                      <span className="text-[9px] font-bold uppercase tracking-wider text-[#785135]">
                        Step {stageNumber} of {String(activeProduct.stages.length).padStart(2, "0")}
                      </span>
                      <div
                        className="h-1 w-16 overflow-hidden rounded-full bg-[#F0E7DF]"
                        aria-label={"Process progress " + Math.round(progress) + "%"}
                      >
                        <div
                          className="h-full rounded-full bg-[#D96B4F]"
                          style={{ width: String(progress) + "%" }}
                        />
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="mt-4 rounded-2xl border border-dashed border-[#C8B4A2] bg-white px-5 py-4 text-sm leading-relaxed text-[#573A29]">
              No manufacturing stages or product-specific quality checks are
              documented. Confirm these details before publishing a workflow.
            </div>
          )}

          {activeProduct.showQualitySection !== false && (
            <section className="mt-3 rounded-2xl border border-[#E3D7C8] bg-[#FAF7F2] px-4 py-3 sm:px-5">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D96B4F]" aria-hidden="true" />
                <h4 className="text-sm font-extrabold text-[#1A1614]">
                  Quality Assurance &amp; Control
                </h4>
              </div>
              {activeProduct.qualitySummary ? (
                <details className="mt-2">
                  <summary className="flex cursor-pointer flex-wrap items-center justify-between gap-2 rounded-xl bg-white px-3 py-2 text-xs font-semibold leading-relaxed text-[#573A29]">
                    <span>{activeProduct.qualitySummary}</span>
                    <span className="shrink-0 text-[10px] font-bold text-[#D96B4F]">
                      View controls
                    </span>
                  </summary>
                  <ul className="mt-2 grid grid-cols-1 gap-x-4 gap-y-1.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
                    {activeProduct.qualityChecks.map((check) => (
                      <li
                        key={check}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[#4A2D1A]"
                      >
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D96B4F]"
                          aria-hidden="true"
                        />
                        {check}
                      </li>
                    ))}
                  </ul>
                </details>
              ) : activeProduct.qualityChecks.length > 0 ? (
                <ul className="mt-2 grid grid-cols-1 gap-x-4 gap-y-1.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
                  {activeProduct.qualityChecks.map((check) => (
                    <li key={check} className="flex items-start gap-2 text-xs leading-relaxed text-[#4A2D1A]">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D96B4F]" aria-hidden="true" />
                      {check}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-xs leading-relaxed text-[#573A29]">
                  No product-specific quality checks are documented; factory confirmation is required.
                </p>
              )}
            </section>
          )}
        </div>
      </div>
    </section>
  );
}

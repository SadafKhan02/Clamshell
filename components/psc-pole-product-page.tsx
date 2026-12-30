import Image from "next/image";
import { Download, Ruler } from "lucide-react";
import {
  PscPoleDrawingViewer,
  type PscPoleDrawingView,
  type PscPoleProductImage,
} from "@/components/psc-pole-drawing-viewer";
import { PscPoleProductHero } from "@/components/psc-pole-product-hero";
import { PscPoleQuoteForm } from "@/components/psc-pole-quote-form";
import { PscPoleSpecificationDownload } from "@/components/psc-pole-specification-download";
import type { ProductEntry } from "@/data/products";

type SpecificationGroup = {
  group: string;
  rows: [string, string][];
};

type PolePageConfiguration = {
  drawingSize?: { width: number; height: number };
  drawingViews: readonly PscPoleDrawingView[];
  productImages: PscPoleProductImage[];
  specificationGroups: SpecificationGroup[];
  dashboardNote: string;
  dimensions: [string, string, string][];
  geometryNote?: string;
  reinforcementIntroduction: string;
  reinforcementCards: [string, string, string, "accent" | "muted"][];
  reinforcementLegend: string;
  performanceNote: string;
  quoteProductSpecs: Record<string, string>;
  quoteSummary: [string, string][];
  quoteNote: string;
  specificationFilename: string;
  specificationLines: string[];
};

const referenceDrawingViews = [
  { id: "elevation", label: "Details", region: { x: 35, y: 120, width: 995, height: 3220 } },
  { id: "side", label: "Side View", region: { x: 0, y: 120, width: 1000, height: 1500 }, zoomFactor: 1.55 },
  { id: "top", label: "Plan at Top", region: { x: 1110, y: 180, width: 750, height: 500 } },
  { id: "aa", label: "Plan at A-A", region: { x: 1060, y: 720, width: 800, height: 560 } },
  { id: "bottom", label: "Plan at Bottom", region: { x: 1000, y: 1300, width: 930, height: 580 } },
  { id: "technical-details", label: "Technical Details", region: { x: 800, y: 1800, width: 1600, height: 1500 }, zoomFactor: 1.25 },
  { id: "complete", label: "Complete Drawing", region: { x: 0, y: 0, width: 2319, height: 3405 } },
] satisfies readonly PscPoleDrawingView[];

const configurations: Record<string, PolePageConfiguration> = {
  "8m-200kg-wl-psc-pole": {
    drawingSize: { width: 2319, height: 3405 },
    drawingViews: referenceDrawingViews,
    productImages: [
      {
        src: "/8m-200kg.png",
        alt: "Finished 8 metre, 200 kilogram working-load PSC poles in product stock.",
        caption: "8 m / 200 kg PSC pole stock",
        width: 961,
        height: 737,
      },
      {
        src: "/8m-140kg.png",
        alt: "Finished 8 metre PSC poles arranged in outdoor product stock.",
        caption: "8 m PSC pole product stock",
        width: 971,
        height: 682,
      },
      {
        src: "/9m-300kg.png",
        alt: "Finished 9 metre PSC poles arranged at the production site.",
        caption: "9 m / 300 kg PSC pole stock",
        width: 967,
        height: 535,
      },
    ],
    specificationGroups: [
      { group: "General dimensions", rows: [["Overall length", "8,000 mm"], ["Top section", "145 × 90 mm"], ["Bottom section", "290 × 90 mm"], ["Planting depth", "1,500 mm"], ["Load application point", "600 mm from top"]] },
      { group: "Concrete specifications", rows: [["Concrete grade", "M-42"], ["Concrete quantity", "0.157 m³"], ["Minimum 28-day cube strength", "420 kg/cm²"], ["Clear cover", "20 mm"]] },
      { group: "Reinforcement details", rows: [["Prestressing wire diameter", "4 mm"], ["Tensioned wires", "12"], ["Untensioned wires", "2"], ["Prestress per 4 mm wire", "1,760 kg"], ["4 mm wire ultimate tensile strength", "17,500 kg/cm²"], ["GI earth wire", "8 SWG, 1 number"]] },
      { group: "Structural performance", rows: [["Working load", "200 kg"], ["Ultimate load", "500 kg"], ["Factor of safety", "2.5"], ["Theoretical pole weight", "380 kg"]] },
    ],
    dashboardNote: "Specifications below are transcribed from the supplied 8 m / 200 kg W/L engineering drawing.",
    dimensions: [["Top section", "145 × 90 mm", "Plan at Top"], ["Bottom section", "290 × 90 mm", "Plan at Bottom"], ["Planting depth", "1,500 mm", "Details"], ["Load point from top", "600 mm", "Details"]],
    geometryNote: "Derived projection: approximately 6,500 mm above ground (8,000 mm overall length minus 1,500 mm planting depth). This is a simple subtraction, not a separate drawing dimension.",
    reinforcementIntroduction: "The drawing distinguishes tensioned and untensioned wires. It does not depict all 14 wires as tensioned.",
    reinforcementCards: [
      ["Tensioned reinforcement", "12 × 4 mm / HT Wire", "Prestress applied to each wire: 1,760 kg. The drawing marks these as filled circles / O.", "accent"],
      ["Untensioned reinforcement", "2 × 4 mm", "The drawing marks these separately with X symbols.", "muted"],
      ["Earth wire", "8 SWG · 1 no.", "The plus sign indicates a possible earth wire position on the source drawing.", "muted"],
    ],
    reinforcementLegend: "O = tensioned wire · X = untensioned wire · + = possible position of earth wire.",
    performanceNote: "Loads and theoretical mass are kept distinct and transcribed from this product’s drawing.",
    quoteProductSpecs: {
      overallLength: "8,000 mm",
      workingLoad: "200 kg",
      ultimateLoad: "500 kg",
      theoreticalWeight: "380 kg",
      concreteGrade: "M-42",
      tensionedWires: "12 × 4 mm",
      untensionedWires: "2 × 4 mm",
    },
    quoteSummary: [["Length", "8,000 mm"], ["Working load", "200 kg"], ["Ultimate load", "500 kg"], ["Theoretical weight", "380 kg"], ["Concrete", "M-42"], ["Reinforcement", "12 tensioned + 2 untensioned wires"]],
    quoteNote: "",
    specificationFilename: "clamshell-8m-200kg-psc-pole-technical-specification.pdf",
    specificationLines: [
      "CLAMSHELL INFRASTRUCTURE",
      "8 m / 200 kg W/L PSC POLE - TECHNICAL SPECIFICATION",
      "Source: original 8.0 m / 200 kg engineering drawing supplied for this product.",
      "",
      "A. GENERAL DIMENSIONS",
      "Overall length: 8,000 mm",
      "Top section: 145 x 90 mm",
      "Bottom section: 290 x 90 mm",
      "Planting depth: 1,500 mm",
      "Nominal above-ground projection: approximately 6,500 mm (derived: 8,000 - 1,500 mm)",
      "Load application point: 600 mm from the top",
      "",
      "B. CONCRETE SPECIFICATIONS",
      "Concrete grade: M-42",
      "Concrete quantity: 0.157 m3",
      "Minimum cube strength at 28 days: 420 kg/cm2",
      "Clear cover: 20 mm",
      "",
      "C. REINFORCEMENT DETAILS",
      "Prestressing wire diameter: 4 mm",
      "Tensioned prestressing wires: 12",
      "Untensioned wires: 2",
      "Prestress applied to each 4 mm wire: 1,760 kg",
      "Ultimate tensile strength for 4 mm wire: 17,500 kg/cm2",
      "GI earth wire: 8 SWG, 1 number",
      "Drawing legend: filled circle / O = tensioned; X = untensioned; + = possible earth wire position.",
      "",
      "D. STRUCTURAL PERFORMANCE",
      "Working load: 200 kg",
      "Ultimate load: 500 kg",
      "Factor of safety shown on drawing: 2.5",
      "Theoretical pole weight: 380 kg",
      "",
      "This specification transcribes the supplied product drawing. Confirm project suitability, approved revisions and commercial details with Clamshell Infrastructure.",
    ],
  },
  "8m-140kg-wl-psc-pole": {
    drawingSize: { width: 1046, height: 1421 },
    drawingViews: [
      { id: "elevation", label: "Elevation", region: { x: 55, y: 95, width: 390, height: 1230 } },
      { id: "side", label: "Side View", region: { x: 330, y: 95, width: 250, height: 1230 } },
      { id: "top", label: "Plan at Top", region: { x: 500, y: 90, width: 330, height: 240 } },
      { id: "aa", label: "Plan at A-A", region: { x: 500, y: 330, width: 430, height: 260 } },
      { id: "bottom", label: "Plan at Bottom", region: { x: 500, y: 500, width: 430, height: 260 } },
      { id: "technical-details", label: "Technical Details", region: { x: 500, y: 820, width: 510, height: 560 } },
      { id: "complete", label: "Complete Drawing", region: { x: 0, y: 0, width: 1046, height: 1421 } },
    ],
    productImages: [
      {
        src: "/8m-140.jpeg",
        alt: "Actual finished 8 metre PSC poles arranged in the Clamshell manufacturing yard.",
        caption: "8 m / 140 kg PSC pole product photograph",
        width: 3649,
        height: 2724,
      },
      {
        src: "/8m-140kg.png",
        alt: "Additional reference photograph of finished 8 metre PSC poles.",
        caption: "8 m PSC pole product reference",
        width: 971,
        height: 682,
      },
    ],
    specificationGroups: [
      { group: "General dimensions", rows: [["Overall length", "8,000 mm"], ["Top section", "105 × 90 mm"], ["Bottom section", "275 × 90 mm"], ["Planting depth", "1,500 mm"], ["Load application point", "600 mm from top"]] },
      { group: "Concrete specifications", rows: [["Concrete grade", "M-42"], ["Concrete quantity", "0.137 m³"], ["Minimum 28-day cube strength", "420 kg/cm²"], ["Clear cover", "20 mm"]] },
      { group: "Reinforcement details", rows: [["Prestressing wire diameter", "4 mm"], ["Tensioned wires", "8"], ["Untensioned wires", "2"], ["Ultimate tensile strength", "17,500 kg/cm²"], ["GI earth wire", "4 mm, 1 number"], ["Top holes", "18 mm diameter"]] },
      { group: "Structural performance", rows: [["Working load", "140 kg"], ["Ultimate load", "350 kg"], ["Factor of safety", "2.5"], ["Theoretical pole weight", "335 kg"]] },
    ],
    dashboardNote: "Specifications below are transcribed from the supplied 8 m / 140 kg W/L engineering drawing.",
    dimensions: [["Top section", "105 × 90 mm", "Plan at Top"], ["Bottom section", "275 × 90 mm", "Plan at Bottom"], ["Planting depth", "1,500 mm", "Elevation"], ["Load point from top", "600 mm", "Elevation"]],
    reinforcementIntroduction: "The drawing distinguishes eight tensioned and two untensioned prestressing wires.",
    reinforcementCards: [
      ["Tensioned reinforcement", "8 × 4 mm", "The drawing identifies eight tensioned prestressing wires.", "accent"],
      ["Untensioned reinforcement", "2 × 4 mm", "The drawing identifies two untensioned wires.", "muted"],
      ["Earth wire", "4 mm GI · 1 no.", "A GI earth wire and possible earth-wire position are shown on the drawing.", "muted"],
    ],
    reinforcementLegend: "O = tensioned wire · X = untensioned wire · + = possible position of earth wire.",
    performanceNote: "Working load, ultimate load and theoretical pole weight are stated separately on the original drawing.",
    quoteProductSpecs: {
      overallLength: "8,000 mm",
      workingLoad: "140 kg",
      ultimateLoad: "350 kg",
      theoreticalWeight: "335 kg",
      concreteGrade: "M-42",
      tensionedWires: "8 × 4 mm",
      untensionedWires: "2 × 4 mm",
    },
    quoteSummary: [["Length", "8,000 mm"], ["Working load", "140 kg"], ["Ultimate load", "350 kg"], ["Theoretical weight", "335 kg"], ["Concrete", "M-42"], ["Reinforcement", "8 tensioned + 2 untensioned wires"]],
    quoteNote: "",
    specificationFilename: "clamshell-8m-140kg-psc-pole-technical-specification.pdf",
    specificationLines: [
      "CLAMSHELL INFRASTRUCTURE",
      "8 m / 140 kg W/L PSC POLE - TECHNICAL SPECIFICATION",
      "Source: original 8.0 m / 140 kg engineering drawing supplied for this product.",
      "",
      "A. GENERAL DIMENSIONS",
      "Overall length: 8,000 mm",
      "Top section: 105 x 90 mm",
      "Bottom section: 275 x 90 mm",
      "Planting depth: 1,500 mm",
      "Load application point: 600 mm from the top",
      "Top holes: 18 mm diameter",
      "",
      "B. CONCRETE SPECIFICATIONS",
      "Concrete grade: M-42",
      "Concrete quantity: 0.137 m3",
      "Minimum cube strength at 28 days: 420 kg/cm2",
      "Clear cover: 20 mm",
      "",
      "C. REINFORCEMENT DETAILS",
      "Prestressing wire diameter: 4 mm",
      "Tensioned prestressing wires: 8",
      "Untensioned wires: 2",
      "Ultimate tensile strength: 17,500 kg/cm2",
      "GI earth wire: 4 mm, 1 number",
      "Drawing legend: filled circle / O = tensioned; X = untensioned; + = possible earth wire position.",
      "",
      "D. STRUCTURAL PERFORMANCE",
      "Working load: 140 kg",
      "Ultimate load: 350 kg",
      "Theoretical pole weight: 335 kg",
      "Factor of safety: 2.5",
      "",
      "This specification transcribes the supplied product drawing. Confirm project suitability, approved revisions and commercial details with Clamshell Infrastructure.",
    ],
  },
  "9m-300kg-wl-psc-pole": {
    drawingSize: { width: 3480, height: 2449 },
    drawingViews: [
      { id: "elevation", label: "Elevation", region: { x: 360, y: 130, width: 680, height: 2140 } },
      { id: "side", label: "Side View", region: { x: 950, y: 130, width: 330, height: 2140 } },
      { id: "top", label: "Plan at Top", region: { x: 1430, y: 130, width: 740, height: 520 } },
      { id: "aa", label: "Plan at A-A", region: { x: 1400, y: 680, width: 800, height: 470 } },
      { id: "bottom", label: "Plan at Bottom", region: { x: 1220, y: 1190, width: 1210, height: 620 } },
      { id: "technical-details", label: "Technical Details", region: { x: 2440, y: 0, width: 1040, height: 1240 } },
      { id: "complete", label: "Complete Drawing", region: { x: 0, y: 0, width: 3480, height: 2449 } },
    ],
    productImages: [{
      src: "/9m-300kg.png",
      alt: "PSC pole product image listed for the 9 metre, 300 kilogram working-load variant.",
      caption: "9 m / 300 kg PSC pole product image",
      width: 967,
      height: 535,
    }],
    specificationGroups: [
      { group: "General dimensions", rows: [["Overall length", "9,000 mm"], ["Top section", "185 × 100 mm"], ["Bottom section", "355 × 100 mm"], ["Planting depth", "1,500 mm"], ["Load application point", "1,000 mm from top"]] },
      { group: "Concrete specifications", rows: [["Concrete grade", "M-40"], ["Clear cover", "22 mm"]] },
      { group: "Reinforcement details", rows: [["Prestressing wire diameter", "4 mm"], ["Tensioned wires", "20"], ["Untensioned wires", "Not specified on drawing"], ["Ultimate tensile strength of prestressing wire", "7,500 kg/cm²"], ["GI earth wire", "6 SWG, 1 number"]] },
      { group: "Structural performance", rows: [["Working load", "300 kg"], ["Ultimate pole load", "600 kg (existing catalogue; not stated on drawing)"], ["Factor of safety", "2.5"], ["Theoretical pole weight", "596 kg (existing catalogue; not stated on drawing)"]] },
      { group: "Drawing notes", rows: [["General notes", "Dimensions in mm unless noted; two edges may be rounded; uprightness tolerance 0.5%; provide holes as required or per REC drawing."]] },
    ],
    dashboardNote: "Drawing values are transcribed from the supplied 9 m / 300 kg engineering drawing. The drawing does not state an ultimate pole load or theoretical pole weight; the displayed 600 kg and 596 kg values are from the existing product catalogue.",
    dimensions: [["Top section", "185 × 100 mm", "Plan at Top"], ["Bottom section", "355 × 100 mm", "Plan at Bottom"], ["Planting depth", "1,500 mm", "Elevation"], ["Load point from top", "1,000 mm", "Elevation"]],
    reinforcementIntroduction: "The drawing specifies 20 tensioned prestressing wires and marks the possible earth-wire position. It does not state an untensioned-wire count.",
    reinforcementCards: [
      ["Tensioned reinforcement", "20 × 4 mm", "The technical table specifies 20 prestressing wires, each 4 mm in diameter.", "accent"],
      ["Untensioned reinforcement", "Not specified", "The drawing does not identify an untensioned-wire count.", "muted"],
      ["Earth wire", "6 SWG · 1 no.", "The drawing specifies one 6 SWG GI earth wire and marks its possible position.", "muted"],
    ],
    reinforcementLegend: "● = tensioned wire · + = possible position of earth wire.",
    performanceNote: "The working load and factor of safety are stated on the drawing. Ultimate pole load and theoretical weight are shown as existing catalogue values because they are not stated on this drawing.",
    quoteProductSpecs: {
      overallLength: "9,000 mm",
      workingLoad: "300 kg",
      ultimateLoad: "600 kg (existing catalogue; not stated on drawing)",
      theoreticalWeight: "596 kg (existing catalogue; not stated on drawing)",
      concreteGrade: "M-40",
      tensionedWires: "20 × 4 mm",
      untensionedWires: "Not specified on drawing",
      plantingDepth: "1,500 mm",
      factorOfSafety: "2.5",
      earthWire: "6 SWG, 1 number",
    },
    quoteSummary: [["Length", "9,000 mm"], ["Working load", "300 kg"], ["Ultimate load", "600 kg (catalogue)"], ["Theoretical weight", "596 kg (catalogue)"], ["Concrete", "M-40"], ["Reinforcement", "20 × 4 mm tensioned wires"]],
    quoteNote: "Ultimate pole load and theoretical weight are catalogue values not stated on the supplied drawing. Untensioned wires are not specified.",
    specificationFilename: "clamshell-9m-300kg-psc-pole-technical-specification.pdf",
    specificationLines: [
      "CLAMSHELL INFRASTRUCTURE",
      "9 m / 300 kg W/L PSC POLE - TECHNICAL SPECIFICATION",
      "Source: supplied original 9.0 m / 300 kg PSC pole drawing. Catalogue-only values are identified below.",
      "",
      "A. GENERAL DIMENSIONS",
      "Overall length: 9,000 mm",
      "Top section: 185 x 100 mm",
      "Bottom section: 355 x 100 mm",
      "Planting depth: 1,500 mm",
      "Load application point: 1,000 mm from the top",
      "",
      "B. CONCRETE SPECIFICATIONS",
      "Concrete grade: M-40",
      "Clear cover: 22 mm",
      "Concrete quantity and minimum cube strength: not stated on the supplied drawing.",
      "",
      "C. REINFORCEMENT DETAILS",
      "Prestressing wire diameter: 4 mm",
      "Tensioned prestressing wires: 20",
      "Untensioned wires: not specified on drawing",
      "Ultimate tensile strength of prestressing wire: 7,500 kg/cm2",
      "GI earth wire: 6 SWG, 1 number",
      "Drawing legend: filled circle = tensioned wire; + = possible earth wire position.",
      "",
      "D. STRUCTURAL PERFORMANCE",
      "Working load: 300 kg",
      "Factor of safety: 2.5",
      "Ultimate pole load: 600 kg (existing catalogue; not stated on drawing)",
      "Theoretical pole weight: 596 kg (existing catalogue; not stated on drawing)",
      "",
      "E. DRAWING NOTES",
      "Dimensions are in mm unless otherwise noted. Any two edges may be rounded. Uprightness tolerance: 0.5%. Provide holes as required or as per REC drawing.",
      "",
      "Confirm product suitability, approved revisions and commercial details with Clamshell Infrastructure.",
    ],
  },
  "9m-400kg-wl-psc-pole": {
    drawingSize: { width: 2335, height: 3470 },
    drawingViews: [
      { id: "elevation", label: "Elevation", region: { x: 250, y: 160, width: 670, height: 3120 } },
      { id: "side", label: "Side View", region: { x: 750, y: 160, width: 230, height: 3120 } },
      { id: "top", label: "Plan at Top", region: { x: 1240, y: 140, width: 800, height: 600 } },
      { id: "aa", label: "Section A-A", region: { x: 1200, y: 850, width: 850, height: 740 } },
      { id: "bottom", label: "Plan at Bottom", region: { x: 1030, y: 1660, width: 1150, height: 800 } },
      { id: "technical-details", label: "Technical Details", region: { x: 900, y: 2800, width: 1400, height: 650 } },
      { id: "complete", label: "Complete Drawing", region: { x: 0, y: 0, width: 2335, height: 3470 } },
    ],
    productImages: [{
      src: "/9m-400kg.png",
      alt: "PSC pole product image listed for the 9 metre, 400 kilogram working-load variant.",
      caption: "9 m / 400 kg PSC pole product image",
      width: 955,
      height: 716,
    }],
    specificationGroups: [
      { group: "General dimensions", rows: [["Overall length", "9,000 mm"], ["Top section", "225 × 100 mm"], ["Bottom section", "395 × 100 mm"], ["Planting depth", "1,500 mm"], ["Load application point", "600 mm from top"]] },
      { group: "Concrete specifications", rows: [["Concrete grade", "M-400"], ["Concrete quantity", "0.279 m³"], ["Minimum 28-day cube strength", "400 kg/cm²"], ["Clear cover", "20 mm"]] },
      { group: "Reinforcement details", rows: [["Prestressing wire diameter", "4 mm"], ["Tensioned wires", "20"], ["Untensioned wires", "Not specified on drawing"], ["Prestress per 4 mm wire", "1,760 kg"], ["Ultimate tensile strength of prestressing wire", "17,600 kg/cm²"], ["Earth wire", "Shown; gauge and count not stated"]] },
      { group: "Structural performance", rows: [["Working load", "400 kg"], ["Ultimate load", "800 kg"], ["Factor of safety", "2.0"], ["Theoretical pole weight", "697 kg"]] },
      { group: "Drawing notes", rows: [["Hole locations", "As per REC Standards"]] },
    ],
    dashboardNote: "Specifications below are transcribed from the supplied 9 m / 400 kg engineering drawing. The drawing identifies an earth wire but does not state its gauge or count.",
    dimensions: [["Top section", "225 × 100 mm", "Plan at Top"], ["Bottom section", "395 × 100 mm", "Plan at Bottom"], ["Planting depth", "1,500 mm", "Elevation"], ["Load point from top", "600 mm", "Technical Details"]],
    reinforcementIntroduction: "The drawing specifies 20 tensioned prestressing wires. It shows an earth wire, but does not specify an untensioned-wire count or earth-wire gauge and count.",
    reinforcementCards: [
      ["Tensioned reinforcement", "20 × 4 mm", "The technical guarantee particulars specify 20 prestressing wires, each 4 mm in diameter, with 1,760 kg prestress per wire.", "accent"],
      ["Untensioned reinforcement", "Not specified", "The drawing does not identify an untensioned-wire count.", "muted"],
      ["Earth wire", "Shown · details unstated", "An earth wire is shown in the elevation and its possible position is marked in the section views; gauge and count are not stated.", "muted"],
    ],
    reinforcementLegend: "● = tensioned wire · + = possible position of earth wire.",
    performanceNote: "Loads, factor of safety and theoretical pole weight are transcribed from this product’s drawing.",
    quoteProductSpecs: {
      overallLength: "9,000 mm",
      workingLoad: "400 kg",
      ultimateLoad: "800 kg",
      theoreticalWeight: "697 kg",
      concreteGrade: "M-400",
      concreteQuantity: "0.279 m³",
      tensionedWires: "20 × 4 mm",
      untensionedWires: "Not specified on drawing",
      prestressPerWire: "1,760 kg",
      factorOfSafety: "2.0",
      plantingDepth: "1,500 mm",
      earthWire: "Shown; gauge and count not stated",
    },
    quoteSummary: [["Length", "9,000 mm"], ["Working load", "400 kg"], ["Ultimate load", "800 kg"], ["Theoretical weight", "697 kg"], ["Concrete", "M-400"], ["Reinforcement", "20 × 4 mm tensioned wires"]],
    quoteNote: "Untensioned wires and the earth wire’s gauge and count are not specified on the supplied drawing.",
    specificationFilename: "clamshell-9m-400kg-psc-pole-technical-specification.pdf",
    specificationLines: [
      "CLAMSHELL INFRASTRUCTURE",
      "9 m / 400 kg W/L PSC POLE - TECHNICAL SPECIFICATION",
      "Source: supplied original 9.0 m / 400 kg PSC pole drawing.",
      "",
      "A. GENERAL DIMENSIONS",
      "Overall length: 9,000 mm",
      "Top section: 225 x 100 mm",
      "Bottom section: 395 x 100 mm",
      "Planting depth: 1,500 mm",
      "Load application point: 600 mm from the top",
      "",
      "B. CONCRETE SPECIFICATIONS",
      "Concrete grade: M-400",
      "Concrete quantity: 0.279 m3",
      "Minimum cube strength at 28 days: 400 kg/cm2",
      "Clear cover: 20 mm",
      "",
      "C. REINFORCEMENT DETAILS",
      "Prestressing wire diameter: 4 mm",
      "Tensioned prestressing wires: 20",
      "Untensioned wires: not specified on drawing",
      "Prestress applied to each 4 mm wire: 1,760 kg",
      "Ultimate tensile strength of prestressing wire: 17,600 kg/cm2",
      "Earth wire is shown; its gauge and count are not stated.",
      "Drawing legend: filled circle = tensioned wire; + = possible earth wire position.",
      "",
      "D. STRUCTURAL PERFORMANCE",
      "Working load: 400 kg",
      "Ultimate load: 800 kg",
      "Factor of safety shown on drawing: 2.0",
      "Theoretical pole weight: 697 kg",
      "",
      "E. DRAWING NOTES",
      "Hole locations are as per REC Standards.",
      "",
      "This specification transcribes the supplied product drawing. Confirm project suitability, approved revisions and commercial details with Clamshell Infrastructure.",
    ],
  },
};

const featureCard = "rounded-2xl border border-[#E3D7C8] bg-white p-5 shadow-sm";

function getPoleSpecification(product: ProductEntry, label: string) {
  const specification = product.details.specifications.find(
    item => item.label.toLowerCase() === label.toLowerCase(),
  );
  if (!specification) {
    throw new Error(`Missing ${label} specification for ${product.routeSlug}.`);
  }
  return specification.value;
}

function getConfiguration(product: ProductEntry) {
  const configuration = configurations[product.routeSlug];
  if (!configuration) {
    throw new Error(`Missing PSC pole page data for ${product.routeSlug}.`);
  }
  return configuration;
}

export function PscPoleProductPage({ product }: { product: ProductEntry }) {
  const configuration = getConfiguration(product);
  const length = getPoleSpecification(product, "Length");
  const workingLoad = getPoleSpecification(product, "Working load");
  const ultimateLoad = getPoleSpecification(product, "Ultimate load");
  const theoreticalWeight = getPoleSpecification(product, "Theoretical pole weight");
  const variant = `${length} / ${workingLoad} W/L PSC Pole`;
  const drawingSrc = product.technicalDrawing?.image
    ? encodeURI(product.technicalDrawing.image)
    : undefined;
  const drawingFilename = `clamshell-${product.routeSlug.replace("-wl-psc-pole", "")}-psc-pole-original-drawing.jpg.jpeg`;
  const isReference = product.routeSlug === "8m-200kg-wl-psc-pole";
  const drawingTitle = isReference
    ? "Original 8 m / 200 kg reinforcement drawing"
    : `Original ${variant} reinforcement drawing`;
  const drawingAlt = isReference
    ? "Original reinforcement details and technical guarantee particulars for the 8 metre, 200 kilogram working load PSC pole."
    : `Original reinforcement details and technical guarantee particulars for the ${variant}.`;
  const allSpecificationRows = configuration.specificationGroups.flatMap(section => section.rows);
  const factorOfSafety = allSpecificationRows.find(([label]) => label === "Factor of safety")?.[1] ?? "Unavailable";
  const loadApplicationPoint = allSpecificationRows.find(([label]) => label === "Load application point")?.[1] ?? "unavailable";
  const dimensionsDescription = drawingSrc
    ? "Cross-section dimensions and setting depth are read from the original drawing. No intermediate dimensions are inferred."
    : "Dimensions and setting depth will be added when the original drawing is available. No values have been inferred.";
  const manufacturingNote = isReference
    ? "These general production photographs do not document the manufacture or inspection of an individual 8 m / 200 kg pole."
    : `These general production photographs do not document the manufacture or inspection of an individual ${length} / ${workingLoad} pole.`;

  return (
    <main className="bg-[#FDFBF9] text-[#1A1614]">
      <PscPoleProductHero
        categoryLabel={product.details.categoryLabel}
        categoryHref={product.category === "poles" ? "/product/category/pscc-poles" : "/product/category/wires"}
        breadcrumbLabel={`${length} / ${workingLoad} W/L`}
        length={length}
        workingLoad={workingLoad}
        ultimateLoad={ultimateLoad}
        theoreticalWeight={theoreticalWeight}
        image={product.image}
        imageAlt={product.imageAlt}
      />
      <section id="engineering-drawing" aria-labelledby="drawing-heading" className="mx-auto max-w-7xl scroll-mt-8 px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#D96B4F]">Primary technical reference</p><h2 id="drawing-heading" className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Interactive Engineering Drawing</h2><p className="mt-3 text-sm leading-6 text-[#6E635D]">{drawingSrc ? "Navigate the original sheet by view, zoom and pan to inspect its dimensions and reinforcement notes." : "The original engineering drawing is not available. Drawing-dependent dimensions and reinforcement details are marked unavailable."}</p></div>
          {drawingSrc ? (
            <a href={drawingSrc} download={drawingFilename} className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-[#D96B4F] px-4 py-2.5 text-sm font-bold text-[#983B23] transition hover:bg-[#FEF4F0]"><Download className="h-4 w-4" />Original drawing</a>
          ) : (
            <p className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-xl border border-[#E3D7C8] px-4 py-2.5 text-sm font-semibold text-[#6E635D]">Original drawing unavailable</p>
          )}
        </div>
        <PscPoleDrawingViewer
          drawingSrc={drawingSrc}
          drawingTitle={drawingTitle}
          drawingAlt={drawingAlt}
          downloadFilename={drawingFilename}
          sourceWidth={configuration.drawingSize?.width}
          sourceHeight={configuration.drawingSize?.height}
          views={configuration.drawingViews}
          productImages={configuration.productImages}
        />
      </section>

      <section aria-labelledby="technical-dashboard-heading" className="border-y border-[#E3D7C8] bg-[#F6F3EE] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#D96B4F]">{drawingSrc ? "Drawing values" : "Catalogue values"}</p><h2 id="technical-dashboard-heading" className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Technical Specification Dashboard</h2><p className="mt-3 max-w-2xl text-sm leading-6 text-[#6E635D]">{configuration.dashboardNote}</p></div>
            <PscPoleSpecificationDownload
              filename={configuration.specificationFilename}
              specificationLines={configuration.specificationLines}
            />
          </div>
          <div className="mt-8 overflow-hidden rounded-3xl border border-[#E3D7C8] bg-white shadow-sm">
            {configuration.specificationGroups.map((section, index) => (
              <div key={section.group} className={index ? "border-t border-[#E3D7C8]" : ""}>
                <h3 className="bg-[#FAF7F2] px-5 py-3.5 text-sm font-extrabold text-[#4A2D1A] sm:px-7">{section.group}</h3>
                <dl className="divide-y divide-[#EDE3D7] sm:grid sm:grid-cols-2 sm:divide-y-0">
                  {section.rows.map(([label, value], rowIndex) => <div key={label} className={`grid grid-cols-[minmax(0,1fr)_auto] gap-4 px-5 py-3.5 text-sm sm:px-7 ${rowIndex % 2 === 1 ? "sm:bg-[#FDFBF9]" : ""}`}><dt className="text-[#6E635D]">{label}</dt><dd className="text-right font-bold text-[#1A1614]">{value}</dd></div>)}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="dimensions-heading" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
        <div className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#D96B4F]">Section geometry</p><h2 id="dimensions-heading" className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Pole Dimensions &amp; Structural Geometry</h2><p className="mt-3 text-sm leading-6 text-[#6E635D]">{dimensionsDescription}</p></div>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {configuration.dimensions.map(([label, value, view]) => <article key={label} className={featureCard}><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FEF4F0] text-[#D96B4F]"><Ruler className="h-5 w-5" /></div><p className="mt-4 text-xs font-semibold text-[#6E635D]">{label}</p><p className="mt-1 text-xl font-black text-[#1A1614]">{value}</p><p className="mt-2 text-xs text-[#6E635D]">{drawingSrc ? `See ${view} on the source sheet.` : "See source drawing when available."}</p></article>)}
        </div>
        {configuration.geometryNote && <div className="mt-5 rounded-2xl border border-[#E3D7C8] bg-[#FAF7F2] p-5 text-sm leading-6 text-[#4A2D1A]">{isReference ? <><strong>Derived projection:</strong> approximately 6,500 mm above ground (8,000 mm overall length minus 1,500 mm planting depth). This is a simple subtraction, not a separate drawing dimension.</> : configuration.geometryNote}</div>}
      </section>

      <section aria-labelledby="reinforcement-heading" className="border-y border-[#E3D7C8] bg-[#F6F3EE] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#D96B4F]">Internal structure</p><h2 id="reinforcement-heading" className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Internal Reinforcement Structure</h2><p className="mt-3 text-sm leading-6 text-[#6E635D]">{configuration.reinforcementIntroduction}</p></div>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {configuration.reinforcementCards.map(([label, value, description, tone]) => <article key={label} className={featureCard}><p className={`text-xs font-bold uppercase tracking-wide ${tone === "accent" ? "text-[#D96B4F]" : "text-[#785135]"}`}>{label}</p><p className="mt-3 text-3xl font-black">{value}</p><p className="mt-2 text-sm leading-6 text-[#6E635D]">{description}</p></article>)}
          </div>
          <p className="mt-5 rounded-2xl border border-[#E3D7C8] bg-white p-4 text-sm text-[#4A2D1A]"><strong>{drawingSrc ? "Drawing legend" : "Reinforcement legend"}:</strong> {configuration.reinforcementLegend}</p>
        </div>
      </section>

      <section aria-labelledby="performance-heading" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
        <div className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#D96B4F]">Design loading</p><h2 id="performance-heading" className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Structural Performance &amp; Load Specifications</h2><p className="mt-3 text-sm leading-6 text-[#6E635D]">{configuration.performanceNote}</p></div>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <article className="rounded-2xl border border-[#D96B4F] bg-[#FEF4F0] p-5"><p className="text-xs font-bold uppercase tracking-wide text-[#983B23]">Working load</p><p className="mt-2 text-3xl font-black text-[#1A1614]">{workingLoad}</p></article>
          <article className="rounded-2xl border border-[#D96B4F] bg-[#FEF4F0] p-5"><p className="text-xs font-bold uppercase tracking-wide text-[#983B23]">Ultimate load</p><p className="mt-2 text-3xl font-black text-[#1A1614]">{ultimateLoad}</p></article>
          <article className={featureCard}><p className="text-xs font-bold uppercase tracking-wide text-[#6E635D]">Factor of safety</p><p className="mt-2 text-3xl font-black">{factorOfSafety}</p></article>
          <article className={featureCard}><p className="text-xs font-bold uppercase tracking-wide text-[#6E635D]">Theoretical pole weight</p><p className="mt-2 text-3xl font-black">{theoreticalWeight}</p><p className="mt-1 text-xs text-[#6E635D]">Not shipment gross weight.</p></article>
        </div>
        <p className="mt-4 text-sm text-[#6E635D]">Load application point: {loadApplicationPoint}{isReference ? ", as shown on the drawing." : "."}</p>
      </section>

      <section aria-labelledby="manufacturing-heading" className="border-y border-[#E3D7C8] bg-[#F6F3EE] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#D96B4F]">Company assets</p><h2 id="manufacturing-heading" className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Manufacturing &amp; Quality Information</h2><p className="mt-3 text-sm leading-6 text-[#6E635D]">Current public photographs show the pole production area and completed PSC pole stock.</p></div>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {[["/image1.webp", "Actual steel mould and casting infrastructure"], ["/image9.webp", "Actual crane-assisted pole handling"], ["/image8.webp", "Actual finished concrete poles prepared for dispatch"]].map(([src, alt]) => <figure key={src} className="overflow-hidden rounded-2xl border border-[#E3D7C8] bg-white"><div className="relative aspect-[4/3]"><Image src={src} alt={alt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" /></div><figcaption className="px-4 py-3 text-xs font-semibold text-[#4A2D1A]">{alt}</figcaption></figure>)}
          </div>
          <p className="mt-5 text-xs leading-5 text-[#6E635D]">{manufacturingNote}</p>
        </div>
      </section>

      <PscPoleQuoteForm
        quoteId={isReference ? "quote-8m-200kg" : `quote-${product.routeSlug}`}
        quoteTitle={`${length} / ${workingLoad} PSC Pole`}
        variant={variant}
        productSpecs={configuration.quoteProductSpecs}
        specificationSummary={configuration.quoteSummary}
        introduction={isReference
          ? "Share the order quantity and delivery location. The reference specifications below will be included with your enquiry."
          : "Share the order quantity and delivery location. The product specifications below will be included with your enquiry."}
        note={configuration.quoteNote}
      />
    </main>
  );
}

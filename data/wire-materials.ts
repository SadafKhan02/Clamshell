export type WireMaterialId = "copper" | "aluminium";

export const wireMaterials = {
  copper: {
    label: "Copper",
    densityKgM3: 8960,
    resistivityOhmMAt20C: 1.7241e-8,
    temperatureCoefficientPerC: 0.00393,
    source: "Reference values supplied in the project brief",
    standard: "General reference only; not a product certification",
    verification: "reference",
    revision: "20 °C reference",
  },
  aluminium: {
    label: "Aluminium",
    densityKgM3: 2700,
    resistivityOhmMAt20C: 2.8264e-8,
    temperatureCoefficientPerC: 0.00403,
    source: "Reference values supplied in the project brief",
    standard: "General reference only; alloy and temper require verification",
    verification: "reference",
    revision: "20 °C reference",
  },
} as const;

export const wireProductCatalogue = [
  { id: "super-enamelled", label: "Super Enamelled Wire", construction: "round", description: "Round conductor with enamel insulation", insulation: "Enamel specification required", source: "Existing product catalogue description", standard: "Product standard and edition require technical confirmation", revision: "Current catalogue entry", verificationStatus: "proposed" },
  { id: "dpc-wire", label: "DPC Wire", construction: "round", description: "Round conductor with double paper covering", insulation: "Paper specification required", source: "Existing product catalogue description", standard: "Product standard and edition require technical confirmation", revision: "Current catalogue entry", verificationStatus: "proposed" },
  { id: "enamelled-flat", label: "Enamelled Flat Wire", construction: "rectangular", description: "Rectangular conductor with enamel insulation", insulation: "Enamel specification required", source: "Existing product catalogue description", standard: "Product standard and edition require technical confirmation", revision: "Current catalogue entry", verificationStatus: "proposed" },
  { id: "dpc-strip", label: "DPC Strip", construction: "rectangular", description: "Rectangular conductor with paper covering", insulation: "Paper specification required", source: "Existing product catalogue description", standard: "Product standard and edition require technical confirmation", revision: "Current catalogue entry", verificationStatus: "proposed" },
] as const;

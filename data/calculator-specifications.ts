/** Editable calculator inputs. Only catalogue facts supplied by product data are listed here. */
export const railPoleCalculatorVariants = [
  { label: "13 m Rail Pole · 60 kg/m", lengthM: 13, weightKgPerM: 60 },
  { label: "13 m Rail Pole · 52 kg/m", lengthM: 13, weightKgPerM: 52 },
  { label: "11 m Rail Pole · 60 kg/m", lengthM: 11, weightKgPerM: 60 },
  { label: "11 m Rail Pole · 52 kg/m", lengthM: 11, weightKgPerM: 52 },
] as const;

export const wireCalculatorProductTypes = [
  "Super Enamelled Wire",
  "DPC Wire",
  "Enamelled Flat Wire",
  "DPC Strip",
] as const;

export const abCableCatalogueRange = { minimumAreaMm2: 10, maximumAreaMm2: 100 } as const;

export const conductorCatalogueDesignations = ["Mole", "Squirrel", "Weasel"] as const;

export const supportedConductorFamilies = ["AAC", "AAAC", "ACSR"] as const;

import { wireMaterials } from "./wire-materials";

export const smartWireDefaults = {
  diameterQuickSelectMm: [0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10],
  diameterRangeMm: { min: 0.5, max: 10 },
  materials: wireMaterials,
  referenceStandards: [
    "IEC 60228 — conductor classes and resistance; verify the applicable edition and product class",
    "IS 8130 — conductor requirements; applicability and edition require technical confirmation",
    "IS 694 — applicable PVC insulated cable requirements; confirm product scope before use",
  ],
} as const;

export type SmartWireVehicle = {
  name: string;
  maxPayloadKg: number;
  maxLoadingVolumeM3?: number;
};

export type VerifiedAmpacityEntry = {
  material: "copper" | "aluminium";
  construction: "solid" | "stranded";
  areaMm2: number;
  coresLoaded: number;
  installation: string;
  insulation: string;
  ambientC: number;
  groupingFactor: number;
  ampacityA: number;
  standard: string;
};

/**
 * Admin-connectable factory configuration. Values are intentionally empty until
 * verified factory catalogue and transport data are supplied.
 */
export const smartWireFactoryConfig: {
  supportedNominalAreasMm2: number[];
  verifiedResistanceOhmKm: Partial<Record<"copper" | "aluminium", { areaMm2: number; ohmKm: number; standard: string }[]>>;
  verifiedCurrentCapacity: VerifiedAmpacityEntry[];
  strandConfigurations: { label: string; strandCount: number; strandDiameterMm: number; layFactor?: number }[];
  supportedCoreConfigurations: number[];
  insulationDensityKgM3: Record<string, number>;
  cableComponentMassKgPerKm: Record<string, number>;
  drumAndPackagingMassKg: Record<string, number>;
  vehicleCategories: SmartWireVehicle[];
} = {
  supportedNominalAreasMm2: [],
  verifiedResistanceOhmKm: {},
  verifiedCurrentCapacity: [],
  strandConfigurations: [],
  supportedCoreConfigurations: [1, 2, 3, 3.5, 4],
  insulationDensityKgM3: {},
  cableComponentMassKgPerKm: {},
  drumAndPackagingMassKg: {},
  vehicleCategories: [],
};

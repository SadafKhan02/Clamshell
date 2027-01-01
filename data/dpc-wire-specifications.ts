export type DpcWireSize = {
  material: "copper" | "aluminium";
  bareDiameterMm: number;
  paperCoveringMm: number;
  finishedDiameterMm: number;
};

export type DpcStripSize = {
  material: "copper" | "aluminium";
  widthMm: number;
  thicknessMm: number;
  paperCoveringMm: number;
  finishedWidthMm: number;
  finishedThicknessMm: number;
};

export const dpcWireSpecifications: {
  productStatus: "proposed" | "available";
  roundSizes: DpcWireSize[];
  dpcStripManufactured: boolean;
  stripSizes: DpcStripSize[];
} = {
  productStatus: "proposed",
  roundSizes: [],
  dpcStripManufactured: false,
  stripSizes: [],
};

export function calculateDpcRequirement({
  shape,
  diameterMm,
  widthMm,
  thicknessMm,
  material,
  quantity,
  quantityUnit,
}: {
  shape: "round" | "rectangular";
  diameterMm: number;
  widthMm: number;
  thicknessMm: number;
  material: "copper" | "aluminium";
  quantity: number;
  quantityUnit: "m" | "km" | "kg";
}) {
  const dimensionsValid =
    shape === "round"
      ? Number.isFinite(diameterMm) && diameterMm > 0
      : Number.isFinite(widthMm) &&
        widthMm > 0 &&
        Number.isFinite(thicknessMm) &&
        thicknessMm > 0;
  if (!dimensionsValid || !Number.isFinite(quantity) || quantity <= 0) {
    return null;
  }

  const areaMm2 =
    shape === "round"
      ? (Math.PI * diameterMm ** 2) / 4
      : widthMm * thicknessMm;
  const densityKgM3 = material === "copper" ? 8960 : 2700;
  const bareWeightPerMetreKg = areaMm2 * densityKgM3 / 1_000_000;
  const totalLengthM =
    quantityUnit === "kg"
      ? quantity / bareWeightPerMetreKg
      : quantityUnit === "km"
        ? quantity * 1000
        : quantity;
  const totalBareWeightKg = totalLengthM * bareWeightPerMetreKg;

  if (
    !Number.isFinite(areaMm2) ||
    !Number.isFinite(bareWeightPerMetreKg) ||
    !Number.isFinite(totalLengthM) ||
    !Number.isFinite(totalBareWeightKg)
  ) {
    return null;
  }

  return {
    areaMm2,
    bareWeightPerMetreKg,
    totalLengthM,
    totalBareWeightKg,
  };
}

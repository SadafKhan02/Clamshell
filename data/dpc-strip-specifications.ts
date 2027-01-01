export type DpcStripSize = {
  material: "copper" | "aluminium";
  widthMm: number;
  thicknessMm: number;
  paperCoveringMm: number;
  finishedWidthMm: number;
  finishedThicknessMm: number;
};

export const dpcStripSpecifications: {
  productStatus: "proposed" | "available";
  sizes: DpcStripSize[];
} = {
  productStatus: "proposed",
  sizes: [],
};

export function calculateDpcStripRequirement({
  widthMm,
  thicknessMm,
  material,
  quantity,
  quantityUnit,
  paperLayers,
}: {
  widthMm: number;
  thicknessMm: number;
  material: "copper" | "aluminium";
  quantity: number;
  quantityUnit: "m" | "km" | "kg";
  paperLayers: number;
}) {
  if (
    !Number.isFinite(widthMm) ||
    widthMm <= 0 ||
    !Number.isFinite(thicknessMm) ||
    thicknessMm <= 0 ||
    !Number.isFinite(quantity) ||
    quantity <= 0 ||
    !Number.isInteger(paperLayers) ||
    paperLayers <= 0
  ) {
    return null;
  }

  const areaMm2 = widthMm * thicknessMm;
  const densityGcm3 = material === "copper" ? 8.96 : 2.7;
  const bareWeightPerMetreKg = areaMm2 * densityGcm3 / 1000;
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

  const approvedSize = dpcStripSpecifications.sizes.find(
    (size) =>
      size.material === material &&
      size.widthMm === widthMm &&
      size.thicknessMm === thicknessMm &&
      size.paperCoveringMm > 0 &&
      size.finishedWidthMm >= size.widthMm &&
      size.finishedThicknessMm >= size.thicknessMm,
  );

  return {
    areaMm2,
    bareWeightPerMetreKg,
    totalLengthM,
    totalBareWeightKg,
    finishedWidthMm: approvedSize?.finishedWidthMm ?? null,
    finishedThicknessMm: approvedSize?.finishedThicknessMm ?? null,
  };
}

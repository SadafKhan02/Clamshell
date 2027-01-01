export type EnamelledStripSize = {
  material: "copper" | "aluminium";
  widthMm: number;
  thicknessMm: number;
  insulationGrade: string;
  enamelBuildUpMm: number;
  finishedWidthMm: number;
  finishedThicknessMm: number;
};

export const enamelledStripSpecifications: {
  productStatus: "proposed" | "available";
  sizes: EnamelledStripSize[];
} = {
  productStatus: "proposed",
  sizes: [],
};

export function calculateEnamelledStripRequirement({
  widthMm,
  thicknessMm,
  material,
  quantity,
  quantityUnit,
  insulationGrade,
  enamelBuildUpMm,
}: {
  widthMm: number;
  thicknessMm: number;
  material: "copper" | "aluminium";
  quantity: number;
  quantityUnit: "m" | "km" | "kg";
  insulationGrade: string | null;
  enamelBuildUpMm: number | null;
}) {
  if (
    !Number.isFinite(widthMm) ||
    widthMm <= 0 ||
    !Number.isFinite(thicknessMm) ||
    thicknessMm <= 0 ||
    !Number.isFinite(quantity) ||
    quantity <= 0 ||
    (enamelBuildUpMm !== null &&
      (!Number.isFinite(enamelBuildUpMm) || enamelBuildUpMm <= 0))
  ) {
    return null;
  }

  const areaMm2 = widthMm * thicknessMm;
  const densityGcm3 = material === "copper" ? 8.96 : 2.7;
  const bareWeightPerMetreKg = (areaMm2 * densityGcm3) / 1000;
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

  const approvedSize = insulationGrade
    ? enamelledStripSpecifications.sizes.find(
        (size) =>
          size.material === material &&
          size.widthMm === widthMm &&
          size.thicknessMm === thicknessMm &&
          size.insulationGrade === insulationGrade &&
          size.enamelBuildUpMm > 0 &&
          size.finishedWidthMm >= size.widthMm &&
          size.finishedThicknessMm >= size.thicknessMm,
      )
    : undefined;

  return {
    areaMm2,
    bareWeightPerMetreKg,
    totalLengthM,
    totalBareWeightKg,
    finishedWidthMm:
      approvedSize?.finishedWidthMm ??
      (enamelBuildUpMm !== null ? widthMm + 2 * enamelBuildUpMm : null),
    finishedThicknessMm:
      approvedSize?.finishedThicknessMm ??
      (enamelBuildUpMm !== null ? thicknessMm + 2 * enamelBuildUpMm : null),
    finishedDimensionsSource: approvedSize
      ? "approved product data"
      : enamelBuildUpMm !== null
        ? "customer-entered coating build-up"
        : null,
  };
}

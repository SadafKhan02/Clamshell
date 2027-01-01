export type SuperEnamelledWireSize = {
  material: "copper" | "aluminium";
  bareDiameterMm: number;
  insulationGrade: string;
  enamelBuildUpMm: number;
  finishedDiameterMm: number;
};

export const superEnamelledWireSpecifications: {
  productStatus: "proposed" | "available";
  sizes: SuperEnamelledWireSize[];
} = {
  productStatus: "proposed",
  sizes: [],
};

export function calculateSuperEnamelledRequirement({
  diameterMm,
  material,
  quantity,
  quantityUnit,
  insulationGrade,
  enamelBuildUpMm,
}: {
  diameterMm: number;
  material: "copper" | "aluminium";
  quantity: number;
  quantityUnit: "m" | "km" | "kg";
  insulationGrade: string | null;
  enamelBuildUpMm: number | null;
}) {
  if (
    !Number.isFinite(diameterMm) ||
    diameterMm <= 0 ||
    !Number.isFinite(quantity) ||
    quantity <= 0 ||
    (enamelBuildUpMm !== null &&
      (!Number.isFinite(enamelBuildUpMm) || enamelBuildUpMm <= 0))
  ) {
    return null;
  }

  const areaMm2 = (Math.PI * diameterMm ** 2) / 4;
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

  const approvedSize = insulationGrade
    ? superEnamelledWireSpecifications.sizes.find(
        (size) =>
          size.material === material &&
          size.bareDiameterMm === diameterMm &&
          size.insulationGrade === insulationGrade &&
          size.enamelBuildUpMm > 0 &&
          size.finishedDiameterMm >= size.bareDiameterMm,
      )
    : undefined;
  const approvedFinishedDiameterMm = approvedSize?.finishedDiameterMm ?? null;

  return {
    areaMm2,
    bareWeightPerMetreKg,
    totalLengthM,
    totalBareWeightKg,
    finishedDiameterMm:
      approvedFinishedDiameterMm ??
      (enamelBuildUpMm !== null ? diameterMm + 2 * enamelBuildUpMm : null),
    finishedDiameterSource: approvedFinishedDiameterMm
      ? "approved product data"
      : enamelBuildUpMm !== null
        ? "customer-entered coating build-up"
        : null,
  };
}

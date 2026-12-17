import { wireMaterials, type WireMaterialId } from "./wire-materials";

export type WireShape = "round" | "rectangular";
export type WireInputs = {
  shape: WireShape;
  material: WireMaterialId;
  measurementMode: "diameter" | "area";
  diameterMm: string;
  actualMeasuredDiameterMm: string;
  areaMm2: string;
  construction: "solid" | "stranded";
  strandCount: string;
  strandDiameterMm: string;
  widthMm: string;
  thicknessMm: string;
  cornerRadiusMm: string;
  length: string;
  lengthUnit: "m" | "km";
  coils: string;
  targetMetalWeightKg: string;
  standardCoilLengthM: string;
  insulationType: string;
  insulationLayers: string;
  insulationThicknessMm: string;
  insulationDensityKgM3: string;
  insulationOverlapPercent: string;
  finishedDiameterMm: string;
  finishedWidthMm: string;
  finishedThicknessMm: string;
  operatingTemperatureC: string;
  voltageV: string;
  currentA: string;
  currentType: "dc" | "ac";
  phase: "single" | "three";
  powerFactor: string;
  circuitLengthM: string;
  returnPath: "single" | "two-wire";
  application: string;
};

export type WireResults = {
  areaMm2: number | null;
  equivalentDiameterMm: number | null;
  finishedDiameterMm: number | null;
  finishedWidthMm: number | null;
  finishedThicknessMm: number | null;
  totalLengthM: number | null;
  coilCount: number | null;
  metalVolumeM3: number | null;
  metalWeightPerMkg: number | null;
  metalWeightPerMg: number | null;
  totalMetalWeightKg: number | null;
  resistancePerMOhm: number | null;
  resistancePerKmOhm: number | null;
  totalResistanceOhm: number | null;
  temperatureResistanceOhm: number | null;
  voltageDropV: number | null;
  voltageDropPercent: number | null;
  powerLossW: number | null;
  electricalPowerW: number | null;
  currentDensityAMm2: number | null;
  insulationVolumeM3: number | null;
  insulationWeightPerMkg: number | null;
  totalInsulationWeightKg: number | null;
  finishedWeightPerMkg: number | null;
  totalFinishedWeightKg: number | null;
  insulationReady: boolean;
  error: string | null;
};

const positive = (value: string) => {
  const number = Number(value);
  return Number.isFinite(number) && number > 0 ? number : null;
};
const finiteOrNull = (value: number | null) => value !== null && Number.isFinite(value) ? value : null;
const optionalPositive = (value: string) => value.trim() ? positive(value) : null;
const roundArea = (diameterMm: number) => Math.PI * diameterMm ** 2 / 4;
const roundedRectangleArea = (widthMm: number, thicknessMm: number, radiusMm: number) => {
  if (radiusMm <= 0) return widthMm * thicknessMm;
  if (radiusMm > Math.min(widthMm, thicknessMm) / 2) return null;
  return widthMm * thicknessMm - (4 - Math.PI) * radiusMm ** 2;
};

export function calculateWire(inputs: WireInputs): WireResults {
  const material = wireMaterials[inputs.material];
  let areaMm2: number | null = null;
  let equivalentDiameterMm: number | null = null;
  let error: string | null = null;
  if (inputs.shape === "round") {
    if (inputs.construction === "stranded") {
      const count = positive(inputs.strandCount);
      const strandDiameter = positive(inputs.strandDiameterMm);
      if (count && strandDiameter && Number.isInteger(count)) {
        areaMm2 = count * roundArea(strandDiameter);
        equivalentDiameterMm = Math.sqrt(4 * areaMm2 / Math.PI);
      } else error = "Enter a positive whole number of strands and each strand diameter to calculate metal area.";
    } else if (inputs.measurementMode === "diameter") {
      const diameter = positive(inputs.actualMeasuredDiameterMm) ?? positive(inputs.diameterMm);
      if (diameter) { equivalentDiameterMm = diameter; areaMm2 = roundArea(diameter); }
    } else {
      areaMm2 = positive(inputs.areaMm2);
      if (areaMm2) equivalentDiameterMm = Math.sqrt(4 * areaMm2 / Math.PI);
    }
  } else {
    const width = positive(inputs.widthMm);
    const thickness = positive(inputs.thicknessMm);
    if (width && thickness) {
      const radius = optionalPositive(inputs.cornerRadiusMm) ?? 0;
      areaMm2 = roundedRectangleArea(width, thickness, radius);
      if (areaMm2 === null) error = "Corner radius must not exceed half the smaller conductor dimension.";
    }
  }
  if (areaMm2 !== null && !Number.isFinite(areaMm2)) {
    areaMm2 = null;
    equivalentDiameterMm = null;
    error = "The entered dimensions exceed the calculator's numeric range.";
  }

  const validArea = areaMm2 !== null && areaMm2 > 0;
  const areaM2 = validArea ? areaMm2! * 1e-6 : null;
  const metalWeightPerMkg = areaM2 === null ? null : areaM2 * material.densityKgM3;
  const enteredLengthM = positive(inputs.length);
  const requestedLengthM = enteredLengthM === null ? null : finiteOrNull(enteredLengthM * (inputs.lengthUnit === "km" ? 1000 : 1));
  const targetWeight = optionalPositive(inputs.targetMetalWeightKg);
  const totalLengthM = inputs.targetMetalWeightKg.trim()
    ? (targetWeight && metalWeightPerMkg ? targetWeight / metalWeightPerMkg : null)
    : requestedLengthM;
  const totalMetalWeightKg = totalLengthM !== null && metalWeightPerMkg !== null ? totalLengthM * metalWeightPerMkg : null;
  const metalVolumeM3 = areaM2 !== null && totalLengthM !== null ? areaM2 * totalLengthM : null;
  const resistancePerMOhm = areaM2 === null ? null : material.resistivityOhmMAt20C / areaM2;
  const resistancePerKmOhm = resistancePerMOhm === null ? null : resistancePerMOhm * 1000;
  const totalResistanceOhm = resistancePerMOhm !== null && totalLengthM !== null ? resistancePerMOhm * totalLengthM : null;
  const operatingTemperature = inputs.operatingTemperatureC.trim() ? Number(inputs.operatingTemperatureC) : Number.NaN;
  const temperatureResistanceOhm = totalResistanceOhm !== null && Number.isFinite(operatingTemperature)
    ? totalResistanceOhm * (1 + material.temperatureCoefficientPerC * (operatingTemperature - 20)) : null;

  const insulationLayers = optionalPositive(inputs.insulationLayers);
  const nominalBuild = "nominalBuild" in inputs ? optionalPositive(String(inputs.nominalBuild)) : null;
  const insulationThickness = optionalPositive(inputs.insulationThicknessMm) ?? nominalBuild;
  const insulationDensity = optionalPositive(inputs.insulationDensityKgM3);
  const overlapValue = inputs.insulationOverlapPercent.trim() ? Number(inputs.insulationOverlapPercent) : null;
  const overlap = overlapValue !== null && Number.isFinite(overlapValue) && overlapValue >= 0 ? overlapValue : null;
  let finishedDiameterMm: number | null = null;
  let finishedWidthMm: number | null = null;
  let finishedThicknessMm: number | null = null;
  let insulationAreaMm2: number | null = null;
  if (validArea && inputs.shape === "round" && equivalentDiameterMm !== null) {
    const enteredFinishedDiameter = optionalPositive(inputs.finishedDiameterMm);
    const calculatedFinishedDiameter = insulationThickness && insulationLayers ? equivalentDiameterMm + 2 * insulationThickness * insulationLayers : null;
    finishedDiameterMm = enteredFinishedDiameter ?? calculatedFinishedDiameter;
    if (finishedDiameterMm !== null && finishedDiameterMm >= equivalentDiameterMm) insulationAreaMm2 = roundArea(finishedDiameterMm) - areaMm2!;
  } else if (validArea && inputs.shape === "rectangular") {
    const baseWidth = positive(inputs.widthMm)!;
    const baseThickness = positive(inputs.thicknessMm)!;
    const finishedWidth = optionalPositive(inputs.finishedWidthMm) ?? (insulationThickness && insulationLayers ? baseWidth + 2 * insulationThickness * insulationLayers : null);
    const finishedThickness = optionalPositive(inputs.finishedThicknessMm) ?? (insulationThickness && insulationLayers ? baseThickness + 2 * insulationThickness * insulationLayers : null);
    finishedWidthMm = finishedWidth;
    finishedThicknessMm = finishedThickness;
    if (finishedWidth !== null && finishedThickness !== null && finishedWidth >= baseWidth && finishedThickness >= baseThickness) {
      insulationAreaMm2 = finishedWidth * finishedThickness - areaMm2!;
    }
  }
  const paperInsulation = inputs.insulationType.toLowerCase().includes("paper");
  const overlapKnown = !paperInsulation || (overlap !== null && overlap < 100);
  const insulationReady = insulationAreaMm2 !== null && insulationAreaMm2 > 0 && insulationDensity !== null && overlapKnown;
  const insulationVolumeM3 = insulationReady && totalLengthM !== null ? insulationAreaMm2! * 1e-6 * totalLengthM : null;
  const overlapFactor = paperInsulation && overlap !== null && overlap < 100 ? 1 / (1 - overlap / 100) : 1;
  const insulationWeightPerMkg = insulationReady ? insulationAreaMm2! * 1e-6 * insulationDensity! * overlapFactor : null;
  const totalInsulationWeightKg = insulationWeightPerMkg !== null && totalLengthM !== null ? insulationWeightPerMkg * totalLengthM : null;
  const finishedWeightPerMkg = metalWeightPerMkg !== null && insulationWeightPerMkg !== null ? metalWeightPerMkg + insulationWeightPerMkg : null;
  const totalFinishedWeightKg = totalMetalWeightKg !== null && totalInsulationWeightKg !== null ? totalMetalWeightKg + totalInsulationWeightKg : null;

  const current = optionalPositive(inputs.currentA);
  const circuitLength = optionalPositive(inputs.circuitLengthM);
  const voltage = optionalPositive(inputs.voltageV);
  const powerFactorRaw = inputs.powerFactor.trim() ? Number(inputs.powerFactor) : null;
  const powerFactor = powerFactorRaw !== null && Number.isFinite(powerFactorRaw) && powerFactorRaw >= 0 && powerFactorRaw <= 1 ? powerFactorRaw : null;
  let voltageDropV: number | null = null;
  let voltageDropPercent: number | null = null;
  let powerLossW: number | null = null;
  let electricalPowerW: number | null = null;
  if (current && resistancePerMOhm !== null && circuitLength) {
    const temperatureFactor = Number.isFinite(operatingTemperature) ? 1 + material.temperatureCoefficientPerC * (operatingTemperature - 20) : 1;
    const circuitResistance = resistancePerMOhm * circuitLength * temperatureFactor;
    const pathFactor = inputs.returnPath === "two-wire" ? 2 : 1;
    if (inputs.currentType === "dc") voltageDropV = current * circuitResistance * pathFactor;
    if (inputs.currentType === "dc" || (inputs.currentType === "ac" && inputs.phase === "single")) {
      const lossPathFactor = pathFactor;
      powerLossW = current ** 2 * circuitResistance * lossPathFactor;
    } else if (inputs.currentType === "ac" && inputs.phase === "three") {
      powerLossW = 3 * current ** 2 * circuitResistance;
    }
    if (voltage && voltageDropV !== null) voltageDropPercent = voltageDropV / voltage * 100;
  }
  if (voltage && current) {
    if (inputs.currentType === "dc") electricalPowerW = voltage * current;
    else if (inputs.phase === "single" && powerFactor !== null) electricalPowerW = voltage * current * powerFactor;
    else if (inputs.phase === "three" && powerFactor !== null) electricalPowerW = Math.sqrt(3) * voltage * current * powerFactor;
  }
  const coilCountInput = optionalPositive(inputs.coils);
  const standardCoilLength = optionalPositive(inputs.standardCoilLengthM);
  const coilCount = standardCoilLength && totalLengthM !== null
    ? Math.ceil(totalLengthM / standardCoilLength)
    : coilCountInput;
  if (!error) {
    const invalidDimension = inputs.shape === "round"
      ? inputs.construction === "stranded"
        ? (inputs.strandCount.trim() !== "" && (!positive(inputs.strandCount) || !Number.isInteger(Number(inputs.strandCount)))) || (inputs.strandDiameterMm.trim() !== "" && !positive(inputs.strandDiameterMm))
        : inputs.measurementMode === "diameter"
          ? (inputs.diameterMm.trim() !== "" && !positive(inputs.diameterMm)) || (inputs.actualMeasuredDiameterMm.trim() !== "" && !positive(inputs.actualMeasuredDiameterMm))
          : inputs.areaMm2.trim() !== "" && !positive(inputs.areaMm2)
      : (inputs.widthMm.trim() !== "" && !positive(inputs.widthMm)) || (inputs.thicknessMm.trim() !== "" && !positive(inputs.thicknessMm));
    const invalidLength = inputs.length.trim() !== "" && !positive(inputs.length);
    const invalidTarget = inputs.targetMetalWeightKg.trim() !== "" && !positive(inputs.targetMetalWeightKg);
    const invalidTemperature = inputs.operatingTemperatureC.trim() !== "" && (!Number.isFinite(operatingTemperature) || operatingTemperature <= -273.15);
    const invalidOverlap = inputs.insulationOverlapPercent.trim() !== "" && (overlap === null || overlap >= 100);
    const invalidPowerFactor = inputs.powerFactor.trim() !== "" && (powerFactor === null);
    const invalidOptionalPositive = [inputs.voltageV, inputs.currentA, inputs.circuitLengthM, inputs.insulationThicknessMm, inputs.insulationDensityKgM3, inputs.finishedDiameterMm, inputs.finishedWidthMm, inputs.finishedThicknessMm, inputs.standardCoilLengthM]
      .some(value => value.trim() !== "" && !positive(value));
    const invalidCoils = inputs.coils.trim() !== "" && (!positive(inputs.coils) || !Number.isInteger(Number(inputs.coils)));
    const invalidLayers = inputs.insulationLayers.trim() !== "" && (!positive(inputs.insulationLayers) || !Number.isInteger(Number(inputs.insulationLayers)));
    const invalidCorner = inputs.cornerRadiusMm.trim() !== "" && (!Number.isFinite(Number(inputs.cornerRadiusMm)) || Number(inputs.cornerRadiusMm) < 0);
    if (invalidDimension) error = "Dimensions and strand count must be positive; strand count must be a whole number.";
    else if (invalidLength || invalidTarget) error = "Length and target weight must be greater than zero.";
    else if (invalidOptionalPositive || invalidCoils || invalidLayers || invalidCorner) error = "Optional numeric inputs must be positive and coil/layer counts must be whole numbers. Corner radius may be zero.";
    else if (invalidTemperature) error = "Temperature must be above absolute zero (-273.15 °C).";
    else if (invalidOverlap) error = "Paper overlap must be between 0 and less than 100 percent.";
    else if (invalidPowerFactor) error = "Power factor must be between 0 and 1.";
  }

  return {
    areaMm2: validArea ? areaMm2 : null,
    equivalentDiameterMm: finiteOrNull(equivalentDiameterMm),
    finishedDiameterMm: finiteOrNull(finishedDiameterMm),
    finishedWidthMm: finiteOrNull(finishedWidthMm),
    finishedThicknessMm: finiteOrNull(finishedThicknessMm),
    totalLengthM: finiteOrNull(totalLengthM),
    coilCount: finiteOrNull(coilCount),
    metalVolumeM3: finiteOrNull(metalVolumeM3),
    metalWeightPerMkg: finiteOrNull(metalWeightPerMkg),
    metalWeightPerMg: metalWeightPerMkg === null ? null : finiteOrNull(metalWeightPerMkg * 1000),
    totalMetalWeightKg: finiteOrNull(totalMetalWeightKg),
    resistancePerMOhm: finiteOrNull(resistancePerMOhm),
    resistancePerKmOhm: finiteOrNull(resistancePerKmOhm),
    totalResistanceOhm: finiteOrNull(totalResistanceOhm),
    temperatureResistanceOhm: finiteOrNull(temperatureResistanceOhm),
    voltageDropV: finiteOrNull(voltageDropV),
    voltageDropPercent: finiteOrNull(voltageDropPercent),
    powerLossW: finiteOrNull(powerLossW),
    electricalPowerW: finiteOrNull(electricalPowerW),
    currentDensityAMm2: current && validArea ? finiteOrNull(current / areaMm2!) : null,
    insulationVolumeM3: finiteOrNull(insulationVolumeM3),
    insulationWeightPerMkg: finiteOrNull(insulationWeightPerMkg),
    totalInsulationWeightKg: finiteOrNull(totalInsulationWeightKg),
    finishedWeightPerMkg: finiteOrNull(finishedWeightPerMkg),
    totalFinishedWeightKg: finiteOrNull(totalFinishedWeightKg),
    insulationReady,
    error: error ?? (paperInsulation && overlap !== null && overlap >= 100 ? "Paper overlap must be less than 100 percent for a material estimate." : null),
  };
}

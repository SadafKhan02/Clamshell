import { smartWireDefaults, smartWireFactoryConfig } from "./smart-wire-config";

export type SmartWireInputs = {
  material: "copper" | "aluminium";
  productMode: "single" | "multi";
  construction: "solid" | "stranded";
  coreCount: number;
  coreSizing: "same" | "different";
  diametersMm: string[];
  strandCounts: string[];
  strandDiametersMm: string[];
  areaOverridesMm2: string[];
  resistanceOverridesOhmKm: string[];
  layFactors: string[];
  length: string;
  lengthUnit: "m" | "km";
  operatingTemperatureC: string;
  insulationThicknessMm: string;
  insulationDensityKgM3: string;
  fillerMassKgPerKm: string;
  innerSheathMassKgPerKm: string;
  outerSheathMassKgPerKm: string;
  otherComponentMassKgPerKm: string;
  tolerancePercent: string;
  reelLengthM: string;
  reelWeightKg: string;
  packagingWeightKg: string;
  reelLengthMm: string;
  reelWidthMm: string;
  reelHeightMm: string;
  vehicleName: string;
  circuitType: "dc" | "single-phase" | "three-phase";
  dcReturnPath: "single" | "two-wire";
  loadedCores: string;
  voltageV: string;
  currentA: string;
  powerFactor: string;
  oneWayLengthM: string;
  reactanceOhmKm: string;
  installationMethod: string;
  insulationType: string;
  ambientTemperatureC: string;
  groupingFactor: string;
};

export type SmartWireResults = {
  error: string | null;
  physicalCoreCount: number;
  lengthM: number | null;
  coreAreasMm2: (number | null)[];
  coreResistanceOhmKm20C: (number | null)[];
  totalMetalAreaMm2: number | null;
  conductorWeightKg: number | null;
  conductorWeightMinKg: number | null;
  conductorWeightMaxKg: number | null;
  estimatedInsulationWeightKg: number | null;
  finishedCableWeightKg: number | null;
  reelCount: number | null;
  grossShipmentWeightKg: number | null;
  shipmentVolumeM3: number | null;
  suggestedVehicle: string | null;
  resistanceAtTemperatureOhmKm: (number | null)[];
  voltageDropV: number | null;
  voltageDropPercent: number | null;
  currentCapacityA: number | null;
  currentCapacityStandard: string | null;
  missingFinishedWeightInputs: string[];
};

const numberOrNull = (text: string | undefined) => {
  if (text === undefined || text.trim() === "") return null;
  const value = Number(text);
  return Number.isFinite(value) ? value : null;
};
const positiveOrNull = (text: string | undefined) => {
  const value = numberOrNull(text);
  return value !== null && value > 0 ? value : null;
};
const circleArea = (diameter: number) => Math.PI * diameter * diameter / 4;
const finite = (value: number) => Number.isFinite(value) ? value : null;

export function calculateSmartWire(inputs: SmartWireInputs): SmartWireResults {
  const physicalCoreCount = inputs.productMode === "single" ? 1 : Math.ceil(inputs.coreCount);
  const material = smartWireDefaults.materials[inputs.material];
  const lengthInput = positiveOrNull(inputs.length);
  const lengthM = lengthInput === null ? null : lengthInput * (inputs.lengthUnit === "km" ? 1000 : 1);
  const temperature = numberOrNull(inputs.operatingTemperatureC) ?? 20;
  const tolerance = numberOrNull(inputs.tolerancePercent);
  const errors: string[] = [];
  const coreAreasMm2: (number | null)[] = [];
  const coreResistanceOhmKm20C: (number | null)[] = [];
  const resistanceAtTemperatureOhmKm: (number | null)[] = [];
  let conductorWeightKg: number | null = lengthM === null ? null : 0;
  let totalMetalAreaMm2: number | null = 0;

  if (!Number.isInteger(physicalCoreCount) || physicalCoreCount < 1) errors.push("Enter a valid positive whole number of conductors/cores.");
  if (inputs.productMode === "multi" && (!Number.isFinite(inputs.coreCount) || inputs.coreCount < 2 || (inputs.coreCount !== 3.5 && !Number.isInteger(inputs.coreCount)))) {
    errors.push("Choose 2, 3, 3.5, 4, or enter a whole-number custom core count of at least 2.");
  }
  if (lengthInput === null) errors.push("Enter a length greater than zero.");
  if (temperature <= -273.15) errors.push("Operating temperature must be above absolute zero.");
  if (tolerance !== null && (tolerance < 0 || tolerance > 100)) errors.push("Manufacturing tolerance must be between 0 and 100%.");
  const ambient = numberOrNull(inputs.ambientTemperatureC);
  const grouping = numberOrNull(inputs.groupingFactor);
  if (ambient !== null && ambient <= -273.15) errors.push("Ambient temperature must be above absolute zero.");
  if (grouping !== null && (grouping <= 0 || grouping > 1)) errors.push("Grouping / derating factor must be greater than 0 and no greater than 1.");
  const loadedInput = numberOrNull(inputs.loadedCores);
  if (loadedInput !== null && (!Number.isInteger(loadedInput) || loadedInput < 1 || loadedInput > physicalCoreCount)) errors.push("Loaded conductor count must be a whole number within the physical core count.");

  for (let index = 0; index < physicalCoreCount; index += 1) {
    const sourceIndex = inputs.coreSizing === "same" ? 0 : index;
    const diameter = positiveOrNull(inputs.diametersMm[sourceIndex]);
    const strandCount = positiveOrNull(inputs.strandCounts[sourceIndex]);
    const strandDiameter = positiveOrNull(inputs.strandDiametersMm[sourceIndex]);
    const areaOverride = positiveOrNull(inputs.areaOverridesMm2[sourceIndex]);
    const resistanceOverride = positiveOrNull(inputs.resistanceOverridesOhmKm[sourceIndex]);
    const layFactor = positiveOrNull(inputs.layFactors[sourceIndex]) ?? 1;
    let area = areaOverride;

    if (area === null && inputs.construction === "stranded" && strandCount && strandDiameter && Number.isInteger(strandCount)) {
      area = strandCount * circleArea(strandDiameter);
    } else if (area === null && inputs.construction === "solid" && diameter) {
      area = circleArea(diameter);
    }

    if (inputs.construction === "solid" && diameter !== null && (diameter < smartWireDefaults.diameterRangeMm.min || diameter > smartWireDefaults.diameterRangeMm.max)) {
      errors.push(`Core ${index + 1}: bare conductor diameter must be between ${smartWireDefaults.diameterRangeMm.min} and ${smartWireDefaults.diameterRangeMm.max} mm.`);
      area = null;
    }

    if (area === null || area <= 0) {
      if (inputs.construction === "solid" && inputs.diametersMm[sourceIndex]?.trim() === "" && inputs.areaOverridesMm2[sourceIndex]?.trim() === "") errors.push(`Core ${index + 1}: enter a conductor area or validated conductor geometry.`);
      totalMetalAreaMm2 = null;
      conductorWeightKg = null;
      coreAreasMm2.push(null);
      coreResistanceOhmKm20C.push(null);
      resistanceAtTemperatureOhmKm.push(null);
      continue;
    }

    coreAreasMm2.push(area);
    if (totalMetalAreaMm2 !== null) totalMetalAreaMm2 += area;
    const theoreticalOhmKm = material.resistivityOhmMAt20C * 1000 / (area * 1e-6);
    const configuredResistance = smartWireFactoryConfig.verifiedResistanceOhmKm[inputs.material]?.find(row => row.areaMm2 === area)?.ohmKm;
    const resistance = resistanceOverride ?? configuredResistance ?? theoreticalOhmKm * (inputs.construction === "stranded" ? layFactor : 1);
    coreResistanceOhmKm20C.push(resistance);
    resistanceAtTemperatureOhmKm.push(resistance * (1 + material.temperatureCoefficientPerC * (temperature - 20)));

    if (conductorWeightKg !== null && lengthM !== null) {
      conductorWeightKg += area * 1e-6 * lengthM * material.densityKgM3 * (inputs.construction === "stranded" ? layFactor : 1);
    }
    if (inputs.construction === "stranded" && strandCount !== null && (!Number.isInteger(strandCount) || strandCount < 1)) {
      errors.push(`Core ${index + 1}: strand count must be a positive whole number.`);
    }
  }

  if (inputs.construction === "stranded") {
    for (let index = 0; index < physicalCoreCount; index += 1) {
      const sourceIndex = inputs.coreSizing === "same" ? 0 : index;
      if (!positiveOrNull(inputs.areaOverridesMm2[sourceIndex]) && (!positiveOrNull(inputs.strandCounts[sourceIndex]) || !Number.isInteger(Number(inputs.strandCounts[sourceIndex])) || !positiveOrNull(inputs.strandDiametersMm[sourceIndex]))) {
        errors.push(`Core ${index + 1}: enter strand count and individual strand diameter, or a calibrated metallic area override.`);
      }
    }
  }

  const insulationThickness = positiveOrNull(inputs.insulationThicknessMm);
  const insulationDensity = positiveOrNull(inputs.insulationDensityKgM3);
  const missingFinishedWeightInputs: string[] = [];
  if (insulationThickness === null) missingFinishedWeightInputs.push("core insulation thickness");
  if (insulationDensity === null) missingFinishedWeightInputs.push("verified insulation density");
  [
    ["filler mass", inputs.fillerMassKgPerKm],
    ["inner sheath mass", inputs.innerSheathMassKgPerKm],
    ["outer sheath mass", inputs.outerSheathMassKgPerKm],
  ].forEach(([label, value]) => { if (numberOrNull(value) === null || Number(value) < 0) missingFinishedWeightInputs.push(label as string); });

  let estimatedInsulationWeightKg: number | null = null;
  if (lengthM !== null && insulationThickness !== null && insulationDensity !== null && coreAreasMm2.every((area): area is number => area !== null)) {
    estimatedInsulationWeightKg = coreAreasMm2.reduce((sum, area, index) => {
      const equivalentDiameter = Math.sqrt(4 * area / Math.PI);
      const insulatedArea = circleArea(equivalentDiameter + 2 * insulationThickness) - area;
      const sourceIndex = inputs.coreSizing === "same" ? 0 : index;
      const lay = inputs.construction === "stranded" ? positiveOrNull(inputs.layFactors[sourceIndex]) ?? 1 : 1;
      return sum + insulatedArea * 1e-6 * lengthM * insulationDensity * lay;
    }, 0);
  }

  const allComponentsEntered = [inputs.fillerMassKgPerKm, inputs.innerSheathMassKgPerKm, inputs.outerSheathMassKgPerKm, inputs.otherComponentMassKgPerKm].every(value => numberOrNull(value) !== null && Number(value) >= 0);
  const finishedCableWeightKg = lengthM !== null && conductorWeightKg !== null && estimatedInsulationWeightKg !== null && allComponentsEntered
    ? conductorWeightKg + estimatedInsulationWeightKg + [inputs.fillerMassKgPerKm, inputs.innerSheathMassKgPerKm, inputs.outerSheathMassKgPerKm, inputs.otherComponentMassKgPerKm].reduce((sum, value) => sum + Number(value), 0) * lengthM / 1000
    : null;

  const reelLength = positiveOrNull(inputs.reelLengthM);
  const reelCount = lengthM !== null && reelLength !== null ? Math.ceil(lengthM / reelLength) : null;
  if (reelLength === null) missingFinishedWeightInputs.push("cable length per reel");
  if (positiveOrNull(inputs.reelWeightKg) === null) missingFinishedWeightInputs.push("reel weight");
  if (numberOrNull(inputs.packagingWeightKg) === null || Number(inputs.packagingWeightKg) < 0) missingFinishedWeightInputs.push("packaging weight (enter 0 if none)");
  const grossShipmentWeightKg = finishedCableWeightKg !== null && reelCount !== null && positiveOrNull(inputs.reelWeightKg) !== null && numberOrNull(inputs.packagingWeightKg) !== null
    ? finishedCableWeightKg + reelCount * Number(inputs.reelWeightKg) + Number(inputs.packagingWeightKg)
    : null;

  const reelLengthMm = positiveOrNull(inputs.reelLengthMm);
  const reelWidthMm = positiveOrNull(inputs.reelWidthMm);
  const reelHeightMm = positiveOrNull(inputs.reelHeightMm);
  const shipmentVolumeM3 = reelCount !== null && reelLengthMm && reelWidthMm && reelHeightMm
    ? reelCount * reelLengthMm * reelWidthMm * reelHeightMm / 1e9
    : null;

  const configuredVehicles = smartWireFactoryConfig.vehicleCategories;
  const eligibleVehicles = grossShipmentWeightKg === null ? [] : configuredVehicles
    .filter(vehicle => vehicle.maxPayloadKg >= grossShipmentWeightKg && (!vehicle.maxLoadingVolumeM3 || (shipmentVolumeM3 !== null && vehicle.maxLoadingVolumeM3 >= shipmentVolumeM3)))
    .sort((a, b) => a.maxPayloadKg - b.maxPayloadKg);
  const selectedVehicle = configuredVehicles.find(item => item.name === inputs.vehicleName);
  const suggestedVehicle = selectedVehicle
    ? (eligibleVehicles.some(item => item.name === selectedVehicle.name) ? selectedVehicle.name : null)
    : eligibleVehicles[0]?.name ?? null;

  const voltage = positiveOrNull(inputs.voltageV);
  const current = positiveOrNull(inputs.currentA);
  const oneWayLength = positiveOrNull(inputs.oneWayLengthM);
  const loaded = Math.max(1, Math.min(physicalCoreCount, Math.floor(positiveOrNull(inputs.loadedCores) ?? physicalCoreCount)));
  const loadedResistances = resistanceAtTemperatureOhmKm.slice(0, loaded).filter((value): value is number => value !== null);
  const conservativeResistance = loadedResistances.length === loaded ? Math.max(...loadedResistances) : null;
  const pf = numberOrNull(inputs.powerFactor);
  const x = positiveOrNull(inputs.reactanceOhmKm);
  let voltageDropV: number | null = null;
  if (current && oneWayLength && conservativeResistance !== null) {
    const resistanceOhm = conservativeResistance * oneWayLength / 1000;
    if (inputs.circuitType === "dc") {
      voltageDropV = current * resistanceOhm * (inputs.dcReturnPath === "two-wire" ? 2 : 1);
    } else if (pf !== null && pf >= 0 && pf <= 1) {
      const reactanceOhm = x === null ? null : x * oneWayLength / 1000;
      if (inputs.circuitType === "single-phase" && reactanceOhm !== null) {
        voltageDropV = 2 * current * (resistanceOhm * pf + reactanceOhm * Math.sqrt(1 - pf * pf));
      } else if (inputs.circuitType === "three-phase" && reactanceOhm !== null) {
        voltageDropV = Math.sqrt(3) * current * (resistanceOhm * pf + reactanceOhm * Math.sqrt(1 - pf * pf));
      }
    }
  }
  const voltageDropPercent = voltageDropV !== null && voltage !== null ? voltageDropV / voltage * 100 : null;

  const lookupArea = coreAreasMm2[0];
  const currentCapacityEntry = lookupArea === null || numberOrNull(inputs.ambientTemperatureC) === null || numberOrNull(inputs.groupingFactor) === null
    ? undefined
    : smartWireFactoryConfig.verifiedCurrentCapacity.find(row => row.material === inputs.material
      && row.construction === inputs.construction
      && row.areaMm2 === lookupArea
      && row.coresLoaded === loaded
      && row.installation === inputs.installationMethod
      && row.insulation === inputs.insulationType
      && row.ambientC === Number(inputs.ambientTemperatureC)
      && row.groupingFactor === Number(inputs.groupingFactor));
  const currentCapacityA = currentCapacityEntry?.ampacityA ?? null;
  return {
    error: errors.length ? [...new Set(errors)].join(" ") : null,
    physicalCoreCount,
    lengthM: finite(lengthM ?? Number.NaN),
    coreAreasMm2,
    coreResistanceOhmKm20C,
    totalMetalAreaMm2,
    conductorWeightKg: finite(conductorWeightKg ?? Number.NaN),
    conductorWeightMinKg: finite(conductorWeightKg === null ? Number.NaN : conductorWeightKg * (1 - (tolerance ?? 0) / 100)),
    conductorWeightMaxKg: finite(conductorWeightKg === null ? Number.NaN : conductorWeightKg * (1 + (tolerance ?? 0) / 100)),
    estimatedInsulationWeightKg: finite(estimatedInsulationWeightKg ?? Number.NaN),
    finishedCableWeightKg: finite(finishedCableWeightKg ?? Number.NaN),
    reelCount,
    grossShipmentWeightKg: finite(grossShipmentWeightKg ?? Number.NaN),
    shipmentVolumeM3: finite(shipmentVolumeM3 ?? Number.NaN),
    suggestedVehicle,
    resistanceAtTemperatureOhmKm,
    voltageDropV: finite(voltageDropV ?? Number.NaN),
    voltageDropPercent: finite(voltageDropPercent ?? Number.NaN),
    currentCapacityA,
    currentCapacityStandard: currentCapacityEntry?.standard ?? null,
    missingFinishedWeightInputs: [...new Set(missingFinishedWeightInputs)],
  };
}


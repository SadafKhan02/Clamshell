"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Cable, Clipboard, Download, Info, Layers3, Printer, RotateCcw, Zap,
} from "lucide-react";
import { calculateSmartWire, type SmartWireInputs } from "@/data/smart-wire-calculations";
import { smartWireDefaults, smartWireFactoryConfig } from "@/data/smart-wire-config";
import { wireMaterials } from "@/data/wire-materials";
import { WhatsAppShareButton } from "@/components/whatsapp-share-button";

type Mode = "simple" | "technical";
const quickDiameters = smartWireDefaults.diameterQuickSelectMm;
const configuredCoreOptions = smartWireFactoryConfig.supportedCoreConfigurations.filter(count => count >= 2);
const fieldClass = "mt-1 w-full rounded-xl border border-[#E3D7C8] bg-white px-3.5 py-3 text-sm text-[#1A1614] outline-none focus:ring-2 focus:ring-[#D96B4F]";
const labelClass = "block text-xs font-bold uppercase tracking-wide text-[#785135]";
const panelClass = "rounded-3xl border border-[#E3D7C8] bg-white p-5 shadow-sm sm:p-7";

const initial: SmartWireInputs = {
  material: "copper", productMode: "single", construction: "solid", coreCount: 1, coreSizing: "same",
  diametersMm: [""], strandCounts: [""], strandDiametersMm: [""], areaOverridesMm2: [""], resistanceOverridesOhmKm: [""], layFactors: ["1"],
  length: "", lengthUnit: "m", operatingTemperatureC: "20", insulationThicknessMm: "", insulationDensityKgM3: "",
  fillerMassKgPerKm: String(smartWireFactoryConfig.cableComponentMassKgPerKm.filler ?? ""), innerSheathMassKgPerKm: String(smartWireFactoryConfig.cableComponentMassKgPerKm.innerSheath ?? ""), outerSheathMassKgPerKm: String(smartWireFactoryConfig.cableComponentMassKgPerKm.outerSheath ?? ""), otherComponentMassKgPerKm: String(smartWireFactoryConfig.cableComponentMassKgPerKm.other ?? ""), tolerancePercent: "",
  reelLengthM: "", reelWeightKg: String(smartWireFactoryConfig.drumAndPackagingMassKg.emptyReel ?? ""), packagingWeightKg: String(smartWireFactoryConfig.drumAndPackagingMassKg.packaging ?? ""), reelLengthMm: "", reelWidthMm: "", reelHeightMm: "", vehicleName: "",
  circuitType: "dc", dcReturnPath: "two-wire", loadedCores: "1", voltageV: "", currentA: "", powerFactor: "1", oneWayLengthM: "", reactanceOhmKm: "", installationMethod: "",
  insulationType: "", ambientTemperatureC: "", groupingFactor: "1",
};

function NumericField({ label, value, onChange, unit, min = "0", max, step = "any", help }: { label: string; value: string; onChange: (value: string) => void; unit?: string; min?: string; max?: string; step?: string; help?: string }) {
  return <label className="block min-w-0"><span className={labelClass}>{label}{unit ? ` (${unit})` : ""}{help && <span className="group relative ml-1 inline-flex align-middle"><Info className="h-3.5 w-3.5 text-[#D96B4F]"/><span role="tooltip" className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 hidden w-60 -translate-x-1/2 rounded-lg bg-[#1A1614] p-2 text-left text-[11px] font-normal normal-case leading-4 text-white group-hover:block">{help}</span></span>}</span><input className={fieldClass} type="number" inputMode="decimal" min={min} max={max} step={step} value={value} onChange={event => onChange(event.target.value)} /></label>;
}

function Metric({ label, value, note }: { label: string; value: string; note?: string }) {
  return <div className="min-w-0 rounded-2xl border border-[#E3D7C8] bg-[#FAF7F2] p-4"><p className="text-xs font-medium text-[#6E635D]">{label}</p><p className="mt-1 break-words text-xl font-black text-[#D96B4F] sm:text-2xl">{value}</p>{note && <p className="mt-1 text-[11px] leading-4 text-[#785135]">{note}</p>}</div>;
}

function fmt(value: number | null | undefined, digits = 3) {
  return value === null || value === undefined || !Number.isFinite(value) ? "Not available" : value.toLocaleString("en-IN", { maximumFractionDigits: digits });
}

function reportText(inputs: SmartWireInputs, result: ReturnType<typeof calculateSmartWire>) {
  const physicalCoreCount = result.physicalCoreCount;
  const coreLines = Array.from({ length: physicalCoreCount }, (_, index) => {
    const sourceIndex = inputs.coreSizing === "same" ? 0 : index;
    return `Core ${index + 1}: ${inputs.construction === "solid" ? `${inputs.diametersMm[sourceIndex] || "not entered"} mm bare diameter` : `${inputs.strandCounts[sourceIndex] || "not entered"} strands × ${inputs.strandDiametersMm[sourceIndex] || "not entered"} mm; area override ${inputs.areaOverridesMm2[sourceIndex] || "none"} mm²`} | Area ${fmt(result.coreAreasMm2[index], 5)} mm² | R20 ${fmt(result.coreResistanceOhmKm20C[index], 5)} Ω/km`;
  }).join("\n");
  return [
    "CLAMSHELL INFRASTRUCTURE — SMART WIRE & CABLE ESTIMATE",
    `Material: ${wireMaterials[inputs.material].label}`,
    `Product: ${inputs.productMode === "single" ? "Single-core" : `${inputs.coreCount}-core`} ${inputs.construction}`,
    coreLines,
    `Required cable length: ${fmt(result.lengthM)} m`,
    `Total metallic area across cores: ${fmt(result.totalMetalAreaMm2, 5)} mm²`,
    `Theoretical conductor metal weight: ${fmt(result.conductorWeightKg)} kg`,
    `Conductor weight range with entered manufacturing tolerance: ${fmt(result.conductorWeightMinKg)} to ${fmt(result.conductorWeightMaxKg)} kg`,
    `Estimated core insulation weight: ${fmt(result.estimatedInsulationWeightKg)} kg`,
    `Estimated finished cable weight: ${fmt(result.finishedCableWeightKg)} kg`,
    `Reels: ${fmt(result.reelCount, 0)} | Gross shipment weight: ${fmt(result.grossShipmentWeightKg)} kg | Shipment volume: ${fmt(result.shipmentVolumeM3)} m3`,
    `Estimated vehicle category: ${result.suggestedVehicle ?? "Unavailable until verified vehicle data is configured"}`,
    `Circuit: ${inputs.circuitType} | Loaded conductors: ${inputs.loadedCores} | Current: ${inputs.currentA || "not entered"} A | Voltage: ${inputs.voltageV || "not entered"} V`,
    `Voltage drop: ${fmt(result.voltageDropV, 4)} V | Drop percentage: ${fmt(result.voltageDropPercent, 3)}%`,
    `Verified current capacity: ${result.currentCapacityA === null ? "Unavailable for this configuration" : `${result.currentCapacityA} A (${result.currentCapacityStandard})`}`,
    "Preliminary estimate only. Reference material properties are theoretical. Product standards, resistance, current capacity, insulation construction and transport suitability require verified factory data and technical review.",
  ].join("\n");
}

function createPdf(lines: string[]) {
  const safeLines = lines.flatMap(line => {
    const ascii = line.replace(/[^\x20-\x7E]/g, " ");
    const result: string[] = [];
    let current = "";
    for (const word of ascii.split(/\s+/)) {
      if (!word) continue;
      if (current && `${current} ${word}`.length > 92) { result.push(current); current = word; }
      else current = current ? `${current} ${word}` : word;
    }
    if (current) result.push(current);
    return result.map(row => row.replace(/([\\()])/g, "\\$1"));
  });
  const content = ["BT", "/F1 10 Tf", "48 790 Td", "14 TL", ...safeLines.map((line, index) => `${index ? "T* " : ""}(${line}) Tj`), "ET"].join("\n");
  const objects = ["<< /Type /Catalog /Pages 2 0 R >>", "<< /Type /Pages /Kids [3 0 R] /Count 1 >>", "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>", "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>", `<< /Length ${content.length} >>\nstream\n${content}\nendstream`];
  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((object, index) => { offsets.push(pdf.length); pdf += `${index + 1} 0 obj\n${object}\nendobj\n`; });
  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  offsets.slice(1).forEach(offset => { pdf += `${String(offset).padStart(10, "0")} 00000 n \n`; });
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
  return new Blob([pdf], { type: "application/pdf" });
}

export function WireTechnicalCalculator() {
  const [inputs, setInputs] = useState<SmartWireInputs>(initial);
  const [mode] = useState<Mode>("simple");
  const [feedback, setFeedback] = useState("");
  const result = useMemo(() => calculateSmartWire(inputs), [inputs]);
  const summary = useMemo(() => reportText(inputs, result), [inputs, result]);
  const whatsappMessage = [
    summary,
    "",
    "*Entered calculator details*",
    ...Object.entries(inputs)
      .filter(([, value]) => Array.isArray(value) ? value.some(item => item !== "") : value !== "")
      .map(([key, value]) => `${key.replace(/([A-Z])/g, " $1").replace(/^./, letter => letter.toUpperCase())}: ${Array.isArray(value) ? value.filter(Boolean).join(", ") : value}`),
  ].join("\n");

  function update<K extends keyof SmartWireInputs>(key: K, value: SmartWireInputs[K]) {
    setInputs(old => ({ ...old, [key]: value }));
    setFeedback("");
  }

  function updateInsulationType(value: string) {
    const configuredDensity = smartWireFactoryConfig.insulationDensityKgM3[value];
    setInputs(old => ({ ...old, insulationType: value, insulationDensityKgM3: configuredDensity === undefined ? old.insulationDensityKgM3 : String(configuredDensity) }));
    setFeedback("");
  }

  function selectFactoryArea(index: number, area: number) {
    const resistance = smartWireFactoryConfig.verifiedResistanceOhmKm[inputs.material]?.find(row => row.areaMm2 === area)?.ohmKm;
    const areas = [...inputs.areaOverridesMm2];
    const resistances = [...inputs.resistanceOverridesOhmKm];
    areas[index] = String(area);
    resistances[index] = resistance === undefined ? "" : String(resistance);
    setInputs(old => ({ ...old, areaOverridesMm2: areas, resistanceOverridesOhmKm: resistances }));
  }

  function selectStrandConfiguration(index: number, configuration: (typeof smartWireFactoryConfig.strandConfigurations)[number]) {
    const counts = [...inputs.strandCounts];
    const diameters = [...inputs.strandDiametersMm];
    const layFactors = [...inputs.layFactors];
    counts[index] = String(configuration.strandCount);
    diameters[index] = String(configuration.strandDiameterMm);
    layFactors[index] = String(configuration.layFactor ?? 1);
    setInputs(old => ({ ...old, construction: "stranded", strandCounts: counts, strandDiametersMm: diameters, layFactors }));
  }

  function updateCoreArray(key: "diametersMm" | "strandCounts" | "strandDiametersMm" | "areaOverridesMm2" | "resistanceOverridesOhmKm" | "layFactors", index: number, value: string) {
    const size = inputs.productMode === "single" ? 1 : Math.ceil(inputs.coreCount);
    const next = Array.from({ length: size }, (_, i) => inputs[key][i] ?? "");
    next[index] = value;
    update(key, next);
  }

  function setProductMode(productMode: SmartWireInputs["productMode"]) {
    const nextCount = productMode === "single" ? 1 : Math.max(2, inputs.coreCount);
    const count = Math.ceil(nextCount);
    const resize = (values: string[], fallback: string) => Array.from({ length: count }, (_, i) => values[i] ?? values[0] ?? fallback);
    setInputs(old => ({ ...old, productMode, coreCount: nextCount, loadedCores: String(nextCount === 3.5 ? 3 : count), diametersMm: resize(old.diametersMm, "1"), strandCounts: resize(old.strandCounts, "7"), strandDiametersMm: resize(old.strandDiametersMm, "0.38"), areaOverridesMm2: resize(old.areaOverridesMm2, ""), resistanceOverridesOhmKm: resize(old.resistanceOverridesOhmKm, ""), layFactors: resize(old.layFactors, "1") }));
  }

  function changeCoreCount(value: number) {
    const count = Math.ceil(value);
    const resize = (values: string[]) => Array.from({ length: count }, (_, index) => values[index] ?? values[0] ?? "");
    setInputs(old => ({ ...old, coreCount: value, coreSizing: "same", loadedCores: String(value === 3.5 ? 3 : count), diametersMm: resize(old.diametersMm), strandCounts: resize(old.strandCounts), strandDiametersMm: resize(old.strandDiametersMm), areaOverridesMm2: resize(old.areaOverridesMm2), resistanceOverridesOhmKm: resize(old.resistanceOverridesOhmKm), layFactors: resize(old.layFactors) }));
  }

  function reset() { setInputs(initial); setFeedback(""); }
  async function copySpecs() {
    try { await navigator.clipboard.writeText(summary); setFeedback("Specifications copied."); }
    catch { setFeedback("Copy is unavailable in this browser. Select and copy the specification summary below."); }
  }
  function downloadPdf() {
    const url = URL.createObjectURL(createPdf(summary.split("\n")));
    const anchor = document.createElement("a"); anchor.href = url; anchor.download = "clamshell-smart-wire-cable-estimate.pdf"; anchor.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  const coreRows = Array.from({ length: result.physicalCoreCount }, (_, index) => index);
  const inputCoreRows = [0];
  const vehicle = smartWireFactoryConfig.vehicleCategories.find(item => item.name === inputs.vehicleName);
  const selectedQuick = (index: number) => (quickDiameters as readonly number[]).includes(Number(inputs.diametersMm[index]));

  return <section className="w-full border-b border-[#E3D7C8] bg-[#FFFDFB] py-8 sm:py-10 print:bg-white">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center justify-end gap-2">
        <WhatsAppShareButton message={whatsappMessage} />
        <button type="button" onClick={downloadPdf} className="inline-flex items-center gap-2 rounded-xl bg-[#2F7A49] px-3 py-2.5 text-xs font-bold text-white hover:bg-[#24633B]"><Download className="h-4 w-4"/>PDF report</button>
        <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-xl border border-[#D5E4D8] px-3 py-2.5 text-xs font-bold text-[#29543A] hover:bg-[#EFF7F1]"><Printer className="h-4 w-4"/>Print</button>
        <button type="button" onClick={copySpecs} className="inline-flex items-center gap-2 rounded-xl border border-[#D5E4D8] px-3 py-2.5 text-xs font-bold text-[#29543A] hover:bg-[#EFF7F1]"><Clipboard className="h-4 w-4"/>Copy specs</button>
        <button type="button" onClick={reset} className="inline-flex items-center gap-2 rounded-xl border border-[#E3D7C8] bg-white px-4 py-2.5 text-xs font-semibold text-[#573A29] hover:bg-[#F6F1EC]"><RotateCcw className="h-4 w-4"/>Reset</button>
        {feedback && <span role="status" className="text-xs text-[#29543A]">{feedback}</span>}
      </div>

      <div className="grid min-w-0 grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        <div className="min-w-0 space-y-5">
          <section className={panelClass} aria-labelledby="wire-input-heading">
            <h3 id="wire-input-heading" className="mb-5 flex items-center gap-2 text-lg font-bold text-[#1A1614]"><Cable className="h-5 w-5 text-[#2F7A49]"/>Wire and cable details</h3>
            <div className="min-w-0 space-y-5">
              <div><span className={labelClass}>Conductor material</span><div className="mt-2 grid grid-cols-2 gap-3">
                {(["copper", "aluminium"] as const).map(material => <button key={material} type="button" aria-pressed={inputs.material === material} onClick={() => update("material", material)} className={`rounded-2xl border p-4 text-left transition-all ${inputs.material === material ? "border-[#2F7A49] bg-[#EFF7F1] ring-1 ring-[#2F7A49]" : "border-[#E3D7C8] bg-white hover:border-[#2F7A49]"}`}><svg viewBox="0 0 90 42" aria-hidden="true" className="mb-2 h-10 w-full"><circle cx="22" cy="21" r="14" fill={material === "copper" ? "#C97951" : "#AAB8C2"}/><circle cx="22" cy="21" r="7" fill={material === "copper" ? "#F4C8A2" : "#E9EFF2"}/><path d="M40 13h42M40 21h34M40 29h26" stroke={material === "copper" ? "#C97951" : "#8B9CA8"} strokeWidth="3" strokeLinecap="round"/></svg><span className="font-bold text-[#1A1614]">{wireMaterials[material].label}</span><span className="mt-1 block text-[11px] text-[#6E635D]">{wireMaterials[material].densityKgM3.toLocaleString()} kg/m³ · theoretical reference</span></button>)}
              </div></div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block"><span className={labelClass}>Product type</span><select className={fieldClass} value={inputs.productMode} onChange={event => setProductMode(event.target.value as SmartWireInputs["productMode"])}><option value="single">Single-core cable</option><option value="multi">Multi-core cable</option></select></label>
                {inputs.productMode === "multi" && <label className="block"><span className={labelClass}>Number of cores</span><select className={fieldClass} value={configuredCoreOptions.includes(inputs.coreCount) ? String(inputs.coreCount) : "custom"} onChange={event => changeCoreCount(event.target.value === "custom" ? 5 : Number(event.target.value))}>{configuredCoreOptions.map(count => <option key={count} value={count}>{count}</option>)}<option value="custom">Custom count…</option></select></label>}
              </div>
              {inputs.productMode === "multi" && !configuredCoreOptions.includes(inputs.coreCount) && <NumericField label="Custom core count" value={String(inputs.coreCount)} min="2" step="1" onChange={value => changeCoreCount(Math.max(2, Math.floor(Number(value) || 2)))}/>}
              {inputs.productMode === "multi" && inputs.coreCount === 3.5 && <p className="rounded-xl border border-[#E3D7C8] bg-[#FAF7F2] p-3 text-xs leading-5 text-[#573A29]">A 3.5-core cable has four physical conductors. This simple estimate applies the entered diameter to all four; verify the reduced neutral size and finished cable weight against factory data.</p>}

              <div className="space-y-4">{inputCoreRows.map(index => {
                const inputIndex = inputs.coreSizing === "same" ? 0 : index;
                return <div key={index} className="rounded-2xl border border-[#E3D7C8] bg-[#FAF7F2] p-4">
                  {inputs.productMode === "multi" && <h4 className="mb-3 text-sm font-bold text-[#1A1614]">All cores use the same conductor size</h4>}
                  {mode === "technical" && <div className="mb-4"><span className={labelClass}>Conductor construction</span><div className="mt-2 flex gap-2">{(["solid", "stranded"] as const).map(type => <button key={type} type="button" aria-pressed={inputs.construction === type} onClick={() => update("construction", type)} className={`rounded-lg border px-3 py-2 text-xs font-semibold capitalize ${inputs.construction === type ? "border-[#2F7A49] bg-[#EFF7F1] text-[#24633B]" : "border-[#E3D7C8] bg-white"}`}>{type}</button>)}</div></div>}
                  {inputs.construction === "solid" ? <div className="grid gap-3 sm:grid-cols-[1fr_150px]"><label className="block"><span className={labelClass}>Conductor Diameter (mm)</span><select className={fieldClass} value={selectedQuick(inputIndex) ? String(inputs.diametersMm[inputIndex]) : "custom"} onChange={event => { if (event.target.value !== "custom") updateCoreArray("diametersMm", inputIndex, event.target.value); }}><option value="custom">Custom decimal…</option>{quickDiameters.map(diameter => <option key={diameter} value={diameter}>{diameter} mm</option>)}</select><span className="mt-1 block text-[11px] text-[#6E635D]">Bare metallic diameter, excluding insulation.</span></label><NumericField label="Custom diameter" value={inputs.diametersMm[inputIndex] ?? ""} min={String(smartWireDefaults.diameterRangeMm.min)} max={String(smartWireDefaults.diameterRangeMm.max)} step="0.01" onChange={value => updateCoreArray("diametersMm", inputIndex, value)}/></div> : <div className="grid gap-3 sm:grid-cols-2"><NumericField label="Number of strands" value={inputs.strandCounts[inputIndex] ?? ""} min="1" step="1" onChange={value => updateCoreArray("strandCounts", inputIndex, value)}/><NumericField label="Individual strand diameter" unit="mm" value={inputs.strandDiametersMm[inputIndex] ?? ""} min="0.01" max="10" step="0.01" onChange={value => updateCoreArray("strandDiametersMm", inputIndex, value)}/></div>}
                  {mode === "technical" && <div className="mt-4 grid gap-3 sm:grid-cols-2"><NumericField label="Factory-calibrated metallic area" unit="mm²" value={inputs.areaOverridesMm2[inputIndex] ?? ""} min="0.000001" step="any" help="Optional override for compacted or irregular conductors, from verified factory data." onChange={value => updateCoreArray("areaOverridesMm2", inputIndex, value)}/><NumericField label="Factory resistance reference" unit="Ω/km" value={inputs.resistanceOverridesOhmKm[inputIndex] ?? ""} min="0.000001" step="any" help="Optional verified resistance reference; leave blank for a theoretical material estimate." onChange={value => updateCoreArray("resistanceOverridesOhmKm", inputIndex, value)}/>{inputs.construction === "stranded" && <NumericField label="Lay factor" value={inputs.layFactors[inputIndex] ?? "1"} min="1" step="0.001" help="Use a factory-calibrated strand lay factor. Blank uses 1.00 and excludes lay allowance." onChange={value => updateCoreArray("layFactors", inputIndex, value)}/>}</div>}
                  {mode === "technical" && smartWireFactoryConfig.supportedNominalAreasMm2.length > 0 && <div className="mt-3"><span className={labelClass}>Factory-approved nominal area</span><div className="mt-2 flex flex-wrap gap-2">{smartWireFactoryConfig.supportedNominalAreasMm2.map(area => <button key={area} type="button" onClick={() => selectFactoryArea(inputIndex, area)} className="rounded-lg border border-[#D5E4D8] bg-white px-3 py-2 text-xs font-semibold text-[#29543A] hover:bg-[#EFF7F1]">{area} mm²</button>)}</div></div>}
                  {mode === "technical" && inputs.construction === "stranded" && smartWireFactoryConfig.strandConfigurations.length > 0 && <div className="mt-3"><span className={labelClass}>Configured strand construction</span><div className="mt-2 flex flex-wrap gap-2">{smartWireFactoryConfig.strandConfigurations.map(configuration => <button key={configuration.label} type="button" onClick={() => selectStrandConfiguration(inputIndex, configuration)} className="rounded-lg border border-[#D5E4D8] bg-white px-3 py-2 text-xs font-semibold text-[#29543A] hover:bg-[#EFF7F1]">{configuration.label}</button>)}</div></div>}
                </div>;
              })}</div>
              <div className="grid gap-4 sm:grid-cols-2"><NumericField label="Required cable length" unit={inputs.lengthUnit} value={inputs.length} min="0.000001" onChange={value => update("length", value)}/><label className="block"><span className={labelClass}>Length unit</span><select className={fieldClass} value={inputs.lengthUnit} onChange={event => update("lengthUnit", event.target.value as SmartWireInputs["lengthUnit"])}><option value="m">Meters</option><option value="km">Kilometers</option></select></label></div>
              {mode === "technical" && <>
                <div className="grid gap-4 sm:grid-cols-2"><NumericField label="Operating conductor temperature" unit="°C" value={inputs.operatingTemperatureC} min="-273.14" step="0.1" onChange={value => update("operatingTemperatureC", value)}/><NumericField label="Manufacturing weight tolerance" unit="%" value={inputs.tolerancePercent} min="0" max="100" step="0.1" help="Optional factory-confirmed tolerance. The nominal theoretical weight remains shown separately." onChange={value => update("tolerancePercent", value)}/></div>
                <p className="rounded-xl border border-[#E3D7C8] bg-[#FAF7F2] p-3 text-xs leading-5 text-[#6E635D]">Reference dimensions are not standard product sizes. The factory nominal area catalogue is not configured, so no diameter is represented as an approved catalogue size.</p>
              </>}
            </div>
          </section>

          {mode === "technical" && <>
            <section className={panelClass}><h3 className="mb-2 flex items-center gap-2 text-lg font-bold text-[#1A1614]"><Layers3 className="h-5 w-5 text-[#2F7A49]"/>Cable build and shipment</h3><p className="mb-5 text-xs leading-5 text-[#6E635D]">Enter confirmed factory masses and dimensions. Finished cable and gross shipment weights stay unavailable until every required component is supplied.</p>
              <div className="grid gap-4 sm:grid-cols-2"><label className="block"><span className={labelClass}>Core insulation thickness (mm)</span><input className={fieldClass} type="number" min="0.000001" step="0.001" value={inputs.insulationThicknessMm} onChange={event => update("insulationThicknessMm", event.target.value)}/></label><label className="block"><span className={labelClass}>Insulation type / factory designation</span><input className={fieldClass} list="smart-wire-insulation-types" value={inputs.insulationType} onChange={event => updateInsulationType(event.target.value)} placeholder="Enter verified insulation type"/><datalist id="smart-wire-insulation-types">{Object.keys(smartWireFactoryConfig.insulationDensityKgM3).map(type => <option key={type} value={type}/>)}</datalist></label><NumericField label="Verified insulation density" unit="kg/m³" value={inputs.insulationDensityKgM3} min="0.000001" onChange={value => update("insulationDensityKgM3", value)}/><NumericField label="Filler mass" unit="kg/km" value={inputs.fillerMassKgPerKm} min="0" onChange={value => update("fillerMassKgPerKm", value)}/><NumericField label="Inner sheath mass" unit="kg/km" value={inputs.innerSheathMassKgPerKm} min="0" onChange={value => update("innerSheathMassKgPerKm", value)}/><NumericField label="Outer sheath mass" unit="kg/km" value={inputs.outerSheathMassKgPerKm} min="0" onChange={value => update("outerSheathMassKgPerKm", value)}/><NumericField label="Other component mass" unit="kg/km" value={inputs.otherComponentMassKgPerKm} min="0" onChange={value => update("otherComponentMassKgPerKm", value)}/><NumericField label="Cable length per reel" unit="m" value={inputs.reelLengthM} min="0.01" onChange={value => update("reelLengthM", value)}/><NumericField label="Empty reel/drum weight" unit="kg each" value={inputs.reelWeightKg} min="0.01" onChange={value => update("reelWeightKg", value)}/><NumericField label="Packaging weight" unit="kg total" value={inputs.packagingWeightKg} min="0" onChange={value => update("packagingWeightKg", value)}/></div><p className="mt-3 text-xs leading-5 text-[#6E635D]">Enter 0 kg/km for fillers or sheath layers that are not part of this cable build. Use verified factory weights.</p>
              <details className="mt-4 rounded-xl border border-[#E3D7C8] bg-[#FAF7F2] p-4"><summary className="cursor-pointer text-sm font-bold text-[#573A29]">Drum size and transport settings</summary><div className="mt-4 grid gap-4 sm:grid-cols-3"><NumericField label="Drum length" unit="mm" value={inputs.reelLengthMm} min="0.01" onChange={value => update("reelLengthMm", value)}/><NumericField label="Drum width" unit="mm" value={inputs.reelWidthMm} min="0.01" onChange={value => update("reelWidthMm", value)}/><NumericField label="Drum height" unit="mm" value={inputs.reelHeightMm} min="0.01" onChange={value => update("reelHeightMm", value)}/></div>{smartWireFactoryConfig.vehicleCategories.length > 0 ? <label className="mt-4 block"><span className={labelClass}>Configured vehicle category</span><select className={fieldClass} value={inputs.vehicleName} onChange={event => update("vehicleName", event.target.value)}><option value="">Auto estimate from configured payload</option>{smartWireFactoryConfig.vehicleCategories.map(item => <option key={item.name}>{item.name}</option>)}</select></label> : <p className="mt-3 text-xs text-[#6E635D]">Vehicle categories are not configured yet. Add verified payload and volume limits to the factory configuration before showing a vehicle estimate.</p>}</details>
              <p className="mt-3 text-xs leading-5 text-[#6E635D]">Final vehicle selection depends on legal payload, load dimensions, road rules and loading restrictions.</p>
            </section>
            <section className={panelClass}><h3 className="mb-2 flex items-center gap-2 text-lg font-bold text-[#1A1614]"><Zap className="h-5 w-5 text-[#2F7A49]"/>Electrical performance</h3><p className="mb-5 text-xs leading-5 text-[#6E635D]">Theoretical resistance uses the selected material reference and operating temperature. Current capacity is only displayed when verified factory data is configured.</p>
              <div className="grid gap-4 sm:grid-cols-2"><label className="block"><span className={labelClass}>Circuit type</span><select className={fieldClass} value={inputs.circuitType} onChange={event => update("circuitType", event.target.value as SmartWireInputs["circuitType"])}><option value="dc">DC</option><option value="single-phase">Single-phase AC</option><option value="three-phase">Three-phase AC</option></select></label><NumericField label="Loaded conductors" value={inputs.loadedCores} min="1" step="1" onChange={value => update("loadedCores", value)}/><NumericField label="Supply voltage" unit="V" value={inputs.voltageV} min="0.01" onChange={value => update("voltageV", value)}/><NumericField label="Operating current" unit="A" value={inputs.currentA} min="0.01" onChange={value => update("currentA", value)}/><NumericField label="One-way cable length" unit="m" value={inputs.oneWayLengthM} min="0.01" onChange={value => update("oneWayLengthM", value)}/>{inputs.circuitType !== "dc" && <><NumericField label="Power factor" value={inputs.powerFactor} min="0" max="1" step="0.01" onChange={value => update("powerFactor", value)}/><NumericField label="Verified reactance" unit="Ω/km" value={inputs.reactanceOhmKm} min="0.000001" help="Required for AC voltage-drop estimate; use a verified product or engineering reference." onChange={value => update("reactanceOhmKm", value)}/></>}</div>
              {inputs.circuitType === "dc" && <label className="mt-4 block"><span className={labelClass}>DC return path</span><select className={fieldClass} value={inputs.dcReturnPath} onChange={event => update("dcReturnPath", event.target.value as SmartWireInputs["dcReturnPath"])}><option value="two-wire">Two-wire circuit (outgoing and return conductor)</option><option value="single">Single conductor path</option></select></label>}
              <label className="mt-4 block"><span className={labelClass}>Installation method</span><input className={fieldClass} value={inputs.installationMethod} onChange={event => update("installationMethod", event.target.value)} placeholder="Enter installation details for the technical enquiry"/></label>
              <div className="mt-4 grid gap-4 sm:grid-cols-2"><NumericField label="Ambient temperature" unit="°C" value={inputs.ambientTemperatureC} min="-273.14" step="0.1" onChange={value => update("ambientTemperatureC", value)}/><NumericField label="Grouping / derating factor" value={inputs.groupingFactor} min="0.01" max="1" step="0.01" onChange={value => update("groupingFactor", value)}/></div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2"><Metric label="Voltage drop" value={result.voltageDropV === null ? "Not available" : `${fmt(result.voltageDropV, 4)} V`} note={inputs.circuitType !== "dc" && !inputs.reactanceOhmKm ? "AC reactance is required for this estimate." : "Temperature-corrected theoretical resistance."}/><Metric label="Voltage drop percentage" value={result.voltageDropPercent === null ? "Not available" : `${fmt(result.voltageDropPercent, 3)}%`}/><Metric label="Verified current capacity" value={result.currentCapacityA === null ? "Unavailable" : `${result.currentCapacityA} A`} note={result.currentCapacityA === null ? "Verified current capacity is unavailable for this configuration. Contact our technical team." : "Matched verified factory reference."}/><Metric label="Resistance at operating temperature" value={result.resistanceAtTemperatureOhmKm[0] === null ? "Not available" : `${fmt(result.resistanceAtTemperatureOhmKm[0], 5)} Ω/km`} note={`Reference at ${inputs.operatingTemperatureC || "20"} °C; product tolerances require confirmation.`}/></div>
              <p className="mt-4 rounded-xl border border-[#E3D7C8] bg-[#FAF7F2] p-3 text-xs leading-5 text-[#573A29]">Current capacity cannot be inferred safely from diameter alone. It depends on conductor construction, insulation, loaded core count, installation, ambient temperature, grouping and derating conditions.</p>
            </section>
          </>}
        </div>

        <div className="min-w-0 space-y-5">
          <section className={panelClass} aria-labelledby="wire-results-heading"><div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E3D7C8] pb-4"><div><span className="text-xs font-bold uppercase tracking-wider text-[#2F7A49]">Live estimate</span><h3 id="wire-results-heading" className="mt-1 text-xl font-extrabold text-[#1A1614]">Your cable summary</h3></div><span className="rounded-full bg-[#EFF7F1] px-3 py-1 text-[10px] font-bold text-[#24633B]">THEORETICAL · REFERENCE DATA</span></div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2"><Metric label="Conductor area" value={fmt(result.totalMetalAreaMm2, 5) === "Not available" ? "Not available" : `${fmt(result.totalMetalAreaMm2, 5)} mm²`} note="Metallic area summed across physical cores."/><Metric label="Conductor weight" value={result.conductorWeightKg === null ? "Not available" : `${fmt(result.conductorWeightKg)} kg`} note={result.conductorWeightKg === null || inputs.tolerancePercent === "" ? "Theoretical metal weight; strand lay factor applied when entered." : `Estimated manufacturing range: ${fmt(result.conductorWeightMinKg)}–${fmt(result.conductorWeightMaxKg)} kg.`}/><Metric label="Electrical performance" value={result.resistanceAtTemperatureOhmKm[0] === null ? "Not available" : `${fmt(result.resistanceAtTemperatureOhmKm[0], 5)} Ω/km`} note={`At ${inputs.operatingTemperatureC || "20"} °C · current capacity ${result.currentCapacityA === null ? "unavailable" : `${result.currentCapacityA} A`}.`}/></div>
            {result.error && <p role="alert" className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800">{result.error}</p>}
<div className="mt-5 overflow-x-auto rounded-2xl border border-[#E3D7C8]"><table className="w-full min-w-[34rem] text-left text-xs"><caption className="px-4 py-3 text-left font-bold text-[#1A1614]">Per-conductor specification breakdown</caption><thead className="bg-[#FAF7F2] text-[#785135]"><tr><th className="p-3">Core</th><th className="p-3">Diameter</th><th className="p-3">Area</th><th className="p-3">Resistance at 20°C</th></tr></thead><tbody>{coreRows.map(index => <tr key={index} className="border-t border-[#E3D7C8]"><th className="p-3 font-semibold">{index + 1}</th><td className="p-3">{inputs.construction === "solid" ? `${inputs.diametersMm[0] || "—"} mm` : `${inputs.strandCounts[0] || "—"} × ${inputs.strandDiametersMm[0] || "—"} mm strands`}</td><td className="p-3">{result.coreAreasMm2[index] === null ? "—" : `${fmt(result.coreAreasMm2[index], 5)} mm²`}</td><td className="p-3">{result.coreResistanceOhmKm20C[index] === null ? "—" : `${fmt(result.coreResistanceOhmKm20C[index], 5)} Ω/km`}</td></tr>)}</tbody></table></div>
          </section>

          {mode === "technical" && <section className={panelClass}><h3 className="text-lg font-bold text-[#1A1614]">Factory catalogue and standards references</h3><p className="mt-2 text-xs leading-5 text-[#6E635D]">These references identify data that should be configured after factory and engineering verification. They are not certification claims.</p><ul className="mt-3 space-y-2 text-xs leading-5 text-[#573A29]">{smartWireDefaults.referenceStandards.map(item => <li key={item} className="rounded-lg bg-[#FAF7F2] p-3">{item}</li>)}</ul><p className="mt-3 text-xs text-[#6E635D]">Configured nominal areas: {smartWireFactoryConfig.supportedNominalAreasMm2.length ? smartWireFactoryConfig.supportedNominalAreasMm2.join(", ") + " mm²" : "No factory-approved nominal area data configured."}</p></section>}

          {mode === "technical" && <section className={panelClass}><h3 className="mb-2 text-lg font-bold text-[#1A1614]">Transportation estimate</h3><p className="text-sm font-semibold text-[#573A29]">{result.suggestedVehicle ?? "Vehicle estimate unavailable"}</p><p className="mt-2 text-xs leading-5 text-[#6E635D]">{result.grossShipmentWeightKg === null ? `Complete the shipment inputs: ${result.missingFinishedWeightInputs.join(", ") || "required cable build data"}.` : result.suggestedVehicle ? `Gross shipment ${fmt(result.grossShipmentWeightKg)} kg; check legal payload and dimensions before dispatch.` : "Factory vehicle payload and loading-volume categories are not configured."}</p>{vehicle && <p className="mt-2 text-xs text-[#6E635D]">Configured maximum payload: {fmt(vehicle.maxPayloadKg)} kg.</p>}</section>}

        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#D5E4D8] bg-white p-4"><p className="text-sm text-[#573A29]">Need help with a non-standard conductor or cable build?</p><Link href="/contact?product=Wire%20%26%20Cable" className="inline-flex items-center gap-2 rounded-xl border border-[#2F7A49] px-4 py-2.5 text-sm font-bold text-[#24633B] hover:bg-[#EFF7F1]">Contact technical support</Link></div>
      <p className="mt-4 text-xs leading-5 text-[#6E635D]">Copper and aluminium density/resistivity values are theoretical references. No current rating, product certification, insulation construction or transport category is claimed without verified product and installation data.</p>
    </div>
  </section>;
}

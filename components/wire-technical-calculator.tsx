"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Download, Info, LoaderCircle, RotateCcw, Sparkles } from "lucide-react";
import { calculateWire, type WireInputs, type WireResults } from "@/data/wire-calculations";
import { wireMaterials, wireProductCatalogue } from "@/data/wire-materials";

const fieldClass = "mt-1 w-full rounded-xl border border-[#E3D7C8] bg-white px-3.5 py-3 text-sm text-[#1A1614] outline-none focus:ring-2 focus:ring-[#D96B4F]";
const labelClass = "block text-xs font-bold uppercase tracking-wide text-[#785135]";
type State = WireInputs & { productId: string; thermalClass: string; minBuild: string; nominalBuild: string; maxBuild: string; paperType: string };
const initial: State = {
  productId: "super-enamelled",
  shape: "round", material: "copper", measurementMode: "diameter", diameterMm: "", actualMeasuredDiameterMm: "", areaMm2: "", construction: "solid", strandCount: "", strandDiameterMm: "",
  widthMm: "", thicknessMm: "", cornerRadiusMm: "", length: "", lengthUnit: "m", coils: "1", targetMetalWeightKg: "", standardCoilLengthM: "",
  insulationType: "", insulationLayers: "", insulationThicknessMm: "", insulationDensityKgM3: "", insulationOverlapPercent: "",
  finishedDiameterMm: "", finishedWidthMm: "", finishedThicknessMm: "", operatingTemperatureC: "20", voltageV: "", currentA: "", currentType: "dc", phase: "single",
  powerFactor: "1", circuitLengthM: "", returnPath: "two-wire", application: "", thermalClass: "", minBuild: "", nominalBuild: "", maxBuild: "", paperType: "",
};

function NumberInput({ label, value, onChange, unit, min = "0", step = "any", help, required = false }: { label: string; value: string; onChange: (v: string) => void; unit?: string; min?: string; step?: string; help?: string; required?: boolean }) {
  const current = Number(value);
  const floor = Number(min);
  const amount = step === "any" ? 1 : Number(step);
  const adjust = (direction: -1 | 1) => {
    const base = Number.isFinite(current) ? current : floor;
    onChange(String(Number(Math.max(floor, base + direction * amount).toFixed(6))));
  };
  return <div className="min-w-0"><span className={labelClass}>{label}{unit ? ` (${unit})` : ""}{help && <span className="group relative ml-1 inline-flex align-middle"><Info className="h-3.5 w-3.5 cursor-help text-[#D96B4F]" /><span role="tooltip" className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 hidden w-56 -translate-x-1/2 rounded-lg bg-[#1A1614] p-2 text-left text-[11px] font-normal normal-case leading-4 text-white group-hover:block group-focus-within:block">{help}</span></span>}</span><div className="mt-1 flex overflow-hidden rounded-xl border border-[#E3D7C8] bg-white focus-within:ring-2 focus-within:ring-[#D96B4F]"><button type="button" aria-label={`Decrease ${label}`} disabled={Number.isFinite(current) && current <= floor} onClick={() => adjust(-1)} className="w-10 shrink-0 border-r border-[#E3D7C8] text-lg text-[#785135] hover:bg-[#F6F1EC] disabled:opacity-40">−</button><input className="min-w-0 w-full bg-transparent px-3 py-3 text-sm outline-none" type="number" min={min} step={step} value={value} onChange={e => onChange(e.target.value)} required={required} /><button type="button" aria-label={`Increase ${label}`} onClick={() => adjust(1)} className="w-10 shrink-0 border-l border-[#E3D7C8] text-lg text-[#785135] hover:bg-[#F6F1EC]">+</button></div></div>;
}

function TextInput({ label, value, onChange, placeholder = "", unit }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string; unit?: string }) {
  return <label className="block"><span className={labelClass}>{label}{unit ? ` (${unit})` : ""}</span><input className={fieldClass} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} /></label>;
}

function ChoiceButtons<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: readonly { value: T; label: string }[]; onChange: (v: T) => void }) {
  return <div><span className={labelClass}>{label}</span><div className="mt-2 flex flex-wrap gap-2">{options.map(option => <button key={option.value} type="button" aria-pressed={value === option.value} onClick={() => onChange(option.value)} className={`rounded-xl border px-3 py-2.5 text-sm font-semibold transition-colors ${value === option.value ? "border-[#D96B4F] bg-[#FEF4F0] text-[#C4573B] ring-1 ring-[#D96B4F]" : "border-[#E3D7C8] bg-white text-[#573A29] hover:border-[#D96B4F]"}`}>{option.label}</button>)}</div></div>;
}

function Metric({ label, value, note, help }: { label: string; value: string; note?: string; help?: string }) {
  return <div className="min-w-0 rounded-2xl border border-[#E3D7C8] bg-[#FAF7F2] p-4"><div className="flex items-center gap-1 text-xs font-medium text-[#6E635D]">{label}{help && <span title={help} aria-label={help} className="cursor-help"><Info className="h-3.5 w-3.5 text-[#D96B4F]" /></span>}</div><div className="mt-1 break-words text-xl font-black text-[#D96B4F] sm:text-2xl">{value}</div>{note && <p className="mt-1 text-[11px] leading-4 text-[#785135]">{note}</p>}</div>;
}

function format(value: number | null, digits = 4) {
  return value === null || !Number.isFinite(value) ? null : value.toLocaleString("en-IN", { maximumFractionDigits: digits, minimumFractionDigits: 0 });
}

function WireIllustration({ rectangular, inputs, result }: { rectangular: boolean; inputs: State; result: WireResults }) {
  const insulated = result.insulationReady || result.finishedDiameterMm !== null || result.finishedWidthMm !== null;
  const metalColor = inputs.material === "copper" ? "#C97951" : "#9AA9B5";
  const metalHighlight = inputs.material === "copper" ? "#F4C8A2" : "#E5EDF2";
  const conductorD = Math.max(5, Math.min(74, Number(result.equivalentDiameterMm ?? 30) * 12));
  const finishedD = result.finishedDiameterMm ? Math.min(100, Math.max(conductorD, result.finishedDiameterMm * 12)) : insulated ? conductorD + 12 : conductorD;
  const rectW = Math.max(12, Math.min(92, Number(inputs.widthMm || 8) * 12));
  const rectH = Math.max(10, Math.min(66, Number(inputs.thicknessMm || 4) * 12));
  return <div className="rounded-2xl border border-[#E3D7C8] bg-white p-4">
    <div className="text-xs font-bold uppercase tracking-wide text-[#785135]">Wire cross-section · illustrative</div>
    <svg viewBox="0 0 240 168" role="img" aria-label={rectangular ? "Rectangular conductor cross-section illustration" : "Round wire cross-section illustration"} className="mt-2 h-40 w-full">
      <defs><pattern id="metal-hatch" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill={metalColor} /><path d="M0 0V6" stroke={metalHighlight} strokeWidth="2" /></pattern></defs>
      {rectangular ? <><rect x={120 - (rectW + (insulated ? 16 : 0)) / 2} y={75 - (rectH + (insulated ? 16 : 0)) / 2} width={rectW + (insulated ? 16 : 0)} height={rectH + (insulated ? 16 : 0)} rx="8" fill={insulated ? "#F7D9CF" : "transparent"} stroke={insulated ? "#D96B4F" : "#785135"} strokeWidth="2" strokeDasharray={insulated ? "0" : "4 3"} /><rect x={120 - rectW / 2} y={75 - rectH / 2} width={rectW} height={rectH} rx="2" fill="url(#metal-hatch)" /><text x="120" y="137" textAnchor="middle" fontSize="10" fill="#573A29">{inputs.widthMm || "width"} × {inputs.thicknessMm || "thickness"} mm</text></> : <><circle cx="120" cy="72" r={finishedD / 2} fill={insulated ? "#F7D9CF" : "transparent"} stroke={insulated ? "#D96B4F" : "#785135"} strokeWidth="2" strokeDasharray={insulated ? "0" : "4 3"} /><circle cx="120" cy="72" r={conductorD / 2} fill="url(#metal-hatch)" /><text x="120" y="137" textAnchor="middle" fontSize="10" fill="#573A29">Ø {format(result.equivalentDiameterMm, 3) ?? "—"} mm conductor</text></>}
      <text x="120" y="153" textAnchor="middle" fontSize="9" fill="#6E635D">{inputs.insulationThicknessMm ? `Specified build: ${inputs.insulationThicknessMm} mm per layer` : "Insulation build not specified"}</text>
      <rect x="16" y="12" width="9" height="9" rx="2" fill="url(#metal-hatch)"/><text x="30" y="20" fontSize="9" fill="#573A29">{inputs.material === "copper" ? "Copper" : "Aluminium"}</text>
      <rect x="105" y="12" width="9" height="9" rx="2" fill="#F7D9CF" stroke="#D96B4F"/><text x="119" y="20" fontSize="9" fill="#573A29">{insulated ? "Specified insulation" : "Insulation not specified"}</text>
    </svg>
    <p className="text-[11px] leading-4 text-[#6E635D]">Diagram is illustrative and not to scale. Insulation geometry appears only when dimensions are entered.</p>
  </div>;
}

function createPdf(lines: string[]) {
  const safe = lines.flatMap(line => {
    const ascii = line.replace(/[^\x20-\x7E]/g, " ");
    const wrapped: string[] = [];
    let current = "";
    for (const word of ascii.split(/\s+/)) {
      if (!word) { if (!current) wrapped.push(""); continue; }
      if (current && `${current} ${word}`.length > 96) { wrapped.push(current); current = word; }
      else current = current ? `${current} ${word}` : word;
    }
    if (current) wrapped.push(current);
    return wrapped.map(part => part.replace(/([\\()])/g, "\\$1"));
  });
  const commands = ["BT", "/F1 10 Tf", "48 790 Td", "14 TL", ...safe.map((line, index) => `${index ? "T* " : ""}(${line}) Tj`), "ET"].join("\n");
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    `<< /Length ${commands.length} >>\nstream\n${commands}\nendstream`,
  ];
  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  for (let i = 0; i < objects.length; i++) { offsets.push(pdf.length); pdf += `${i + 1} 0 obj\n${objects[i]}\nendobj\n`; }
  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const offset of offsets.slice(1)) pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
  return new Blob([pdf], { type: "application/pdf" });
}

export function WireTechnicalCalculator() {
  const [inputs, setInputs] = useState<State>(initial);
  const [quantityMode, setQuantityMode] = useState<"length" | "weight">("length");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const result = useMemo(() => calculateWire(inputs), [inputs]);
  const product = wireProductCatalogue.find(item => item.id === inputs.productId);
  const rectangular = product?.construction === "rectangular";
  const update = <K extends keyof State>(key: K, value: State[K]) => setInputs(old => ({ ...old, [key]: value }));
  const reset = () => { setInputs(initial); setQuantityMode("length"); setFeedback(null); setSubmitted(false); };
  const loadSample = () => {
    setInputs({ ...initial, productId: "super-enamelled", shape: "round", material: "copper", construction: "solid", measurementMode: "diameter", diameterMm: "1", length: "100", lengthUnit: "m", coils: "1", operatingTemperatureC: "20", insulationType: "Enamel - specification required" });
    setQuantityMode("length");
    setFeedback(null);
  };

  function downloadReport() {
    const productName = product?.label ?? "Wire product";
    const lines = [
      "CLAMSHELL INFRASTRUCTURE | WIRE TECHNICAL REPORT",
      "PRELIMINARY TECHNICAL ESTIMATE - NOT A CERTIFIED PRODUCT TEST REPORT",
      `Report date: ${new Date().toLocaleDateString("en-IN")}`,
      "",
      `Product: ${productName}`,
      `Quantity mode: ${quantityMode === "length" ? "Metal weight from entered total length" : "Required length from target metal weight"}`,
      `Material: ${wireMaterials[inputs.material].label} (reference properties at 20 C)`,
      `Construction: ${inputs.shape === "round" ? inputs.construction : "Rectangular solid conductor"}`,
      `Dimensions: ${inputs.shape === "round" ? `${format(result.equivalentDiameterMm, 4) ?? "not entered"} mm equivalent diameter` : `${inputs.widthMm || "not entered"} x ${inputs.thicknessMm || "not entered"} mm`}`,
      `Measured ${inputs.construction === "stranded" ? "bundle" : "wire"} diameter: ${inputs.actualMeasuredDiameterMm || "not supplied"} mm`,
      `Conductor area: ${format(result.areaMm2, 6) ?? "not available"} mm2`,
      `Length: ${format(result.totalLengthM, 3) ?? "not available"} m | Coils: ${result.coilCount ?? "not specified"}`,
      `Metal weight: ${format(result.totalMetalWeightKg, 6) ?? "not available"} kg | Weight/metre: ${format(result.metalWeightPerMg, 6) ?? "not available"} g/m`,
      `Resistance at 20 C: ${format(result.resistancePerMOhm, 7) ?? "not available"} ohm/m | ${format(result.totalResistanceOhm, 6) ?? "not available"} ohm total length`,
      `Temperature: ${inputs.operatingTemperatureC} C | Corrected resistance: ${format(result.temperatureResistanceOhm, 6) ?? "not available"} ohm`,
      `Insulation: ${inputs.insulationType || "specification incomplete"} | Coating/paper mass: ${format(result.totalInsulationWeightKg, 6) ?? "requires verified specifications"} kg`,
      `Insulation build: ${inputs.insulationLayers || "not entered"} layer(s) x ${inputs.insulationThicknessMm || inputs.nominalBuild || "not entered"} mm | Density: ${inputs.insulationDensityKgM3 || "not entered"} kg/m3`,
      `Thermal class: ${inputs.thermalClass || "not specified"} | Paper grade: ${inputs.paperType || "not specified"} | Wrap overlap: ${inputs.insulationOverlapPercent || "not specified"} percent`,
      `Finished wire weight: ${format(result.totalFinishedWeightKg, 6) ?? "requires verified specifications"} kg`,
      `Voltage drop: ${format(result.voltageDropV, 5) ?? "not calculated"} V | Power loss: ${format(result.powerLossW, 4) ?? "not calculated"} W | Electrical power: ${format(result.electricalPowerW, 3) ?? "not calculated"} W`,
      `Current density: ${format(result.currentDensityAMm2, 4) ?? "not calculated"} A/mm2`,
      "",
      "Assumptions and limitations:",
      "Material density, resistivity and temperature coefficient are general reference values supplied for theoretical estimation.",
      "Actual alloy, temper, strand construction, coating build, insulation density and product tolerances require verification.",
      "Current density is not a current rating. Voltage drop is calculated for DC only; AC reactance is unavailable.",
      "For stranded conductors, the reported metal area sums individual strand areas; strand lay allowance and bundle arrangement are not included.",
      "Current capacity and product-specific performance require application-specific engineering review.",
    ];
    const url = URL.createObjectURL(createPdf(lines));
    const link = document.createElement("a"); link.href = url; link.download = "clamshell-wire-technical-estimate.pdf"; link.click(); window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function submitEnquiry(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setSubmitting(true); setFeedback(null);
    const calculatedResults = Object.fromEntries(Object.entries(result).filter(([, value]) => value !== null));
    try {
      const response = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({
        name: data.get("name"), company: data.get("company"), phone: data.get("phone"), email: data.get("email"),
        product: "Wire Technical Calculator", variant: product?.label ?? "Custom wire specification", quantity: format(result.totalLengthM, 3) ?? "Not calculated",
        location: `${String(data.get("city") ?? "")}${data.get("city") ? ", " : ""}${String(data.get("state") ?? "")}`,
        projectName: data.get("project"), message: data.get("message"), calculatorCategory: "wire",
        customerInputs: inputs, calculatedResults,
      }) });
      const body = await response.json();
      setFeedback({ ok: response.ok && body.success, text: body.message ?? "Enquiry submission failed. Please try again." });
      if (response.ok && body.success) { form.reset(); setSubmitted(true); }
    } catch { setFeedback({ ok: false, text: "Your enquiry could not be submitted. Please try again." }); }
    finally { setSubmitting(false); }
  }

  const card = "rounded-3xl border border-[#E3D7C8] bg-white p-5 shadow-sm sm:p-7";
  const calculatedNumber = (n: number | null, suffix = "", digits = 4) => { const value = format(n, digits); return value === null ? "Not available" : `${value}${suffix}`; };
  const insulationNotice = result.insulationReady ? `Estimated from entered dimensions and insulation density${inputs.insulationType.toLowerCase().includes("paper") ? "; overlap adjustment included" : ""}.` : "Insulation weight requires verified coating/paper specifications.";

  return <section className="w-full border-b border-[#E3D7C8] bg-[#FFFDFB] py-12 sm:py-16">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <header className="mb-8 max-w-3xl"><span className="inline-flex items-center gap-2 rounded-full bg-[#FEF4F0] px-3.5 py-1 text-xs font-bold text-[#D96B4F]"><Sparkles className="h-3.5 w-3.5" /> TECHNICAL WIRE PLANNER</span><h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#1A1614] sm:text-4xl">Wire Technical Calculator</h2><p className="mt-3 text-base leading-7 text-[#573A29]">Explore theoretical conductor geometry, metal weight and resistance. Product-specific construction and insulation properties still need confirmation.</p></header>

      <div className="mb-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-4" role="group" aria-label="Select wire product">
        {wireProductCatalogue.map(item => <button key={item.id} type="button" aria-pressed={inputs.productId === item.id} onClick={() => setInputs(old => ({ ...old, productId: item.id, shape: item.construction, insulationType: item.construction === "round" ? (item.id === "dpc-wire" ? "Paper" : "Enamel") : (item.id === "dpc-strip" ? "Paper" : "Enamel") }))} className={`rounded-2xl border p-4 text-left transition-all ${inputs.productId === item.id ? "border-[#D96B4F] bg-[#FEF4F0] ring-1 ring-[#D96B4F]" : "border-[#E3D7C8] bg-white hover:border-[#D96B4F]"}`}>
          <svg viewBox="0 0 120 48" aria-hidden="true" className="mb-3 h-12 w-full"><rect x="4" y="4" width="112" height="40" rx="12" fill="#FAF7F2" />{item.construction === "round" ? <><circle cx="60" cy="24" r="15" fill="#F7D9CF" stroke="#D96B4F" strokeWidth="2"/><circle cx="60" cy="24" r="9" fill="#C97951"/><circle cx="60" cy="24" r="2" fill="#F4C8A2"/></> : <><rect x="38" y="12" width="44" height="24" rx="7" fill="#F7D9CF" stroke="#D96B4F" strokeWidth="2"/><rect x="44" y="17" width="32" height="14" rx="2" fill="#C97951"/></>}</svg>
          <strong className="block text-sm font-bold text-[#1A1614]">{item.label}</strong><span className="mt-1 block text-xs leading-5 text-[#6E635D]">{item.description}</span><span className="mt-2 inline-block rounded-full bg-[#F6F1EC] px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-[#785135]">Proposed product · review required</span>
        </button>)}
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-2">
        <div className="space-y-5">
          <div className={card}>
            <h3 className="mb-5 text-lg font-bold text-[#1A1614]">Conductor specification</h3>
            <div className="space-y-5">
              <ChoiceButtons label="Conductor material" value={inputs.material} onChange={value => update("material", value)} options={[{ value: "copper", label: "Copper" }, { value: "aluminium", label: "Aluminium" }]} />
              {rectangular ? <>
                <div className="grid gap-4 sm:grid-cols-2"><NumberInput label="Conductor width" unit="mm" value={inputs.widthMm} onChange={v => update("widthMm", v)} min="0.000001" required help="Width across the bare rectangular metal conductor."/><NumberInput label="Conductor thickness" unit="mm" value={inputs.thicknessMm} onChange={v => update("thicknessMm", v)} min="0.000001" required help="Thickness of the bare rectangular metal conductor."/></div>
                <NumberInput label="Corner radius" unit="mm" value={inputs.cornerRadiusMm} onChange={v => update("cornerRadiusMm", v)} help="Optional radius for rounded conductor corners."/>
              </> : <>
                <ChoiceButtons label="Conductor construction" value={inputs.construction} onChange={value => update("construction", value)} options={[{ value: "solid", label: "Solid round" }, { value: "stranded", label: "Stranded round" }]} />
                {inputs.construction === "solid" && <>
                  <ChoiceButtons label="Measurement mode" value={inputs.measurementMode} onChange={value => update("measurementMode", value)} options={[{ value: "diameter", label: "Enter diameter (mm)" }, { value: "area", label: "Enter conductor area (mm²)" }]} />
                  {inputs.measurementMode === "diameter" ? <><NumberInput label="Conductor diameter" unit="mm" value={inputs.diameterMm} onChange={v => update("diameterMm", v)} min="0.000001" required help="Thickness measured across the bare circular conductor."/><NumberInput label="Actual measured diameter (optional)" unit="mm" value={inputs.actualMeasuredDiameterMm} onChange={v => update("actualMeasuredDiameterMm", v)} min="0.000001" help="When provided, this measured value is used in the area calculation."/></> : <NumberInput label="Conductor cross-sectional area" unit="mm²" value={inputs.areaMm2} onChange={v => update("areaMm2", v)} min="0.000001" required help="Area of conducting metal in the cross-section; this is not a diameter."/>}
                </>}
                {inputs.construction === "stranded" && <><div className="grid gap-4 sm:grid-cols-2"><NumberInput label="Number of strands" value={inputs.strandCount} onChange={v => update("strandCount", v)} min="1" step="1" required/><NumberInput label="Individual strand diameter" unit="mm" value={inputs.strandDiameterMm} onChange={v => update("strandDiameterMm", v)} min="0.000001" required/><NumberInput label="Measured overall bundle diameter (optional)" unit="mm" value={inputs.actualMeasuredDiameterMm} onChange={v => update("actualMeasuredDiameterMm", v)} min="0.000001"/></div><p className="text-xs leading-5 text-[#6E635D]">Metal area is calculated from strand count and individual strand diameter. Bundle diameter is recorded for reference and is not treated as solid metal.</p></>}
              </>}
              {result.error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs leading-5 text-red-800">{result.error}</p>}
              <div className="rounded-xl border border-[#E3D7C8] bg-[#FAF7F2] p-3 text-xs leading-5 text-[#6E635D]">Metal mass uses customer-entered bare dimensions and reference density for {wireMaterials[inputs.material].label}. Reference properties are not verified product specifications.</div>
            </div>
          </div>

          <div className={card}>
            <h3 className="mb-5 text-lg font-bold text-[#1A1614]">Length and order quantity</h3>
            <div className="space-y-5">
              <ChoiceButtons label="Calculate quantity from" value={quantityMode} onChange={setQuantityMode} options={[{ value: "length", label: "Weight from length" }, { value: "weight", label: "Length from target metal weight" }]} />
              {quantityMode === "length" ? <div className="grid gap-4 sm:grid-cols-2"><NumberInput label="Total required length" value={inputs.length} onChange={v => update("length", v)} unit={inputs.lengthUnit} min="0.000001" required/><ChoiceButtons label="Length unit" value={inputs.lengthUnit} onChange={value => update("lengthUnit", value)} options={[{ value: "m", label: "Metres" }, { value: "km", label: "Kilometres" }]}/></div> : <NumberInput label="Target metal weight" unit="kg" value={inputs.targetMetalWeightKg} onChange={v => update("targetMetalWeightKg", v)} min="0.000001" required/>}
              <div className="grid gap-4 sm:grid-cols-2"><NumberInput label="Number of coils" value={inputs.coils} onChange={v => update("coils", v)} min="1" step="1"/><NumberInput label="Standard coil length" unit="m (optional)" value={inputs.standardCoilLengthM} onChange={v => update("standardCoilLengthM", v)} help="If entered, estimated coil count is calculated by rounding total length up to whole coils."/></div>
              <div className="flex flex-wrap gap-2"><button type="button" onClick={loadSample} className="inline-flex items-center gap-2 rounded-xl border border-[#D96B4F] bg-white px-4 py-2.5 text-sm font-bold text-[#C4573B] hover:bg-[#FEF4F0]"><Sparkles className="h-4 w-4"/>Load 1 mm copper example</button><button type="button" onClick={reset} className="inline-flex items-center gap-2 rounded-xl border border-[#E3D7C8] bg-white px-4 py-2.5 text-sm font-bold text-[#573A29] hover:bg-[#F6F1EC]"><RotateCcw className="h-4 w-4"/>Reset</button></div>
            </div>
          </div>

          <div className={card}>
            <h3 className="mb-2 text-lg font-bold text-[#1A1614]">Insulation and coating</h3><p className="mb-5 text-xs leading-5 text-[#6E635D]">No standard thickness, density or thermal class is assumed. Enter confirmed product or measured values to estimate insulation mass.</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <TextInput label={inputs.insulationType.toLowerCase().includes("paper") ? "Paper insulation type" : "Enamel insulation type"} value={inputs.insulationType} onChange={v => update("insulationType", v)} placeholder="Specify if known"/>
              {inputs.insulationType.toLowerCase().includes("paper") ? <><NumberInput label="Number of paper layers" value={inputs.insulationLayers} onChange={v => update("insulationLayers", v)} min="1" step="1"/><NumberInput label="Paper thickness per layer" unit="mm" value={inputs.insulationThicknessMm} onChange={v => update("insulationThicknessMm", v)} min="0.000001"/><TextInput label="Paper grade / material" value={inputs.paperType} onChange={v => update("paperType", v)} placeholder="Specify if known"/><NumberInput label="Wrap overlap" unit="%" value={inputs.insulationOverlapPercent} onChange={v => update("insulationOverlapPercent", v)} min="0" step="1"/> </> : <><TextInput label="Thermal class" value={inputs.thermalClass} onChange={v => update("thermalClass", v)} placeholder="Not assumed; enter verified class"/><NumberInput label="Coating thickness" unit="mm" value={inputs.insulationThicknessMm} onChange={v => update("insulationThicknessMm", v)} min="0.000001"/><NumberInput label="Minimum coating build" unit="mm" value={inputs.minBuild} onChange={v => update("minBuild", v)} min="0.000001"/><NumberInput label="Nominal coating build" unit="mm" value={inputs.nominalBuild} onChange={v => update("nominalBuild", v)} min="0.000001"/><NumberInput label="Maximum coating build" unit="mm" value={inputs.maxBuild} onChange={v => update("maxBuild", v)} min="0.000001"/></>}
              <NumberInput label={inputs.insulationType.toLowerCase().includes("paper") ? "Paper density" : "Coating material density"} unit="kg/m³" value={inputs.insulationDensityKgM3} onChange={v => update("insulationDensityKgM3", v)} min="0.000001"/>
              {rectangular ? <><NumberInput label="Finished width" unit="mm" value={inputs.finishedWidthMm} onChange={v => update("finishedWidthMm", v)} min="0.000001"/><NumberInput label="Finished thickness" unit="mm" value={inputs.finishedThicknessMm} onChange={v => update("finishedThicknessMm", v)} min="0.000001"/></> : <NumberInput label="Finished diameter" unit="mm" value={inputs.finishedDiameterMm} onChange={v => update("finishedDiameterMm", v)} min="0.000001"/>}
            </div>
            {rectangular && inputs.insulationType.toLowerCase().includes("paper") && <p className="mt-3 text-xs text-[#6E635D]">For DPC strip, dimensions and paper layer data are needed. The submitted overlap factor adjusts theoretical paper mass only.</p>}
          </div>
        </div>

        <div className="space-y-5">
          <div className={card}>
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E3D7C8] pb-4"><div><span className="text-xs font-bold uppercase tracking-wider text-[#D96B4F]">Live calculation</span><h3 className="mt-1 text-xl font-extrabold text-[#1A1614]">Your Wire Technical Report</h3></div><span className="rounded-full bg-[#FEF4F0] px-3 py-1 text-[10px] font-bold text-[#D96B4F]">THEORETICAL · 20°C REFERENCE</span></div>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Metric label="Selected product" value={product?.label ?? "Wire"} note={`${wireMaterials[inputs.material].label} · ${inputs.shape === "round" ? inputs.construction : "Rectangular solid"}`} />
              <Metric label="Conductor dimensions" value={rectangular ? `${inputs.widthMm || "—"} × ${inputs.thicknessMm || "—"} mm` : `Ø ${calculatedNumber(result.equivalentDiameterMm, " mm", 4)}`} note={`Area: ${calculatedNumber(result.areaMm2, " mm²", 6)}`} help="Cross-sectional area is the amount of metal in the wire; diameter is a length." />
              <Metric label="Metal composition" value={`${wireMaterials[inputs.material].label} · ${calculatedNumber(result.metalWeightPerMg, " g/m", 5)}`} note={`Volume per metre: ${calculatedNumber(result.areaMm2 === null ? null : result.areaMm2 * 1e-6, " m³", 9)}`} help="Theoretical bare metal weight, excluding insulation." />
              <Metric label="Total metal requirement" value={calculatedNumber(result.totalMetalWeightKg, " kg", 6)} note={`${calculatedNumber(result.totalLengthM, " m", 3)} · ${result.coilCount ?? "—"} coils`} />
              <Metric label="Electrical resistance" value={calculatedNumber(result.resistancePerMOhm, " Ω/m", 7)} note={`${calculatedNumber(result.resistancePerKmOhm, " Ω/km", 5)} · total at 20°C: ${calculatedNumber(result.totalResistanceOhm, " Ω", 6)}`} help="Resistance is the opposition the conductor offers to current." />
              <Metric label="Temperature adjusted resistance" value={calculatedNumber(result.temperatureResistanceOhm, " Ω", 6)} note={`At ${inputs.operatingTemperatureC || "—"}°C; material reference coefficient`} />
              <Metric label="Insulation properties" value={inputs.insulationType || "Not specified"} note={`${result.finishedDiameterMm ? `Finished Ø ${format(result.finishedDiameterMm, 4)} mm` : result.finishedWidthMm && result.finishedThicknessMm ? `Finished ${format(result.finishedWidthMm, 4)} × ${format(result.finishedThicknessMm, 4)} mm` : "Finished dimensions unavailable"} · Build: ${inputs.insulationThicknessMm || inputs.nominalBuild || "not specified"} mm/layer × ${inputs.insulationLayers || "unspecified"} layer(s) · ${insulationNotice}`} />
              <Metric label="Finished wire weight" value={calculatedNumber(result.totalFinishedWeightKg, " kg", 6)} note={result.finishedWeightPerMkg === null ? "Requires insulation dimensions and density" : `${format(result.finishedWeightPerMkg * 1000, 5)} g/m`} help="Metal plus entered insulation estimate; unavailable until specifications are supplied." />
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2"><Metric label="Insulation weight" value={calculatedNumber(result.totalInsulationWeightKg, " kg", 6)} note={insulationNotice}/><Metric label="Insulation volume" value={calculatedNumber(result.insulationVolumeM3, " m³", 9)} note="Based on entered final dimensions."/></div>
          </div>

          <WireIllustration rectangular={Boolean(rectangular)} inputs={inputs} result={result}/>
          <div className={card}>
            <div className="flex flex-wrap items-center justify-between gap-3"><div><h3 className="text-lg font-bold text-[#1A1614]">Advanced Electrical Performance</h3><p className="mt-1 text-xs text-[#6E635D]">Preliminary relationships only; not a current rating or safety approval.</p></div><button type="button" onClick={downloadReport} className="inline-flex items-center gap-2 rounded-xl bg-[#D96B4F] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#C4573B]"><Download className="h-4 w-4"/>Download Technical Report</button></div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2"><NumberInput label="Operating voltage" unit="V" value={inputs.voltageV} onChange={v => update("voltageV", v)}/><NumberInput label="Current" unit="A" value={inputs.currentA} onChange={v => update("currentA", v)}/><NumberInput label="Operating conductor temperature" unit="°C" value={inputs.operatingTemperatureC} onChange={v => update("operatingTemperatureC", v)} min="-273.15"/><NumberInput label="Circuit length" unit="m" value={inputs.circuitLengthM} onChange={v => update("circuitLengthM", v)}/><TextInput label="Winding / installation application" value={inputs.application} onChange={v => update("application", v)} placeholder="Motor, transformer, feeder…"/></div>
            <div className="mt-5 space-y-4"><ChoiceButtons label="Current type" value={inputs.currentType} onChange={value => update("currentType", value)} options={[{ value: "dc", label: "DC" }, { value: "ac", label: "AC" }]}/>{inputs.currentType === "ac" && <><ChoiceButtons label="AC phase" value={inputs.phase} onChange={value => update("phase", value)} options={[{ value: "single", label: "Single-phase" }, { value: "three", label: "Three-phase" }]}/><NumberInput label="Power factor" value={inputs.powerFactor} onChange={v => update("powerFactor", v)} min="0" step="0.01"/><p className="text-xs leading-5 text-[#6E635D]">AC voltage drop is not calculated because verified product reactance is unavailable. Resistance-based power loss and input power are shown where inputs permit.</p></>}{(inputs.currentType === "dc" || (inputs.currentType === "ac" && inputs.phase === "single")) && <ChoiceButtons label="Circuit return path" value={inputs.returnPath} onChange={value => update("returnPath", value)} options={[{ value: "two-wire", label: "Two-wire circuit (2 × one-way length)" }, { value: "single", label: "Single conductor path" }]}/>}</div>
            <div className="mt-5 grid grid-cols-2 gap-3"><Metric label="Voltage drop" value={inputs.currentType === "ac" ? "Not calculated" : calculatedNumber(result.voltageDropV, " V", 5)} note={inputs.currentType === "ac" ? "Verified reactance data required" : `${calculatedNumber(result.voltageDropPercent, "%", 4)} of entered voltage`}/><Metric label="I²R power loss" value={calculatedNumber(result.powerLossW, " W", 4)}/><Metric label="Electrical input power" value={calculatedNumber(result.electricalPowerW, " W", 3)} note={inputs.currentType === "dc" ? "DC: V × I" : "AC input power; not useful output power"}/><Metric label="Current density" value={calculatedNumber(result.currentDensityAMm2, " A/mm²", 4)} note="Not a certified current-carrying capacity." help="Current flowing per unit conductor area."/></div>
            <p className="mt-4 rounded-xl border border-[#E3D7C8] bg-[#FAF7F2] p-3 text-xs leading-5 text-[#573A29]">Current-carrying capacity requires application-specific engineering review. Winding current depends on design, thermal class, cooling, duty cycle and temperature. Installation wire ratings must use applicable installation data and standards. {inputs.currentType === "ac" && "AC voltage-drop calculations need verified reactance data."}</p>
          </div>
        </div>
      </div>

      <section className="mt-6 rounded-3xl border border-[#E3D7C8] bg-white p-5 sm:p-7" aria-label="Composition summary">
        <h3 className="text-lg font-bold text-[#1A1614]">Material composition summary</h3><div className="mt-4 grid gap-3 sm:grid-cols-3"><Metric label="Metal content" value={calculatedNumber(result.totalMetalWeightKg, " kg", 6)}/><Metric label="Insulation content" value={calculatedNumber(result.totalInsulationWeightKg, " kg", 6)} note={result.insulationReady ? "Theoretical from entered properties" : "Insulation weight requires verified coating/paper specifications."}/><Metric label="Finished material" value={calculatedNumber(result.totalFinishedWeightKg, " kg", 6)}/></div>
        <p className="mt-4 text-xs leading-5 text-[#6E635D]">Reference material properties: density {wireMaterials[inputs.material].densityKgM3.toLocaleString()} kg/m³, resistivity {wireMaterials[inputs.material].resistivityOhmMAt20C.toExponential(4)} Ω·m, temperature coefficient {wireMaterials[inputs.material].temperatureCoefficientPerC}/°C. Source: {wireMaterials[inputs.material].source}. Verification: reference only; actual alloy, purity and temper must override when verified.</p>
        <p className="mt-2 text-xs font-semibold text-[#785135]">Preliminary theoretical estimate only. Product specifications, tolerances, applicable standards and electrical suitability require confirmation. No current rating or product certification is provided.</p>
      </section>

      <form onSubmit={submitEnquiry} className="mt-6 rounded-3xl border border-[#E3D7C8] bg-[#FAF7F2] p-5 sm:p-7">
        <span className="text-xs font-bold uppercase tracking-wider text-[#D96B4F]">Project enquiry</span><h3 className="mt-1 text-xl font-extrabold text-[#1A1614]">Need a Custom Wire Specification?</h3>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"><input className={fieldClass} name="name" required placeholder="Name" aria-label="Name"/><input className={fieldClass} name="company" placeholder="Company" aria-label="Company"/><input className={fieldClass} name="phone" type="tel" required placeholder="Mobile number" aria-label="Mobile number"/><input className={fieldClass} name="email" type="email" required placeholder="Email" aria-label="Email"/><input className={fieldClass} name="state" placeholder="Delivery state" aria-label="Delivery state"/><input className={fieldClass} name="city" placeholder="Delivery location / city" aria-label="Delivery location"/><input className={fieldClass} name="project" placeholder="Project name" aria-label="Project name"/><input className={`${fieldClass} sm:col-span-2`} name="message" placeholder="Additional technical details" aria-label="Additional technical details"/></div>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center"><button type="submit" disabled={submitting || submitted} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#D96B4F] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#C4573B] disabled:opacity-60">{submitting ? <><LoaderCircle className="h-4 w-4 animate-spin"/>Submitting…</> : submitted ? <><CheckCircle2 className="h-4 w-4"/>Enquiry submitted</> : "Submit wire enquiry"}</button>{feedback && <p role="status" className={`text-sm ${feedback.ok ? "text-green-800" : "text-red-700"}`}>{feedback.text}</p>}</div>
      </form>
    </div>
  </section>;
}

"use client";

import { useMemo, useState } from "react";
import {
  Cable, Calculator, CheckCircle2, ClipboardList, Factory, Gauge,
  Layers3, LoaderCircle, MapPin, Ruler, TrainFront, Zap,
} from "lucide-react";
import { QuoteCalculator } from "@/components/quote-calculator";
import { WireTechnicalCalculator } from "@/components/wire-technical-calculator";
import {
  abCableCatalogueRange,
  conductorCatalogueDesignations,
  railPoleCalculatorVariants,
  supportedConductorFamilies,
} from "@/data/calculator-specifications";

type Category = "psc" | "rail" | "wire" | "cable" | "conductor";
type Fields = Record<string, string>;
const tabs: { id: Category; label: string; icon: typeof Calculator }[] = [
  { id: "psc", label: "PSC Pole", icon: Factory },
  { id: "rail", label: "Rail Pole", icon: TrainFront },
  { id: "wire", label: "Wire", icon: Cable },
  { id: "cable", label: "Cable", icon: Layers3 },
  { id: "conductor", label: "Conductor", icon: Zap },
];
const defaults: Record<Exclude<Category, "psc">, Fields> = {
  rail: { product: "13 m Rail Pole · 60 kg/m", quantity: "100", state: "Telangana", city: "", date: "", requirements: "" },
  wire: { product: "Super Enamelled Wire", material: "Copper", diameter: "", width: "", thickness: "", length: "", quantity: "", insulation: "", state: "Telangana", city: "", requirements: "" },
  cable: { size: "", phases: "3", messenger: "Messenger configuration to be confirmed", routeKm: "", runs: "1", application: "", state: "Telangana", drumLength: "", drumsKnown: "", voltage: "", load: "", powerFactor: "", installation: "" },
  conductor: { type: "ACSR", designation: "Mole", area: "10", routeKm: "", phases: "3", circuits: "1", perPhase: "1", drumLength: "", state: "Telangana", voltage: "", current: "", ambient: "", span: "", wind: "", maxTemp: "" },
};
const railProducts = Object.fromEntries(railPoleCalculatorVariants.map(item => [item.label, { length: item.lengthM, kgm: item.weightKgPerM }]));
const inputClass = "mt-1 w-full rounded-xl border border-[#E3D7C8] bg-white px-3.5 py-3 text-sm text-[#1A1614] outline-none focus:ring-2 focus:ring-[#D96B4F]";
const labelClass = "block text-xs font-bold uppercase tracking-wide text-[#785135]";
const fieldClass = "min-w-0";

function NumberField({ label, value, onChange, unit, min = "0", max, step = "any", required = false }: { label: string; value: string; onChange: (v: string) => void; unit?: string; min?: string; max?: string; step?: string; required?: boolean }) {
  const current = Number(value);
  const floor = Number(min);
  const ceiling = max === undefined ? Number.POSITIVE_INFINITY : Number(max);
  const increment = step === "any" ? 1 : Number(step);
  const adjust = (direction: -1 | 1) => {
    const start = Number.isFinite(current) ? current : (Number.isFinite(floor) ? floor : 0);
    const next = Math.min(ceiling, Math.max(floor, start + direction * increment));
    onChange(String(Number(next.toFixed(6))));
  };
  return <div className={fieldClass}><span className={labelClass}>{label}{unit ? ` (${unit})` : ""}</span><div className="mt-1 flex overflow-hidden rounded-xl border border-[#E3D7C8] bg-white focus-within:ring-2 focus-within:ring-[#D96B4F]"><button type="button" aria-label={`Decrease ${label}`} onClick={() => adjust(-1)} disabled={Number.isFinite(current) && current <= floor} className="w-11 shrink-0 border-r border-[#E3D7C8] text-lg font-semibold text-[#785135] hover:bg-[#F6F1EC] disabled:opacity-40">−</button><input className="min-w-0 w-full bg-transparent px-3 py-3 text-sm text-[#1A1614] outline-none" type="number" min={min} max={max} step={step} value={value} onChange={e => onChange(e.target.value)} required={required} /><button type="button" aria-label={`Increase ${label}`} onClick={() => adjust(1)} disabled={Number.isFinite(current) && current >= ceiling} className="w-11 shrink-0 border-l border-[#E3D7C8] text-lg font-semibold text-[#785135] hover:bg-[#F6F1EC] disabled:opacity-40">+</button></div></div>;
}
function TextField({ label, value, onChange, placeholder = "", type = "text", required = false }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string; type?: string; required?: boolean }) {
  return <label className={fieldClass}><span className={labelClass}>{label}</span><input className={inputClass} type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} required={required} /></label>;
}
function SelectField({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: string[] }) {
  return <label className={fieldClass}><span className={labelClass}>{label}</span><select className={inputClass} value={value} onChange={e => onChange(e.target.value)}>{options.map(x => <option key={x}>{x}</option>)}</select></label>;
}

function Metric({ label, value, note }: { label: string; value: string; note?: string }) {
  return <div className="rounded-2xl border border-[#E3D7C8] bg-[#FAF7F2] p-4"><div className="text-xs font-medium text-[#6E635D]">{label}</div><div className="mt-1 break-words text-xl font-black text-[#D96B4F] sm:text-2xl">{value}</div>{note && <div className="mt-1 text-[11px] leading-4 text-[#785135]">{note}</div>}</div>;
}

export function CalculatorSuite() {
  const [active, setActive] = useState<Category>("psc");
  const [values, setValues] = useState(defaults);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const fields = active === "psc" ? null : values[active];
  const update = (key: string, value: string) => {
    if (!fields || active === "psc") return;
    const category = active as Exclude<Category, "psc">;
    setValues(old => ({ ...old, [category]: { ...old[category], [key]: value } }));
  };
  const rail = fields?.product ? railProducts[fields.product] : undefined;
  const railQty = Number(fields?.quantity);
  const railUnitKg = rail ? rail.length * rail.kgm : 0;
  const railTotalKg = railUnitKg * railQty;
  const routeKm = Number(fields?.routeKm);
  const routeRuns = Number(fields?.runs ?? fields?.circuits);
  const conductorCount = Number(fields?.phases) * Number(fields?.circuits) * Number(fields?.perPhase);
  const cableLength = routeKm * 1000 * routeRuns;
  const conductorLength = routeKm * 1000 * conductorCount;
  const drumLength = Number(fields?.drumLength);
  const drums = drumLength > 0 && (active === "cable" ? cableLength : conductorLength) > 0
    ? Math.ceil((active === "cable" ? cableLength : conductorLength) / drumLength) : 0;
  const totalLength = active === "cable" ? cableLength : conductorLength;
  const remainder = drums > 0 ? totalLength - (drums - 1) * drumLength : 0;
  const unitLabel = useMemo(() => tabs.find(t => t.id === active)?.label ?? "", [active]);

  function choose(id: Category) {
    setActive(id);
    setFeedback(null);
  }
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (active === "psc" || !fields) return;
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    setSubmitting(true);
    setFeedback(null);
    const derived = active === "rail"
      ? { unitWeightKg: railUnitKg, totalWeightKg: railTotalKg, totalWeightMt: railTotalKg / 1000, truckloads: null, status: "Calculated; transport assessment required" }
      : active === "cable"
        ? { routeLengthM: routeKm * 1000, totalLengthM: cableLength, estimatedDrums: drums || null, finalDrumLengthM: remainder || null, weight: "Technical review required" }
        : active === "conductor"
          ? { routeLengthM: routeKm * 1000, totalLengthM: conductorLength, conductorCount, estimatedDrums: drums || null, finalDrumLengthM: remainder || null, weightAndResistance: "Technical review required" }
          : { areaAndWeight: "Technical review required: approved wire dimensions and material density are not configured" };
    const payload = {
      name: String(form.get("name") ?? ""), company: String(form.get("company") ?? ""), phone: String(form.get("phone") ?? ""), email: String(form.get("email") ?? ""),
      product: `${unitLabel} Calculator`, variant: fields.product ?? fields.designation ?? fields.type ?? fields.size ?? "Custom specification",
      quantity: String(fields.quantity ?? fields.routeKm ?? ""), location: `${String(form.get("city") || fields.city || "")}${String(form.get("state") || fields.state || "") ? `, ${String(form.get("state") || fields.state)}` : ""}`, preferredDate: fields.date ?? "",
      projectName: String(form.get("project") ?? ""), message: [String(form.get("message") ?? ""), fields.requirements ? `Project requirements: ${fields.requirements}` : ""].filter(Boolean).join("\n"), calculatorCategory: active, customerInputs: fields, calculatedResults: derived,
    };
    try {
      const response = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const result = await response.json();
      setFeedback({ ok: response.ok && result.success, text: result.message ?? "Enquiry submission failed. Please try again." });
      if (response.ok && result.success) formElement.reset();
    } catch {
      setFeedback({ ok: false, text: "Your enquiry could not be submitted. Please try again." });
    } finally { setSubmitting(false); }
  }

  return <div className="w-full scroll-mt-20">
    <nav aria-label="Product calculators" className="border-b border-[#E3D7C8] bg-[#FFFDFB] pt-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#785135]"><Calculator className="h-4 w-4 text-[#D96B4F]" /> Product calculators</div>
        <div className="flex snap-x gap-2 overflow-x-auto pb-3" role="tablist">
          {tabs.map(({ id, label, icon: Icon }) => <button key={id} type="button" role="tab" aria-selected={active === id} onClick={() => choose(id)} className={`flex shrink-0 snap-start items-center gap-2 rounded-xl border px-4 py-3 text-sm font-bold transition-colors ${active === id ? "border-[#D96B4F] bg-[#D96B4F] text-white shadow-sm" : "border-[#E3D7C8] bg-white text-[#573A29] hover:border-[#D96B4F]"}`}><Icon className="h-4 w-4" />{label}{id !== "psc" && <span className="hidden text-[10px] opacity-75 sm:inline">CALCULATOR</span>}</button>)}
        </div>
      </div>
    </nav>
    <div className={active === "psc" ? "block" : "hidden"}><QuoteCalculator /></div>
    <div className={active === "wire" ? "block" : "hidden"}><WireTechnicalCalculator /></div>
    {active !== "psc" && active !== "wire" && fields && <section className="animate-rise w-full border-b border-[#E3D7C8] bg-[#FFFDFB] py-14 sm:py-20" key={active}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="max-w-3xl"><div className="inline-flex items-center gap-2 rounded-full bg-[#FEF4F0] px-3.5 py-1 text-xs font-bold text-[#D96B4F]"><Calculator className="h-3.5 w-3.5" /> PROJECT QUANTITY & QUOTE PLANNER</div><h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#1A1614] sm:text-4xl">{active === "rail" ? "Rail Pole Calculator" : active === "cable" ? "Cable / AB Cable Calculator" : "Overhead Conductor Calculator"}</h2><p className="mt-4 text-base text-[#573A29]">Plan the requested project quantity and submit its specifications for a product quotation. Engineering values are shown only when supported by catalogue data.</p></header>
        <div className="mt-9 grid items-start gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-[#E3D7C8] bg-[#FAF7F2] p-5 sm:p-7">
            <h3 className="mb-6 flex items-center gap-2 text-lg font-bold text-[#1A1614]"><Ruler className="h-5 w-5 text-[#D96B4F]" />Project specifications</h3>
            <div className="space-y-5">
              {active === "rail" && <>
                <div>
                  <span className={labelClass}>Rail Pole catalogue variant</span>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {railPoleCalculatorVariants.map(item => <button
                      key={item.label}
                      type="button"
                      aria-pressed={fields.product === item.label}
                      onClick={() => update("product", item.label)}
                      className={`rounded-xl border px-3 py-3 text-left text-sm font-semibold transition-colors ${fields.product === item.label ? "border-[#D96B4F] bg-[#FEF4F0] text-[#C4573B] ring-1 ring-[#D96B4F]" : "border-[#E3D7C8] bg-white text-[#573A29] hover:border-[#D96B4F]"}`}
                    >{item.lengthM} m Rail Pole <span className="block text-xs opacity-80">{item.weightKgPerM} kg/m</span></button>)}
                  </div>
                </div>
                <NumberField label="Required quantity" value={fields.quantity} onChange={v => update("quantity", v)} unit="poles" min="1" step="1" required />
                <div className="grid gap-4 sm:grid-cols-2"><SelectField label="Delivery state" value={fields.state} onChange={v => update("state", v)} options={["Telangana", "Andhra Pradesh", "Maharashtra", "Karnataka", "Tamil Nadu", "Odisha", "Other"]} /><TextField label="Delivery district / city" value={fields.city} onChange={v => update("city", v)} placeholder="City or district" /></div>
                <TextField label="Required delivery date" type="date" value={fields.date} onChange={v => update("date", v)} />
                <TextField label="Custom specification / project requirements" value={fields.requirements} onChange={v => update("requirements", v)} placeholder="Custom requirements will receive technical review" />
              </>}
              {active === "cable" && <>
                <NumberField label="Required cable size" unit="sq. mm" value={fields.size} onChange={v => update("size", v)} min={String(abCableCatalogueRange.minimumAreaMm2)} max={String(abCableCatalogueRange.maximumAreaMm2)} required />
                <div className="grid gap-4 sm:grid-cols-2"><NumberField label="Phase cores" value={fields.phases} onChange={v => update("phases", v)} min="1" step="1" /><TextField label="Neutral / messenger configuration" value={fields.messenger} onChange={v => update("messenger", v)} /></div>
                <div className="grid gap-4 sm:grid-cols-2"><NumberField label="Route length" unit="km" value={fields.routeKm} onChange={v => update("routeKm", v)} /><NumberField label="Number of runs" value={fields.runs} onChange={v => update("runs", v)} min="1" step="1" /></div>
                <div className="grid gap-4 sm:grid-cols-2"><TextField label="Installation application" value={fields.application} onChange={v => update("application", v)} placeholder="Distribution / service / other" /><SelectField label="Delivery state" value={fields.state} onChange={v => update("state", v)} options={["Telangana", "Andhra Pradesh", "Maharashtra", "Karnataka", "Tamil Nadu", "Odisha", "Other"]} /></div>
                <div className="grid gap-4 sm:grid-cols-2"><NumberField label="Required drum length" unit="m" value={fields.drumLength} onChange={v => update("drumLength", v)} /><NumberField label="Known drum count" value={fields.drumsKnown} onChange={v => update("drumsKnown", v)} min="1" step="1" /></div>
                <details className="rounded-xl border border-[#E3D7C8] bg-white p-4"><summary className="flex cursor-pointer items-center gap-2 text-sm font-bold text-[#573A29]"><Gauge className="h-4 w-4" />Optional electrical inputs</summary><div className="mt-4 grid gap-4 sm:grid-cols-2"><TextField label="Voltage rating" value={fields.voltage} onChange={v => update("voltage", v)} /><NumberField label="Load" unit="kW / kVA" value={fields.load} onChange={v => update("load", v)} /><NumberField label="Power factor" value={fields.powerFactor} onChange={v => update("powerFactor", v)} /><TextField label="Installation conditions" value={fields.installation} onChange={v => update("installation", v)} /></div><p className="mt-3 text-xs text-[#6E635D]">Ampacity, voltage drop and cable sizing need verified product and installation data. This planner does not recommend cable size.</p></details>
              </>}
              {active === "conductor" && <>
                <div className="grid gap-4 sm:grid-cols-2"><SelectField label="Conductor type" value={fields.type} onChange={v => update("type", v)} options={[...supportedConductorFamilies, "Other approved type"]} /><SelectField label="Catalogue designation" value={fields.designation} onChange={v => update("designation", v)} options={[...conductorCatalogueDesignations, "Custom / other"]} /></div>
                <div className="grid gap-4 sm:grid-cols-2"><NumberField label="Nominal aluminium area" unit="sq. mm" value={fields.area} onChange={v => update("area", v)} /><NumberField label="Required line length" unit="km" value={fields.routeKm} onChange={v => update("routeKm", v)} /></div>
                <div className="grid gap-4 sm:grid-cols-3"><NumberField label="Phases" value={fields.phases} onChange={v => update("phases", v)} min="1" step="1" /><NumberField label="Circuits" value={fields.circuits} onChange={v => update("circuits", v)} min="1" step="1" /><NumberField label="Conductors / phase" value={fields.perPhase} onChange={v => update("perPhase", v)} min="1" step="1" /></div>
                <div className="grid gap-4 sm:grid-cols-2"><NumberField label="Required drum length" unit="m" value={fields.drumLength} onChange={v => update("drumLength", v)} /><SelectField label="Delivery state" value={fields.state} onChange={v => update("state", v)} options={["Telangana", "Andhra Pradesh", "Maharashtra", "Karnataka", "Tamil Nadu", "Odisha", "Other"]} /></div>
                <details className="rounded-xl border border-[#E3D7C8] bg-white p-4"><summary className="flex cursor-pointer items-center gap-2 text-sm font-bold text-[#573A29]"><Gauge className="h-4 w-4" />Optional line design inputs</summary><div className="mt-4 grid gap-4 sm:grid-cols-2"><TextField label="Operating voltage" value={fields.voltage} onChange={v => update("voltage", v)} /><NumberField label="Design current" unit="A" value={fields.current} onChange={v => update("current", v)} /><NumberField label="Ambient temperature" unit="°C" value={fields.ambient} onChange={v => update("ambient", v)} /><NumberField label="Span length" unit="m" value={fields.span} onChange={v => update("span", v)} /><TextField label="Wind conditions" value={fields.wind} onChange={v => update("wind", v)} /><NumberField label="Maximum operating temperature" unit="°C" value={fields.maxTemp} onChange={v => update("maxTemp", v)} /></div><p className="mt-3 text-xs text-[#6E635D]">The catalogue contains unverified conductor data. Ampacity, resistance, sag, tension, losses and clearances require technical review.</p></details>
              </>}
            </div>
          </div>
          <div className="rounded-3xl border border-[#E3D7C8] bg-white p-5 shadow-sm sm:p-7">
            <div className="flex items-start justify-between gap-4 border-b border-[#E3D7C8] pb-4"><div><span className="text-xs font-bold uppercase tracking-wider text-[#D96B4F]">Project summary</span><h3 className="mt-1 text-xl font-extrabold text-[#1A1614]">Bill of Materials Planner</h3></div><span className="shrink-0 rounded-full bg-[#FEF4F0] px-3 py-1 text-[10px] font-bold text-[#D96B4F]">{active === "rail" ? "CALCULATED" : active === "cable" || active === "conductor" ? "LENGTH ESTIMATE" : "TECHNICAL REVIEW"}</span></div>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {active === "rail" ? <><Metric label="Selected product" value={fields.product} /><Metric label="Pole length" value={`${rail?.length ?? "—"} m`} /><Metric label="Weight per metre" value={`${rail?.kgm ?? "—"} kg/m`} /><Metric label="Weight per pole" value={`${railUnitKg.toLocaleString()} kg`} /><Metric label="Required quantity" value={`${Number.isFinite(railQty) && railQty > 0 ? railQty.toLocaleString() : "—"} poles`} /><Metric label="Total material weight" value={Number.isFinite(railQty) && railQty > 0 ? `${railTotalKg.toLocaleString()} kg` : "—"} note={Number.isFinite(railQty) && railQty > 0 ? `${(railTotalKg / 1000).toFixed(2)} MT` : "Enter a positive quantity"} /></> : <><Metric label="Product specification" value={active === "cable" ? (fields.size === "Select catalogue size" ? "Select size" : fields.size) : `${fields.type} · ${fields.designation}`} /><Metric label="Total route length" value={fields.routeKm ? `${routeKm.toLocaleString()} km` : "Not entered"} /><Metric label="Total material length" value={fields.routeKm ? `${totalLength.toLocaleString()} m` : "Not entered"} note={active === "conductor" ? `${conductorCount || 0} conductors across phases and circuits` : `${routeRuns || 0} cable runs`} /><Metric label="Estimated drums" value={drums ? `${drums}` : "Enter drum length"} note={drums ? `Final drum: ${remainder.toLocaleString()} m` : "Drum count not assumed"} /><Metric label="Estimated weight" value="Technical review" note="No verified product-specific kg/km data" /><Metric label="Electrical design" value="Technical review" note="No safety or sizing recommendation provided" /></>}
            </div>
            <div className="mt-4 flex gap-3 rounded-2xl border border-[#E3D7C8] bg-[#F6F1EC] p-4 text-xs leading-5 text-[#4A2D1A]"><ClipboardList className="mt-0.5 h-4 w-4 shrink-0 text-[#D96B4F]" /><p><strong>Technical review required.</strong> Quantity estimates are preliminary and are not engineering approval, a product certification, or a commercial quotation. Custom or incomplete specifications will be confirmed by Clamshell.</p></div>
            {active === "rail" && <div className="mt-3 flex items-center gap-2 text-xs text-[#6E635D]"><MapPin className="h-4 w-4 text-[#D96B4F]" />Delivery: {fields.city ? `${fields.city}, ` : ""}{fields.state || "Not specified"} · Logistics assessment required</div>}
          </div>
        </div>
        <form onSubmit={submit} className="mt-6 rounded-3xl border border-[#E3D7C8] bg-[#FAF7F2] p-5 sm:p-7">
          <div className="mb-5"><span className="text-xs font-bold uppercase tracking-wider text-[#D96B4F]">Project enquiry</span><h3 className="mt-1 text-xl font-extrabold text-[#1A1614]">Request a technical quotation</h3></div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"><input className={inputClass} name="name" required aria-label="Contact person" placeholder="Contact person" /><input className={inputClass} name="company" aria-label="Company / organization" placeholder="Company / organization" /><input className={inputClass} name="phone" type="tel" required aria-label="Mobile number" placeholder="Mobile number" /><input className={inputClass} name="email" type="email" required aria-label="Official email" placeholder="Official email" /><input className={inputClass} name="state" aria-label="Delivery state" placeholder="Delivery state" /><input className={inputClass} name="city" aria-label="Delivery city" placeholder="Delivery city" /><input className={inputClass} name="project" aria-label="Project name" placeholder="Project name" /><input className={`${inputClass} sm:col-span-2`} name="message" aria-label="Additional technical requirements" placeholder="Additional technical requirements" /></div>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center"><button type="submit" disabled={submitting} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#D96B4F] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#C4573B] disabled:cursor-wait disabled:opacity-60 sm:w-auto">{submitting ? <><LoaderCircle className="h-4 w-4 animate-spin" />Submitting enquiry…</> : "Submit quotation enquiry"}</button>{feedback && <p role="status" className={`flex items-center gap-2 text-sm ${feedback.ok ? "text-green-800" : "text-red-700"}`}>{feedback.ok && <CheckCircle2 className="h-4 w-4" />}{feedback.text}</p>}</div>
        </form>
      </div>
    </section>}
  </div>;
}

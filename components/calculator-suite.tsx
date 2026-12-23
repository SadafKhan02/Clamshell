"use client";

import { useState } from "react";
import {
  Cable, Calculator, ClipboardList, Factory, Gauge,
  Ruler, Zap,
} from "lucide-react";
import { QuoteCalculator } from "@/components/quote-calculator";
import { RailPoleIcon } from "@/components/rail-pole-icon";
import { WireTechnicalCalculator } from "@/components/wire-technical-calculator";
import { WhatsAppShareButton } from "@/components/whatsapp-share-button";
import {
  calculatePricing,
  formatRupees,
  PricingControls,
  PricingSummary,
} from "@/components/calculator-pricing";
import {
  conductorCatalogueDesignations,
  railPoleCalculatorVariants,
  supportedConductorFamilies,
} from "@/data/calculator-specifications";

type Category = "psc" | "rail" | "wire" | "conductor";
type Fields = Record<string, string>;
const tabs: { id: Category; label: string; icon: typeof Calculator }[] = [
  { id: "psc", label: "PSC Pole", icon: Factory },
  { id: "rail", label: "Rail Pole", icon: RailPoleIcon },
  { id: "wire", label: "Wire & Cable", icon: Cable },
  { id: "conductor", label: "Conductor", icon: Zap },
];
const defaults: Record<Exclude<Category, "psc">, Fields> = {
  rail: { product: "13 m Rail Pole · 60 kg/m", quantity: "100", requirements: "" },
  wire: { product: "Super Enamelled Wire", diameter: "", width: "", thickness: "", length: "", quantity: "", insulation: "", requirements: "" },
  conductor: { type: "ACSR", designation: "Mole", area: "10", routeKm: "", drumLength: "", state: "Telangana", voltage: "", current: "", ambient: "", span: "", wind: "", maxTemp: "" },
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
  const [pricingValues, setPricingValues] = useState({
    rail: { unitRate: "", gstRate: "" },
    conductor: { unitRate: "", gstRate: "" },
  });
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
  const drumLength = Number(fields?.drumLength);
  const totalLength = routeKm * 1000;
  const drums = drumLength > 0 && totalLength > 0
    ? Math.ceil(totalLength / drumLength) : 0;
  const remainder = drums > 0 ? totalLength - (drums - 1) * drumLength : 0;
  const pricingCategory = active === "rail" ? "rail" : "conductor";
  const selectedPricing = pricingValues[pricingCategory];
  const pricingQuantity = active === "rail" ? railQty : routeKm;
  const pricingUnit = active === "rail" ? "pole" : "km";
  const pricing = calculatePricing(pricingQuantity, selectedPricing.unitRate, selectedPricing.gstRate);
  function choose(id: Category) {
    setActive(id);
  }
  function updatePricing(key: "unitRate" | "gstRate", value: string) {
    setPricingValues(old => ({
      ...old,
      [pricingCategory]: { ...old[pricingCategory], [key]: value },
    }));
  }

  return <div className="w-full scroll-mt-20">
    <nav aria-label="Product calculators" className="border-b border-[#E3D7C8] bg-[#FFFDFB] py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-5 text-3xl font-extrabold tracking-tight text-[#1A1614] sm:text-4xl">Plan your project with our calculators</h2>
        <div className="flex flex-wrap gap-3" role="tablist">
          {tabs.map(({ id, label, icon: Icon }) => <button key={id} type="button" role="tab" aria-selected={active === id} onClick={() => choose(id)} className={`flex min-h-14 shrink-0 items-center gap-3 rounded-xl border px-5 py-4 text-base font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96B4F] focus-visible:ring-offset-2 ${active === id ? "border-[#D96B4F] bg-[#D96B4F] text-white shadow-md" : "border-[#E3D7C8] bg-white text-[#573A29] hover:border-[#D96B4F] hover:bg-[#FEF4F0] hover:shadow-sm"}`}><Icon className="h-5 w-5" />{label}</button>)}
        </div>
      </div>
    </nav>
    <div className={active === "psc" ? "block" : "hidden"}><QuoteCalculator showHeader={false} /></div>
    <div className={active === "wire" ? "block" : "hidden"}><WireTechnicalCalculator /></div>
    {active !== "psc" && active !== "wire" && fields && <section className="animate-rise w-full border-b border-[#E3D7C8] bg-[#FFFDFB] py-8 sm:py-10" key={active}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-6 lg:grid-cols-2">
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
                <TextField label="Custom specification / project requirements" value={fields.requirements} onChange={v => update("requirements", v)} placeholder="Custom requirements will receive technical review" />
              </>}
              {active === "conductor" && <>
                <div className="grid gap-4 sm:grid-cols-2"><SelectField label="Conductor type" value={fields.type} onChange={v => update("type", v)} options={[...supportedConductorFamilies, "Other approved type"]} /><SelectField label="Catalogue designation" value={fields.designation} onChange={v => update("designation", v)} options={[...conductorCatalogueDesignations, "Custom / other"]} /></div>
                <div className="grid gap-4 sm:grid-cols-2"><NumberField label="Nominal aluminium area" unit="sq. mm" value={fields.area} onChange={v => update("area", v)} /><NumberField label="Required line length" unit="km" value={fields.routeKm} onChange={v => update("routeKm", v)} /></div>
                <div className="grid gap-4 sm:grid-cols-2"><NumberField label="Required drum length" unit="m" value={fields.drumLength} onChange={v => update("drumLength", v)} /><SelectField label="Delivery state" value={fields.state} onChange={v => update("state", v)} options={["Telangana", "Andhra Pradesh", "Maharashtra", "Karnataka", "Tamil Nadu", "Odisha", "Other"]} /></div>
                <details className="rounded-xl border border-[#E3D7C8] bg-white p-4"><summary className="flex cursor-pointer items-center gap-2 text-sm font-bold text-[#573A29]"><Gauge className="h-4 w-4" />Optional line design inputs</summary><div className="mt-4 grid gap-4 sm:grid-cols-2"><TextField label="Operating voltage" value={fields.voltage} onChange={v => update("voltage", v)} /><NumberField label="Design current" unit="A" value={fields.current} onChange={v => update("current", v)} /><NumberField label="Ambient temperature" unit="°C" value={fields.ambient} onChange={v => update("ambient", v)} /><NumberField label="Span length" unit="m" value={fields.span} onChange={v => update("span", v)} /><TextField label="Wind conditions" value={fields.wind} onChange={v => update("wind", v)} /><NumberField label="Maximum operating temperature" unit="°C" value={fields.maxTemp} onChange={v => update("maxTemp", v)} /></div><p className="mt-3 text-xs text-[#6E635D]">The catalogue contains unverified conductor data. Ampacity, resistance, sag, tension, losses and clearances require technical review.</p></details>
              </>}
              <PricingControls
                unitLabel={pricingUnit}
                unitRate={selectedPricing.unitRate}
                onUnitRateChange={value => updatePricing("unitRate", value)}
                gstRate={selectedPricing.gstRate}
                onGstRateChange={value => updatePricing("gstRate", value)}
              />
            </div>
          </div>
          <div className="rounded-3xl border border-[#E3D7C8] bg-white p-5 shadow-sm sm:p-7">
            <div className="flex items-start justify-between gap-4 border-b border-[#E3D7C8] pb-4"><div><span className="text-xs font-bold uppercase tracking-wider text-[#D96B4F]">Project summary</span><h3 className="mt-1 text-xl font-extrabold text-[#1A1614]">Bill of Materials Planner</h3></div><span className="shrink-0 rounded-full bg-[#FEF4F0] px-3 py-1 text-[10px] font-bold text-[#D96B4F]">{active === "rail" ? "CALCULATED" : active === "conductor" ? "LENGTH ESTIMATE" : "TECHNICAL REVIEW"}</span></div>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {active === "rail" ? <><Metric label="Selected product" value={fields.product} /><Metric label="Pole length" value={`${rail?.length ?? "—"} m`} /><Metric label="Weight per metre" value={`${rail?.kgm ?? "—"} kg/m`} /><Metric label="Weight per pole" value={`${railUnitKg.toLocaleString("en-IN")} kg`} /><Metric label="Required quantity" value={`${Number.isFinite(railQty) && railQty > 0 ? railQty.toLocaleString("en-IN") : "—"} poles`} /><Metric label="Total material weight" value={Number.isFinite(railQty) && railQty > 0 ? `${railTotalKg.toLocaleString("en-IN")} kg` : "—"} note={Number.isFinite(railQty) && railQty > 0 ? `${(railTotalKg / 1000).toFixed(2)} MT` : "Enter a positive quantity"} /></> : <><Metric label="Product specification" value={`${fields.type} · ${fields.designation}`} /><Metric label="Total route length" value={fields.routeKm ? `${routeKm.toLocaleString("en-IN")} km` : "Not entered"} /><Metric label="Total material length" value={fields.routeKm ? `${totalLength.toLocaleString("en-IN")} m` : "Not entered"} /><Metric label="Estimated drums" value={drums ? `${drums}` : "Enter drum length"} note={drums ? `Final drum: ${remainder.toLocaleString("en-IN")} m` : "Drum count not assumed"} /><Metric label="Estimated weight" value="Technical review" note="No verified product-specific kg/km data" /><Metric label="Electrical design" value="Technical review" note="No safety or sizing recommendation provided" /></>}
            </div>
            <div className="mt-4">
              <PricingSummary
                quantity={pricingQuantity}
                unitLabel={pricingUnit}
                unitRate={selectedPricing.unitRate}
                gstRate={selectedPricing.gstRate}
              />
            </div>
            <div className="mt-4 flex gap-3 rounded-2xl border border-[#E3D7C8] bg-[#F6F1EC] p-4 text-xs leading-5 text-[#4A2D1A]"><ClipboardList className="mt-0.5 h-4 w-4 shrink-0 text-[#D96B4F]" /><p><strong>Technical review required.</strong> Quantity estimates are preliminary and are not engineering approval, a product certification, or a commercial quotation. Custom or incomplete specifications will be confirmed by Clamshell.</p></div>
            <div className="mt-4 flex justify-end">
              <WhatsAppShareButton message={[
                `*Clamshell Infrastructure — ${active === "rail" ? "Rail Pole" : "Conductor"} Requirement*`,
                "*Calculator inputs*",
                ...Object.entries(fields).filter(([, value]) => value !== "").map(([key, value]) => `${key.replace(/([A-Z])/g, " $1").replace(/^./, letter => letter.toUpperCase())}: ${value}`),
                "",
                "*Calculated summary*",
                ...(active === "rail"
                  ? [`Product: ${fields.product}`, `Pole length: ${rail?.length ?? "Not available"} m`, `Weight per metre: ${rail?.kgm ?? "Not available"} kg/m`, `Estimated weight per pole: ${railUnitKg.toLocaleString("en-IN")} kg`, `Quantity: ${Number.isFinite(railQty) && railQty > 0 ? railQty.toLocaleString("en-IN") : "Not entered"} poles`, `Estimated total material weight: ${Number.isFinite(railQty) && railQty > 0 ? `${railTotalKg.toLocaleString("en-IN")} kg (${(railTotalKg / 1000).toFixed(2)} MT)` : "Not available"}`]
                  : [`Product: ${fields.type} · ${fields.designation}`, `Nominal aluminium area: ${fields.area} mm²`, `Route length: ${fields.routeKm || "Not entered"} km`, `Total material length: ${fields.routeKm ? `${totalLength.toLocaleString("en-IN")} m` : "Not entered"}`, `Estimated drums: ${drums || "Not calculated"}`, `Final drum length: ${drums ? `${remainder.toLocaleString("en-IN")} m` : "Not available"}`, "Weight and electrical design: technical review required"]),
                pricing
                  ? `Price subtotal: ${formatRupees(pricing.subtotal)}`: "Pricing subtotal: not calculated",
                pricing
                  ? `GST (${selectedPricing.gstRate}%): ${formatRupees(pricing.gstAmount)}`: "GST estimate: select a rate",
                pricing
                  ? `Total including GST: ${formatRupees(pricing.total)}`: "Pricing total: not calculated",
                "Preliminary estimate only. Final specifications require technical confirmation.",
              ].join("\n")} />
            </div>
          </div>
        </div>
      </div>
    </section>}
  </div>;
}

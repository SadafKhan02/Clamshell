import Image from "next/image";
import { Download, Ruler } from "lucide-react";
import {
  PscPoleDrawingViewer,
  type PscPoleDrawingView,
  type PscPoleProductImage,
} from "@/components/psc-pole-drawing-viewer";
import { PscPoleProductHero } from "@/components/psc-pole-product-hero";
import { PscPoleQuoteForm } from "@/components/psc-pole-quote-form";
import { PscPoleSpecificationDownload } from "@/components/psc-pole-specification-download";
import type { ProductEntry } from "@/data/products";

const drawingSrc = "/CLAMSHELL%208M%20200KGS%20PSC%20POLE%20DRAWING.jpg.jpeg";
const drawingWidth = 2319;
const drawingHeight = 3405;
const drawingViews = [
  { id: "elevation", label: "Details", region: { x: 35, y: 120, width: 995, height: 3220 } },
  { id: "side", label: "Side View", region: { x: 0, y: 120, width: 1000, height: 1500 }, zoomFactor: 1.55 },
  { id: "top", label: "Plan at Top", region: { x: 1110, y: 180, width: 750, height: 500 } },
  { id: "aa", label: "Plan at A-A", region: { x: 1060, y: 720, width: 800, height: 560 } },
  { id: "bottom", label: "Plan at Bottom", region: { x: 1000, y: 1300, width: 930, height: 580 } },
  { id: "technical-details", label: "Technical Details", region: { x: 800, y: 1800, width: 1600, height: 1500 }, zoomFactor: 1.25 },
  {
    id: "complete",
    label: "Complete Drawing",
    region: { x: 0, y: 0, width: drawingWidth, height: drawingHeight },
  },
] satisfies readonly [PscPoleDrawingView, ...PscPoleDrawingView[]];
const productImages: PscPoleProductImage[] = [
  {
    src: "/8m-200kg.png",
    alt: "Finished 8 metre, 200 kilogram working-load PSC poles in product stock.",
    caption: "8 m / 200 kg PSC pole stock",
  },
  {
    src: "/8m-140kg.png",
    alt: "Finished 8 metre PSC poles arranged in outdoor product stock.",
    caption: "8 m PSC pole product stock",
  },
  {
    src: "/9m-300kg.png",
    alt: "Finished 9 metre PSC poles arranged at the production site.",
    caption: "9 m / 300 kg PSC pole stock",
  },
];

const specifications = [
  { group: "General dimensions", rows: [["Overall length", "8,000 mm"], ["Top section", "145 × 90 mm"], ["Bottom section", "290 × 90 mm"], ["Planting depth", "1,500 mm"], ["Load application point", "600 mm from top"]] },
  { group: "Concrete specifications", rows: [["Concrete grade", "M-42"], ["Concrete quantity", "0.157 m³"], ["Minimum 28-day cube strength", "420 kg/cm²"], ["Clear cover", "20 mm"]] },
  { group: "Reinforcement details", rows: [["Prestressing wire diameter", "4 mm"], ["Tensioned wires", "12"], ["Untensioned wires", "2"], ["Prestress per 4 mm wire", "1,760 kg"], ["4 mm wire ultimate tensile strength", "17,500 kg/cm²"], ["GI earth wire", "8 SWG, 1 number"]] },
  { group: "Structural performance", rows: [["Working load", "200 kg"], ["Ultimate load", "500 kg"], ["Factor of safety", "2.5"], ["Theoretical pole weight", "380 kg"]] },
];

const featureCard = "rounded-2xl border border-[#E3D7C8] bg-white p-5 shadow-sm";

function getPoleSpecification(product: ProductEntry, label: string) {
  const specification = product.details.specifications.find(
    item => item.label.toLowerCase() === label.toLowerCase(),
  );
  if (!specification) {
    throw new Error(`Missing ${label} specification for ${product.routeSlug}.`);
  }
  return specification.value;
}

export function PscPoleProductPage({ product }: { product: ProductEntry }) {
  const length = getPoleSpecification(product, "Length");
  const workingLoad = getPoleSpecification(product, "Working load");
  const ultimateLoad = getPoleSpecification(product, "Ultimate load");
  const theoreticalWeight = getPoleSpecification(product, "Theoretical pole weight");

  return (
    <main className="bg-[#FDFBF9] text-[#1A1614]">
      <PscPoleProductHero
        categoryLabel={product.details.categoryLabel}
        categoryHref={product.category === "poles" ? "/product/category/pscc-poles" : "/product/category/wires"}
        breadcrumbLabel={`${length} / ${workingLoad} W/L`}
        length={length}
        workingLoad={workingLoad}
        ultimateLoad={ultimateLoad}
        theoreticalWeight={theoreticalWeight}
        image={product.image}
        imageAlt={product.imageAlt}
      />
      <section id="engineering-drawing" aria-labelledby="drawing-heading" className="mx-auto max-w-7xl scroll-mt-8 px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#D96B4F]">Primary technical reference</p><h2 id="drawing-heading" className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Interactive Engineering Drawing</h2><p className="mt-3 text-sm leading-6 text-[#6E635D]">Navigate the original sheet by view, zoom and pan to inspect its dimensions and reinforcement notes.</p></div>
          <a href={drawingSrc} download="clamshell-8m-200kg-psc-pole-original-drawing.jpg.jpeg" className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-[#D96B4F] px-4 py-2.5 text-sm font-bold text-[#983B23] transition hover:bg-[#FEF4F0]"><Download className="h-4 w-4" />Original drawing</a>
        </div>
        <PscPoleDrawingViewer
          drawingSrc={drawingSrc}
          drawingTitle="Original 8 m / 200 kg reinforcement drawing"
          drawingAlt="Original reinforcement details and technical guarantee particulars for the 8 metre, 200 kilogram working load PSC pole."
          downloadFilename="clamshell-8m-200kg-psc-pole-original-drawing.jpg.jpeg"
          sourceWidth={drawingWidth}
          sourceHeight={drawingHeight}
          views={drawingViews}
          productImages={productImages}
        />
      </section>

      <section aria-labelledby="technical-dashboard-heading" className="border-y border-[#E3D7C8] bg-[#F6F3EE] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#D96B4F]">Drawing values</p><h2 id="technical-dashboard-heading" className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Technical Specification Dashboard</h2><p className="mt-3 max-w-2xl text-sm leading-6 text-[#6E635D]">Specifications below are transcribed from the supplied 8 m / 200 kg W/L engineering drawing.</p></div>
            <PscPoleSpecificationDownload />
          </div>
          <div className="mt-8 overflow-hidden rounded-3xl border border-[#E3D7C8] bg-white shadow-sm">
            {specifications.map((section, index) => (
              <div key={section.group} className={index ? "border-t border-[#E3D7C8]" : ""}>
                <h3 className="bg-[#FAF7F2] px-5 py-3.5 text-sm font-extrabold text-[#4A2D1A] sm:px-7">{section.group}</h3>
                <dl className="divide-y divide-[#EDE3D7] sm:grid sm:grid-cols-2 sm:divide-y-0">
                  {section.rows.map(([label, value], rowIndex) => <div key={label} className={`grid grid-cols-[minmax(0,1fr)_auto] gap-4 px-5 py-3.5 text-sm sm:px-7 ${rowIndex % 2 === 1 ? "sm:bg-[#FDFBF9]" : ""}`}><dt className="text-[#6E635D]">{label}</dt><dd className="text-right font-bold text-[#1A1614]">{value}</dd></div>)}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="dimensions-heading" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
        <div className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#D96B4F]">Section geometry</p><h2 id="dimensions-heading" className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Pole Dimensions &amp; Structural Geometry</h2><p className="mt-3 text-sm leading-6 text-[#6E635D]">Cross-section dimensions and setting depth are read from the original drawing. No intermediate dimensions are inferred.</p></div>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[["Top section", "145 × 90 mm", "Plan at Top"], ["Bottom section", "290 × 90 mm", "Plan at Bottom"], ["Planting depth", "1,500 mm", "Details"], ["Load point from top", "600 mm", "Details"]].map(([label, value, view]) => <article key={label} className={featureCard}><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FEF4F0] text-[#D96B4F]"><Ruler className="h-5 w-5" /></div><p className="mt-4 text-xs font-semibold text-[#6E635D]">{label}</p><p className="mt-1 text-xl font-black text-[#1A1614]">{value}</p><p className="mt-2 text-xs text-[#6E635D]">See {view} on the source sheet.</p></article>)}
        </div>
        <div className="mt-5 rounded-2xl border border-[#E3D7C8] bg-[#FAF7F2] p-5 text-sm leading-6 text-[#4A2D1A]"><strong>Derived projection:</strong> approximately 6,500 mm above ground (8,000 mm overall length minus 1,500 mm planting depth). This is a simple subtraction, not a separate drawing dimension.</div>
      </section>

      <section aria-labelledby="reinforcement-heading" className="border-y border-[#E3D7C8] bg-[#F6F3EE] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#D96B4F]">Internal structure</p><h2 id="reinforcement-heading" className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Internal Reinforcement Structure</h2><p className="mt-3 text-sm leading-6 text-[#6E635D]">The drawing distinguishes tensioned and untensioned wires. It does not depict all 14 wires as tensioned.</p></div>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            <article className={featureCard}><p className="text-xs font-bold uppercase tracking-wide text-[#D96B4F]">Tensioned reinforcement</p><p className="mt-3 text-3xl font-black">12 × 4 mm / HT Wire</p><p className="mt-2 text-sm leading-6 text-[#6E635D]">Prestress applied to each wire: 1,760 kg. The drawing marks these as filled circles / O.</p></article>
            <article className={featureCard}><p className="text-xs font-bold uppercase tracking-wide text-[#785135]">Untensioned reinforcement</p><p className="mt-3 text-3xl font-black">2 × 4 mm</p><p className="mt-2 text-sm leading-6 text-[#6E635D]">The drawing marks these separately with X symbols.</p></article>
            <article className={featureCard}><p className="text-xs font-bold uppercase tracking-wide text-[#785135]">Earth wire</p><p className="mt-3 text-3xl font-black">8 SWG · 1 no.</p><p className="mt-2 text-sm leading-6 text-[#6E635D]">The plus sign indicates a possible earth wire position on the source drawing.</p></article>
          </div>
          <p className="mt-5 rounded-2xl border border-[#E3D7C8] bg-white p-4 text-sm text-[#4A2D1A]"><strong>Drawing legend:</strong> O = tensioned wire · X = untensioned wire · + = possible position of earth wire.</p>
        </div>
      </section>

      <section aria-labelledby="performance-heading" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
        <div className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#D96B4F]">Design loading</p><h2 id="performance-heading" className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Structural Performance &amp; Load Specifications</h2><p className="mt-3 text-sm leading-6 text-[#6E635D]">Loads and theoretical mass are kept distinct and transcribed from this product’s drawing.</p></div>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <article className="rounded-2xl border border-[#D96B4F] bg-[#FEF4F0] p-5"><p className="text-xs font-bold uppercase tracking-wide text-[#983B23]">Working load</p><p className="mt-2 text-3xl font-black text-[#1A1614]">200 kg</p></article>
          <article className="rounded-2xl border border-[#D96B4F] bg-[#FEF4F0] p-5"><p className="text-xs font-bold uppercase tracking-wide text-[#983B23]">Ultimate load</p><p className="mt-2 text-3xl font-black text-[#1A1614]">500 kg</p></article>
          <article className={featureCard}><p className="text-xs font-bold uppercase tracking-wide text-[#6E635D]">Factor of safety</p><p className="mt-2 text-3xl font-black">2.5</p></article>
          <article className={featureCard}><p className="text-xs font-bold uppercase tracking-wide text-[#6E635D]">Theoretical pole weight</p><p className="mt-2 text-3xl font-black">380 kg</p><p className="mt-1 text-xs text-[#6E635D]">Not shipment gross weight.</p></article>
        </div>
        <p className="mt-4 text-sm text-[#6E635D]">Load application point: 600 mm from top, as shown on the drawing.</p>
      </section>

      <section aria-labelledby="manufacturing-heading" className="border-y border-[#E3D7C8] bg-[#F6F3EE] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#D96B4F]">Company assets</p><h2 id="manufacturing-heading" className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Manufacturing &amp; Quality Information</h2><p className="mt-3 text-sm leading-6 text-[#6E635D]">Current public photographs show the pole production area and completed PSC pole stock.</p></div>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {[["/hero1.jpeg", "PSC pole production line"], ["/hero4.jpeg", "Production site and material handling area"], ["/hero5.jpeg", "Finished PSC pole stock"]].map(([src, alt]) => <figure key={src} className="overflow-hidden rounded-2xl border border-[#E3D7C8] bg-white"><div className="relative aspect-[4/3]"><Image src={src} alt={alt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" /></div><figcaption className="px-4 py-3 text-xs font-semibold text-[#4A2D1A]">{alt}</figcaption></figure>)}
          </div>
          <p className="mt-5 text-xs leading-5 text-[#6E635D]">These general production photographs do not document the manufacture or inspection of an individual 8 m / 200 kg pole.</p>
        </div>
      </section>

      <PscPoleQuoteForm />
    </main>
  );
}

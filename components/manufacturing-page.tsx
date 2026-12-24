import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ClipboardCheck,
  Factory,
  Layers3,
  ShieldCheck,
  TriangleAlert,
} from "lucide-react";
import type { ReactNode } from "react";
import { products, type ProductEntry } from "@/data/products";
import { ManufacturingProductNav } from "@/components/manufacturing-product-nav";

interface ManufacturingStage {
  name: string;
  description: string;
}

interface ManufacturingProduct {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
  description: string;
  features: string[];
  applications: string[];
  stages: ManufacturingStage[];
  qualityChecks: string[];
  technicalDetails: [string, string][];
  status: "Operational product" | "Proposed product";
}

const pscStages: ManufacturingStage[] = [
  {
    name: "Material review",
    description:
      "Review cement, aggregates, prestressing wire and the approved product drawing before production. Cement type, aggregate grading and raw-material acceptance criteria are not specified in the available drawing.",
  },
  {
    name: "Mould preparation",
    description:
      "Prepare and check the mould geometry, cleanliness and release arrangements against the approved pole drawing. The supplied drawing does not identify mould dimensions, equipment or preparation procedure.",
  },
  {
    name: "Wire placement and prestressing",
    description:
      "Position the reinforcement and apply prestress using the approved production procedure. The available 8 m / 200 kg drawing specifies twelve tensioned and two untensioned 4 mm wires; the method and tolerances require plant confirmation.",
  },
  {
    name: "Concrete batching and casting",
    description:
      "Batch and place concrete to the approved mix design, then cast the pole in its prepared mould. The 8 m / 200 kg drawing states M-42 concrete, but does not provide mix proportions, cement type or aggregate specifications.",
  },
  {
    name: "Compaction and curing",
    description:
      "Compact the placed concrete and cure it under the plant-approved schedule. Steam and water curing are process topics requested for the DPR, but their actual sequence, cycle and controls cannot be verified without that report.",
  },
  {
    name: "Release, inspection and records",
    description:
      "Release prestress and demould only in accordance with the approved procedure; inspect the finished pole and retain its batch and test records. The available source does not include the plant's release criteria or completed inspection records.",
  },
];

function getProduct(slug: string): ProductEntry {
  const product = products.find((entry) => entry.routeSlug === slug);
  if (!product) {
    throw new Error(`Missing manufacturing product data for "${slug}".`);
  }
  return product;
}

function toStages(process: string[] | undefined, productName: string): ManufacturingStage[] {
  if (!process?.length) {
    throw new Error(`Missing manufacturing process details for ${productName}.`);
  }

  return process.map((step, index) => {
    const separator = step.indexOf(":");
    if (separator < 0) {
      return { name: `Stage ${index + 1}`, description: step };
    }
    return {
      name: step.slice(0, separator).trim(),
      description: step.slice(separator + 1).trim(),
    };
  });
}

const wireProductConfigurations: Array<
  Pick<ManufacturingProduct, "id" | "qualityChecks" | "technicalDetails"> & {
    slug: string;
  }
> = [
  {
    id: "ab-cable",
    slug: "ab-cable",
    qualityChecks: [
      "Conductor resistance",
      "Insulation thickness",
      "Voltage withstand",
    ],
    technicalDetails: [
      ["Phase conductor", "Aluminium"],
      ["Phase insulation", "XLPE (as described in the catalogue)"],
      ["Messenger", "Bare aluminium-alloy"],
      ["Listed range", "10–100 mm²; confirm configuration"],
    ],
  },
  {
    id: "conductor",
    slug: "conductor",
    qualityChecks: [
      "Tensile strength and elongation",
      "Wire diameter and lay length",
      "Electrical resistance",
    ],
    technicalDetails: [
      ["Conductor material", "Aluminium alloy"],
      ["Reinforcing core", "Galvanised steel wire"],
      ["Construction", "Concentric stranding"],
      ["Catalogue status", "Dimensions and ratings require confirmation"],
    ],
  },
  {
    id: "enamelled-flat-wire",
    slug: "enamelled-flat-wire",
    qualityChecks: [
      "Dimensions and enamel thickness",
      "Continuity (pinholes)",
      "Flexibility and adhesion",
      "Breakdown voltage",
    ],
    technicalDetails: [
      ["Conductor", "Copper or aluminium"],
      ["Section", "Rectangular, with rounded corners"],
      ["Insulation", "Enamel varnish applied in multiple passes"],
      ["Dimensions / thermal class", "Not specified in the available project data"],
    ],
  },
  {
    id: "dpc-strip",
    slug: "dpc-strip",
    qualityChecks: [
      "Strip dimensions",
      "Paper thickness",
      "Cover tightness and insulation quality",
    ],
    technicalDetails: [
      ["Conductor", "Copper or aluminium"],
      ["Section", "Flat strip"],
      ["Insulation", "Two overlapping paper layers"],
      ["Strip size / paper type", "Not specified in the available project data"],
    ],
  },
  {
    id: "super-enamelled-wire",
    slug: "super-enamelled-wire",
    qualityChecks: [
      "Conductor diameter and film thickness",
      "Pinholes",
      "Elongation and adhesion",
      "Breakdown voltage",
    ],
    technicalDetails: [
      ["Conductor", "Copper or aluminium"],
      ["Construction", "Fine round wire"],
      ["Insulation", "Thin, smooth enamel film"],
      ["Enamel system / thermal class", "Not confirmed; available on request"],
    ],
  },
  {
    id: "dpc-wire",
    slug: "dpc-wire",
    qualityChecks: [
      "Wire size",
      "Paper covering thickness",
      "Cover tightness",
    ],
    technicalDetails: [
      ["Conductor", "Copper or aluminium"],
      ["Construction", "Round wire"],
      ["Insulation", "Two overlapping electrical-paper layers"],
      ["Wire size / paper type", "Not specified in the available project data"],
    ],
  },
];

const wireProducts: ManufacturingProduct[] = wireProductConfigurations.map((item) => {
  const product = getProduct(item.slug);
  return {
    ...item,
    title: product.name,
    image: product.image,
    imageAlt: product.imageAlt,
    description: product.details.introduction,
    features: product.details.features,
    applications: product.details.applications.map((application) => application.title),
    stages: toStages(product.details.manufacturingProcess, product.name),
    status: "Proposed product" as const,
  };
});

const manufacturingProducts: ManufacturingProduct[] = [
  {
    id: "psc-poles",
    title: "PSC Poles",
    image: "/8m-200kg.png",
    imageAlt: "PSC pole product reference photograph",
    description:
      "Prestressed cement concrete poles for overhead power distribution. The product range and the 8 m / 200 kg engineering drawing are represented in the current site catalogue.",
    features: [
      "Prestressed concrete construction",
      "Pole variants listed at 8 m and 9 m",
      "Working-load variants listed in the product catalogue",
    ],
    applications: [
      "Overhead power distribution",
      "Rural electrification",
      "Street lighting",
    ],
    stages: pscStages,
    qualityChecks: [
      "The 8 m / 200 kg drawing gives design dimensions, reinforcement and concrete criteria.",
      "The drawing states a minimum 28-day cube strength; no test certificates or achieved test results were supplied.",
      "Plant inspection plans, acceptance tolerances and load-test records require confirmation.",
    ],
    technicalDetails: [
      ["Concrete grade / quantity", "M-42 / 0.157 m³ (8 m / 200 kg drawing)"],
      ["28-day cube strength", "420 kg/cm² minimum (drawing value, not a test result)"],
      ["Prestressing wires", "4 mm; 12 tensioned and 2 untensioned (drawing)"],
      ["Prestress / wire UTS", "1,760 kg / 17,500 kg/cm² (drawing)"],
      ["Earth wire", "8 SWG GI, 1 number (drawing)"],
      ["Cement and aggregates", "Type, grades and mix proportions not stated in the available drawing"],
    ],
    status: "Operational product",
  },
  ...wireProducts,
];

const poleVariants = [
  ["8 m", "140 kg / 200 kg"],
  ["9 m", "300 kg / 400 kg"],
];

const poleStandards = [
  ["IS 1678:1998", "Referenced in current product copy; DPR reference not verified"],
  ["IS 1785 Part I", "Referenced in current product copy for prestressing wire; DPR reference not verified"],
];

const pageProductLinks = manufacturingProducts.map(({ id, title }) => ({
  id,
  name: title,
}));

function SectionEyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#B65338]">
      {children}
    </p>
  );
}

function ManufacturingProductSection({
  product,
  index,
}: {
  product: ManufacturingProduct;
  index: number;
}) {
  const isEven = index % 2 === 0;

  return (
    <section
      id={product.id}
      aria-labelledby={`${product.id}-heading`}
      className={`scroll-mt-40 border-b border-[#E3D7C8] py-16 sm:py-20 ${
        isEven ? "bg-white" : "bg-[#F6F3EE]"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <figure className="relative overflow-hidden rounded-3xl border border-[#E3D7C8] bg-white shadow-[0_24px_60px_rgba(51,30,17,0.10)]">
            <div className="relative aspect-[4/3]">
              <Image
                src={product.image}
                alt={product.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                unoptimized={product.id === "psc-poles" || product.id === "dpc-wire"}
                className="object-cover object-center"
              />
            </div>
          </figure>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#FEF4F0] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide text-[#983B23]">
                {product.status}
              </span>
              <span className="rounded-full border border-[#E3D7C8] px-3 py-1 text-[11px] font-bold text-[#6E635D]">
                {product.stages.length} listed stages
              </span>
            </div>
            <h2
              id={`${product.id}-heading`}
              className="mt-4 text-3xl font-extrabold tracking-tight text-[#1A1614] sm:text-4xl"
            >
              {product.title}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-[#5F554F]">
              {product.description}
            </p>
            <a
              href="#manufacturing-portfolio"
              className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#983B23] transition-colors hover:text-[#D96B4F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96B4F]"
            >
              Back to product overview <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <article className="rounded-3xl border border-[#E3D7C8] bg-white p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F6F1EC] text-[#785135]">
                <Layers3 className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="text-xl font-extrabold">Product features</h3>
            </div>
            <ul className="mt-5 space-y-3">
              {product.features.map((feature) => (
                <li key={feature} className="flex gap-3 text-sm leading-6 text-[#5F554F]">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#B65338]" aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-3xl border border-[#E3D7C8] bg-white p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F6F1EC] text-[#785135]">
                <Factory className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="text-xl font-extrabold">Applications &amp; uses</h3>
            </div>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {product.applications.map((application) => (
                <li
                  key={application}
                  className="rounded-xl bg-[#F9F7F3] px-4 py-3 text-sm font-semibold leading-5 text-[#4A2D1A]"
                >
                  {application}
                </li>
              ))}
            </ul>
          </article>
        </div>

        <section
          aria-labelledby={`${product.id}-process-heading`}
          className="mt-12 rounded-3xl border border-[#E3D7C8] bg-white p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <SectionEyebrow>Stage-by-stage overview</SectionEyebrow>
              <h3
                id={`${product.id}-process-heading`}
                className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl"
              >
                Manufacturing process
              </h3>
            </div>
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#E3D7C8] px-3 py-2 text-xs font-bold text-[#6E635D]">
              {product.stages.length} stages
            </span>
          </div>
          <ol className="mt-6 grid gap-3 md:grid-cols-2">
            {product.stages.map((stage, stageIndex) => (
              <li
                key={`${product.id}-${stage.name}`}
                className="relative rounded-2xl border border-[#EDE3D7] bg-white p-5 transition duration-200 hover:-translate-y-0.5 hover:border-[#C8B4A2] hover:shadow-md"
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#4A2D1A] text-xs font-extrabold text-white">
                    {String(stageIndex + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h4 className="font-extrabold text-[#1A1614]">{stage.name}</h4>
                    <p className="mt-2 text-sm leading-6 text-[#6E635D]">
                      {stage.description}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <article className="rounded-3xl border border-[#E3D7C8] bg-white p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FEF4F0] text-[#983B23]">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="text-xl font-extrabold">Quality assurance &amp; control</h3>
            </div>
            <ul className="mt-5 space-y-3">
              {product.qualityChecks.map((check) => (
                <li key={check} className="flex gap-3 text-sm leading-6 text-[#5F554F]">
                  <ClipboardCheck
                    className="mt-1 h-4 w-4 shrink-0 text-[#B65338]"
                    aria-hidden="true"
                  />
                  <span>{check}</span>
                </li>
              ))}
            </ul>
            {product.status === "Proposed product" && (
              <p className="mt-5 border-t border-[#EDE3D7] pt-4 text-xs leading-5 text-[#6E635D]">
                Checks shown are those described in the illustrative product workflow; they are not evidence of installed test equipment, a factory quality plan or completed product testing.
              </p>
            )}
          </article>

          <article className="rounded-3xl border border-[#E3D7C8] bg-white p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F6F1EC] text-[#785135]">
                <Layers3 className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="text-xl font-extrabold">Technical information</h3>
            </div>
            <dl className="mt-5 divide-y divide-[#EDE3D7]">
              {product.technicalDetails.map(([label, value]) => (
                <div
                  key={label}
                  className="grid gap-1 py-3 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] sm:gap-4"
                >
                  <dt className="text-xs font-semibold text-[#6E635D]">{label}</dt>
                  <dd className="text-sm font-bold leading-5 text-[#1A1614]">{value}</dd>
                </div>
              ))}
            </dl>
            {product.status === "Proposed product" && (
              <p className="mt-4 text-xs leading-5 text-[#6E635D]">
                Proposed category. Final product sizes, ratings, materials and standards require factory confirmation.
              </p>
            )}
          </article>
        </div>

        {product.id === "psc-poles" && <PscTechnicalAppendix />}
      </div>
    </section>
  );
}

function PscTechnicalAppendix() {
  return (
    <section
      aria-labelledby="psc-project-reference-heading"
      className="mt-8 rounded-3xl border border-[#D8C8B9] bg-[#4A2D1A] p-6 text-white sm:p-8"
    >
      <div className="max-w-3xl">
        <SectionEyebrow>PSC project reference</SectionEyebrow>
        <h3
          id="psc-project-reference-heading"
          className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl"
        >
          Drawing details, project data &amp; verification status
        </h3>
        <p className="mt-3 text-sm leading-6 text-white/75">
          The requested Detailed Project Report was not available in the workspace. The drawing-derived values below apply only to the identified 8 m / 200 kg pole and are not substitutes for the DPR or a production record.
        </p>
      </div>

      <div className="mt-7 grid gap-6 xl:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border border-white/15 bg-white text-[#1A1614]">
          <h4 className="border-b border-[#E3D7C8] bg-[#FBF7F2] px-5 py-4 font-extrabold">
            PSC product variants listed on the site
          </h4>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[430px] text-left text-sm">
              <thead className="bg-white text-xs uppercase tracking-wide text-[#6E635D]">
                <tr>
                  <th scope="col" className="px-5 py-3">Pole length</th>
                  <th scope="col" className="px-5 py-3">Listed working-load variants</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDE3D7]">
                {poleVariants.map(([length, loads]) => (
                  <tr key={length}>
                    <th scope="row" className="px-5 py-4 font-extrabold">{length}</th>
                    <td className="px-5 py-4">{loads}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="px-5 pb-4 text-xs leading-5 text-[#6E635D]">
            These are catalogue entries, not a complete 8 m / 9 m DPR specification sheet.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/15 bg-white text-[#1A1614]">
          <h4 className="border-b border-[#E3D7C8] bg-[#FBF7F2] px-5 py-4 font-extrabold">
            Projected production capacity
          </h4>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[480px] text-left text-sm">
              <thead className="bg-white text-xs uppercase tracking-wide text-[#6E635D]">
                <tr>
                  <th scope="col" className="px-5 py-3">Pole length</th>
                  <th scope="col" className="px-5 py-3">Projected annual capacity</th>
                  <th scope="col" className="px-5 py-3">Verified current output</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDE3D7]">
                {["8 m", "9 m"].map((length) => (
                  <tr key={length}>
                    <th scope="row" className="px-5 py-4 font-extrabold">{length}</th>
                    <td className="px-5 py-4 text-[#6E635D]">Not available</td>
                    <td className="px-5 py-4 text-[#6E635D]">Not supplied</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="px-5 pb-4 text-xs leading-5 text-[#6E635D]">
            No annual capacity projection or verified current production total is published here.
          </p>
        </div>

        <div className="rounded-2xl border border-white/15 bg-white/10 p-5">
          <h4 className="font-extrabold">Plant equipment &amp; machinery</h4>
          <p className="mt-2 text-sm leading-6 text-white/75">
            Equipment names, quantities, capacities and operating status require the missing DPR or a verified plant inventory. No machinery list is inferred or presented as installed.
          </p>
        </div>

        <div className="rounded-2xl border border-white/15 bg-white/10 p-5">
          <h4 className="font-extrabold">Indian Standards references</h4>
          <dl className="mt-3 space-y-3">
            {poleStandards.map(([standard, note]) => (
              <div key={standard}>
                <dt className="text-sm font-bold">{standard}</dt>
                <dd className="mt-1 text-xs leading-5 text-white/70">{note}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 border-t border-white/15 pt-3 text-xs leading-5 text-white/70">
            These are references in current site product copy only. The DPR&apos;s own standards list and any certification status remain unverified.
          </p>
        </div>
      </div>

      <p className="mt-6 flex items-start gap-2 rounded-xl border border-[#F5D7CD]/35 bg-[#1A1614]/20 p-4 text-xs leading-5 text-white/80">
        <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#F5D7CD]" aria-hidden="true" />
        No financial projections or confidential project details are included. “Not available” means the source file was not present; it does not imply zero capacity or zero production.
      </p>
    </section>
  );
}

export function ManufacturingPage() {
  return (
    <div className="bg-[#FDFBF9] text-[#1A1614]">
      <section
        aria-labelledby="manufacturing-hero-heading"
        className="relative isolate overflow-hidden bg-[#1A1614] text-white"
      >
        <Image
          src="/hero1.jpeg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1A1614]/95 via-[#1A1614]/75 to-[#1A1614]/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1A1614]/60 via-transparent to-[#1A1614]/10"
        />
        <div className="relative mx-auto flex min-h-[37rem] max-w-7xl items-center px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-white backdrop-blur">
              <Factory className="h-4 w-4 text-[#F5D7CD]" aria-hidden="true" />
              Clamshell Infrastructure · Manufacturing
            </p>
            <h1
              id="manufacturing-hero-heading"
              className="mt-7 text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl"
            >
              Built with Precision.
              <span className="block text-white">Engineered for Tomorrow.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-white/80 sm:text-lg sm:leading-8">
              Explore the PSC pole product range and the proposed wire and cable portfolio. Review how products are described, the stages shown in current project content, and where further factory verification is still needed.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#manufacturing-portfolio"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#D96B4F] px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-[#C4573B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#4A2D1A]"
              >
                Explore manufacturing <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

        </div>
      </section>

      <section
        id="manufacturing-portfolio"
        aria-labelledby="manufacturing-portfolio-heading"
        className="scroll-mt-24 mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="flex flex-col gap-6">
          <div className="max-w-3xl">
            <SectionEyebrow>One portfolio · seven categories</SectionEyebrow>
            <h2
              id="manufacturing-portfolio-heading"
              className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl"
            >
              Manufacturing product portfolio
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#6E635D] sm:text-base">
              Select a product to jump to its process, applications, technical notes and quality information. Wire-category photographs are illustrative references, and their workflows are not verified plant operations.
            </p>
          </div>
        </div>

        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {manufacturingProducts.map((product) => (
            <a
              key={product.id}
              href={`#${product.id}`}
              className="group overflow-hidden rounded-2xl border border-[#E3D7C8] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#C8B4A2] hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96B4F]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#F6F1EC]">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  unoptimized={product.id === "psc-poles" || product.id === "dpc-wire"}
                  className="object-cover transition duration-500 group-hover:scale-[1.04]"
                />
                <span className="absolute left-3 top-3 rounded-full border border-white/30 bg-[#1A1614]/65 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white backdrop-blur">
                  {product.status === "Operational product" ? "Product range" : "Proposed"}
                </span>
              </div>
              <div className="p-4 sm:p-5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-extrabold text-[#1A1614]">{product.title}</h3>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#B65338] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#EDE3D7] pt-3">
                  <span className="text-xs font-semibold text-[#6E635D]">
                    {product.stages.length} process stages
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#983B23]">
                    View process <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      <ManufacturingProductNav products={pageProductLinks} />

      {manufacturingProducts.map((product, index) => (
        <ManufacturingProductSection
          key={product.id}
          product={product}
          index={index}
        />
      ))}

      <section className="bg-[#1A1614] px-4 py-14 text-white sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#F5D7CD]">
              Source transparency
            </p>
            <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
              Engineering details belong to the source.
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-white/65">
              The supplied product-details PDF and Detailed Project Report were not available in the project workspace. Unverified process, capacity, machinery and certification claims have been identified rather than assumed.
            </p>
          </div>
          <a
            href="#manufacturing-portfolio"
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl border border-white/25 px-4 py-3 text-sm font-bold text-white transition hover:border-white/50 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D7CD]"
          >
            Back to portfolio <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}

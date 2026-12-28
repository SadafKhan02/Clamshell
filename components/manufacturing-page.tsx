import Image from "next/image";
import {
  ArrowDown,
  Factory,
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
          </div>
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

      </div>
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
          src="/image1.webp"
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
                href="#psc-poles"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#D96B4F] px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-[#C4573B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#4A2D1A]"
              >
                Explore manufacturing <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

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
        </div>
      </section>
    </div>
  );
}

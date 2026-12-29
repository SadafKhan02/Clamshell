"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Download,
  Factory,
  Gauge,
  Layers3,
  ShieldCheck,
  Zap,
  X,
  ZoomIn,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { acsrProducts, type AcsrProduct } from "@/data/acsr-products";
import { buildWhatsAppHref } from "@/components/whatsapp-share-button";

const navItems = [
  { id: "range", label: "Product range" },
  { id: "construction", label: "Construction" },
  { id: "comparison", label: "Comparison" },
  { id: "manufacturing", label: "Manufacturing" },
];

function formatNumber(value: number, digits = 2) {
  return value.toFixed(digits);
}

function SpecificationTable({ product }: { product: AcsrProduct }) {
  const rows = [
    ["Product Name", "—", product.name],
    ["Nominal Aluminium Area", "mm²", formatNumber(product.nominalArea, 0)],
    ["Aluminium Strands", "Nos.", String(product.aluminiumStrands)],
    ["Steel Strands", "Nos.", String(product.steelStrands)],
    ["Strand Configuration", "—", `${product.aluminiumStrands} Aluminium / ${product.steelStrands} Steel`],
    ["Aluminium Wire Diameter", "mm", formatNumber(product.aluminiumWireDiameter)],
    ["Steel Wire Diameter", "mm", formatNumber(product.steelWireDiameter)],
    ["Overall Conductor Diameter", "mm", formatNumber(product.overallDiameter)],
    ["DC Resistance at 20°C", "Ω/km", formatNumber(product.resistance, product.resistance < 1 ? 3 : 3)],
    ["Minimum Breaking Load", "kN", product.breakingLoad === null ? "To be confirmed" : formatNumber(product.breakingLoad)],
    ["Conductor Mass", "kg/km", "To be confirmed"],
    ["Applicable Standard", "—", "To be confirmed"],
  ];

  return (
    <div className="overflow-hidden rounded-[14px] border border-[#E3D7C8] bg-white">
      <table className="w-full text-left text-sm">
        <thead className="bg-[#4A2D1A] text-[11px] uppercase tracking-[0.12em] text-white">
          <tr>
            <th className="px-4 py-3 sm:px-5" scope="col">Specification</th>
            <th className="px-3 py-3" scope="col">Unit</th>
            <th className="px-4 py-3 text-right sm:px-5" scope="col">Value</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, unit, value], index) => (
            <tr key={label} className={index % 2 === 0 ? "bg-white" : "bg-[#F7F9FB]"}>
              <th scope="row" className="px-4 py-3 font-semibold text-[#1A1614] sm:px-5">{label}</th>
              <td className="px-3 py-3 text-[#6E635D]">{unit}</td>
              <td className="px-4 py-3 text-right font-bold text-[#1A1614] sm:px-5">{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="border-t border-[#E3D7C8] bg-[#FBF7F2] px-4 py-3 text-xs leading-5 text-[#6E635D] sm:px-5">
        Reference catalogue values. Approval and applicability require Clamshell technical documentation.
      </div>
    </div>
  );
}

function MobileSpecifications({ product }: { product: AcsrProduct }) {
  const items = [
    ["Aluminium Strands", `${product.aluminiumStrands}`],
    ["Steel Strands", `${product.steelStrands}`],
    ["Strand Configuration", `${product.aluminiumStrands}/${product.steelStrands}`],
    ["Aluminium Wire Diameter", `${formatNumber(product.aluminiumWireDiameter)} mm`],
    ["Steel Wire Diameter", `${formatNumber(product.steelWireDiameter)} mm`],
    ["Overall Diameter", `${formatNumber(product.overallDiameter)} mm`],
    ["DC Resistance at 20°C", `${formatNumber(product.resistance, 3)} Ω/km`],
    ["Minimum Breaking Load", product.breakingLoad === null ? "To be confirmed" : `${formatNumber(product.breakingLoad)} kN`],
  ];
  return (
    <dl className="grid grid-cols-2 overflow-hidden rounded-[14px] border border-[#E3D7C8] bg-white">
      {items.map(([label, value], index) => (
        <div key={label} className={`${index % 2 === 0 ? "border-r" : ""} ${index < items.length - 2 ? "border-b" : ""} border-[#E3D7C8] p-3.5`}>
          <dt className="text-[10px] font-bold uppercase leading-4 tracking-wide text-[#6E635D]">{label}</dt>
          <dd className="mt-1 text-sm font-bold text-[#1A1614]">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

type ProductGalleryImage = {
  src: string;
  alt: string;
  label: string;
};

function ProductImageGallery({ product }: { product: AcsrProduct }) {
  const [activeImage, setActiveImage] = useState<ProductGalleryImage | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeImage && !dialog.open) {
      dialog.showModal();
    } else if (!activeImage && dialog.open) {
      dialog.close();
    }
  }, [activeImage]);

  return (
    <section className="space-y-3" aria-label={`${product.name} image gallery`}>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1.5fr_.9fr]">
        <button
          type="button"
          onClick={() => setActiveImage({
            src: product.productImage,
            alt: `${product.name} ACSR conductor product photo`,
            label: `${product.name} product photo`,
          })}
          aria-label={`View larger ${product.name} conductor photo`}
          className="group relative block aspect-[4/3] overflow-hidden rounded-[14px] border border-[#E3D7C8] bg-[#F6F1EC] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B4F] sm:aspect-[4/5] lg:aspect-[4/3]"
        >
          <Image
            src={product.productImage}
            alt={`${product.name} ACSR conductor product photo`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 55vw, 40vw"
            className="object-contain p-3 transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-[#4A2D1A] shadow-sm">
            Product photo
          </span>
          <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#4A2D1A] shadow-sm">
            <ZoomIn className="h-4 w-4" aria-hidden="true" />
          </span>
        </button>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-1">
          <button
            type="button"
            onClick={() => setActiveImage({
              src: product.closeupImage,
              alt: `${product.name} illustrative metallic strand close-up`,
              label: `${product.name} strand detail`,
            })}
            aria-label={`View larger ${product.name} strand detail`}
            className="group relative block aspect-[4/3] overflow-hidden rounded-[14px] border border-[#E3D7C8] bg-[#F6F1EC] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B4F]"
          >
            <Image
              src={product.closeupImage}
              alt={`${product.name} illustrative metallic strand close-up`}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 30vw, 24vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <span className="absolute inset-x-0 bottom-0 bg-[#4A2D1A]/85 px-2 py-2 text-center text-[10px] font-bold text-white">
              Strand detail
            </span>
          </button>
          <button
            type="button"
            onClick={() => setActiveImage({
              src: product.crossSectionImage,
              alt: `${product.name} strand-count cross-section: ${product.aluminiumStrands} aluminium and ${product.steelStrands} steel`,
              label: `${product.name} cross-section`,
            })}
            aria-label={`View larger ${product.name} cross-section`}
            className="group relative block aspect-[4/3] overflow-hidden rounded-[14px] border border-[#E3D7C8] bg-[#F6F1EC] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B4F]"
          >
            <Image
              src={product.crossSectionImage}
              alt={`${product.name} strand-count cross-section: ${product.aluminiumStrands} aluminium and ${product.steelStrands} steel`}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 30vw, 24vw"
              className="object-contain p-2 transition-transform duration-300 group-hover:scale-105"
            />
            <span className="absolute inset-x-0 bottom-0 bg-[#4A2D1A]/85 px-2 py-2 text-center text-[10px] font-bold text-white">
              {product.aluminiumStrands} Al / {product.steelStrands} Steel cross-section
            </span>
          </button>
        </div>
      </div>
      <article className="overflow-hidden rounded-[14px] border border-[#E3D7C8] bg-white">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E3D7C8] px-4 py-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#D96B4F]">Technical drawing</p>
            <h3 className="mt-1 text-sm font-black text-[#4A2D1A]">
              {product.name} · {product.nominalArea} mm²
            </h3>
          </div>
          <p className="text-xs font-bold text-[#6E635D]">
            {product.aluminiumStrands} Al / {product.steelStrands} Steel · Ø {formatNumber(product.overallDiameter)} mm
          </p>
        </div>
        <button
          type="button"
          onClick={() => setActiveImage({
            src: product.technicalDrawingImage,
            alt: `${product.name} technical drawing showing strand configuration, wire diameters, and overall diameter ${formatNumber(product.overallDiameter)} millimetres`,
            label: `${product.name} dimension drawing`,
          })}
          aria-label={`View larger ${product.name} dimension drawing`}
          className="group relative block aspect-[16/8] w-full bg-[#FBF7F2] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B4F]"
        >
          <Image
            src={product.technicalDrawingImage}
            alt={`${product.name} technical drawing showing strand configuration, wire diameters, and overall diameter ${formatNumber(product.overallDiameter)} millimetres`}
            fill
            sizes="(max-width: 640px) 100vw, 50vw"
            className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.02]"
          />
          <span className="absolute bottom-2 right-2 rounded-full bg-white/95 p-2 text-[#4A2D1A] shadow-sm">
            <ZoomIn className="h-4 w-4" aria-hidden="true" />
          </span>
        </button>
        <p className="px-4 py-2 text-[10px] leading-4 text-[#6E635D]">
          Illustrative drawing based on the listed reference dimensions; confirm against approved product documentation.
        </p>
      </article>
      <dialog
        ref={dialogRef}
        aria-label={activeImage?.label ?? `${product.name} image preview`}
        className="fixed inset-0 m-0 h-full w-full max-w-none overflow-y-auto border-0 bg-transparent p-3 text-white backdrop:bg-[#1A1614]/85 sm:p-6"
        onClose={() => setActiveImage(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
      >
        {activeImage && (
          <div className="relative mx-auto flex min-h-full w-full max-w-5xl items-center justify-center">
            <div className="w-full overflow-hidden rounded-2xl border border-white/20 bg-[#201810] shadow-2xl">
              <div className="relative h-[min(78vh,70vw)] min-h-[260px] w-full bg-[#201810]">
                <Image
                  src={activeImage.src}
                  alt={activeImage.alt}
                  fill
                  sizes="(max-width: 768px) 96vw, 80vw"
                  className="object-contain p-4"
                />
                <button
                  type="button"
                  onClick={() => dialogRef.current?.close()}
                  aria-label="Close image"
                  className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#4A2D1A] shadow-lg transition-colors hover:bg-[#F6F1EC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B4F]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
              <p className="px-5 py-3 text-sm font-bold text-white">{activeImage.label}</p>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}

export function AcsrCatalogue() {
  const [activeSection, setActiveSection] = useState("range");

  useEffect(() => {
    const sections = ["range", "construction", "comparison", "manufacturing"];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] },
    );
    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="w-full bg-white text-[#1A1614]">
      <section aria-labelledby="acsr-overview-heading" className="bg-white">
        <div className="relative isolate overflow-hidden bg-[#FBF7F2] lg:min-h-[29rem]">
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:min-h-[29rem] lg:px-8">
            <div className="relative z-20 flex min-h-0 flex-col justify-center py-7 sm:py-9 lg:min-h-[29rem] lg:w-[60%] lg:py-8">
              <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 hidden w-[110%] bg-[#FBF7F2] lg:block lg:[clip-path:polygon(0_0,100%_0,68%_100%,0_100%)]" />
              <nav aria-label="Breadcrumb" className="relative z-10 text-sm text-[#6E635D]">
                <ol className="flex flex-wrap items-center gap-2">
                  <li><Link href="/" className="transition-colors hover:text-[#D96B4F]">Home</Link></li>
                  <li aria-hidden="true">/</li>
                  <li><Link href="/product" className="transition-colors hover:text-[#D96B4F]">Products</Link></li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page" className="font-semibold text-[#4A2D1A]">Conductors</li>
                </ol>
              </nav>
              <div className="relative z-10 mt-8 sm:mt-10">
                <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#D96B4F]">
                  <span aria-hidden="true" className="h-px w-6 bg-[#D96B4F]" />
                  Built for reliable power infrastructure.
                </p>
                <h1 id="acsr-overview-heading" className="mt-4 text-4xl font-black leading-[1.05] tracking-tight text-[#4A2D1A] sm:text-5xl xl:text-6xl">
                  <span className="mt-1 block text-[#D96B4F]">Conductors</span>
                </h1>
                <p className="mt-5 max-w-xl text-base font-bold leading-7 text-[#4A2D1A] sm:text-lg">
                  Aluminium Conductor Steel Reinforced
                </p>
                <p className="mt-3 max-w-[34rem] text-sm leading-7 text-[#573A29] sm:text-base">
                  Engineered conductor solutions combining aluminium conductivity with steel reinforcement for overhead electrical infrastructure.
                </p>
              </div>
              <div className="relative z-10 mt-7 flex flex-col gap-3 sm:flex-row">
                <Link href="#range" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#4A2D1A] px-6 text-sm font-bold text-white transition-colors hover:bg-[#654128] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B4F] sm:w-fit">
                  Explore Product Range <ArrowDown className="h-4 w-4" />
                </Link>
                <Link href="/contact?product=Conductor" className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-[#D96B4F] px-6 text-sm font-bold text-[#983B23] transition-colors hover:bg-[#FEF4F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B4F] sm:w-fit">
                  Request Technical Enquiry
                </Link>
              </div>
            </div>
          </div>
          <figure className="relative aspect-[4/3] w-full overflow-hidden bg-[#F6F1EC] sm:aspect-[16/9] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:h-full lg:w-[48%] lg:[clip-path:polygon(25%_0,100%_0,100%_100%,0_100%)]">
            <Image src="/images/conductors/hero/acsr-hero.webp" alt="Overhead bare transmission conductors supported by a bundle spacer" fill priority loading="eager" sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover object-center" />
          </figure>
        </div>
        <div aria-label="ACSR product size highlights" className="border-y border-[#E3D7C8] bg-white">
          <div className="mx-auto grid max-w-7xl grid-cols-3 gap-y-4 px-4 py-5 sm:grid-cols-6 sm:px-6 lg:px-8 lg:py-6">
            {acsrProducts.map((product) => (
              <Link key={product.slug} href={`#${product.slug}`} className="border-r border-[#E3D7C8] px-3 first:pl-0 last:border-r-0">
                <p className="text-[10px] font-bold uppercase tracking-wide text-[#6E635D]">{product.name}</p>
                <p className="mt-1 text-lg font-black text-[#4A2D1A]">{product.nominalArea} <span className="text-xs text-[#D96B4F]">mm²</span></p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <nav aria-label="ACSR catalogue sections" className="sticky top-20 z-30 border-b border-[#E3D7C8] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl overflow-x-auto px-4 sm:px-6 lg:px-8">
          {navItems.map((item) => (
            <Link key={item.id} href={`#${item.id}`} className={`shrink-0 border-b-2 px-4 py-4 text-xs font-bold transition-colors ${activeSection === item.id ? "border-[#D96B4F] text-[#D96B4F]" : "border-transparent text-[#6E635D] hover:text-[#4A2D1A]"}`}>
              {item.label}
            </Link>
          ))}
        </div>
      </nav>

      <section id="range" className="scroll-mt-36 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#D96B4F]">ACSR product catalogue</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#4A2D1A] sm:text-4xl">Product range</h2>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {acsrProducts.map((product) => (
              <Link key={product.slug} href={`#${product.slug}`} className="group overflow-hidden rounded-[14px] border border-[#E3D7C8] bg-white shadow-[0_8px_24px_rgba(16,42,67,.06)] transition hover:-translate-y-1 hover:border-[#D96B4F]/50 hover:shadow-[0_16px_32px_rgba(16,42,67,.12)]">
                <div className="relative aspect-[4/3] bg-[#F6F1EC] p-3">
                  <Image src={product.productImage} alt={`${product.name} ACSR conductor product photo`} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw" className="object-contain p-2 transition-transform duration-300 group-hover:scale-105" />
                </div>
                <div className="p-4">
                  <p className="text-lg font-black text-[#4A2D1A]">{product.name}</p>
                  <p className="mt-1 text-2xl font-black text-[#D96B4F]">{product.nominalArea} <span className="text-xs">mm²</span></p>
                  <p className="mt-2 text-xs text-[#6E635D]">{product.aluminiumStrands} Aluminium / {product.steelStrands} Steel</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#4A2D1A]">View Specifications <ArrowRight className="h-3.5 w-3.5" /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="construction" className="scroll-mt-36 border-y border-[#E3D7C8] bg-[#FBF7F2] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#D96B4F]">Conductor engineering</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#4A2D1A] sm:text-4xl">Understanding ACSR Conductor Construction</h2>
            <p className="mt-5 text-base leading-7 text-[#6E635D]">ACSR conductors combine aluminium outer wires with a high-strength galvanised steel reinforcing core. Aluminium provides electrical conductivity while the steel core contributes mechanical strength.</p>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {[
                ["Aluminium strands", "Conducting outer wires provide the electrical path."],
                ["Steel reinforcement", "Galvanised core wires provide the reinforcing strength."],
                ["Stranded construction", "Concentric wires form a flexible, durable conductor."],
                ["Electrical and mechanical properties", "Data varies by designation and must be confirmed by specification."],
              ].map(([title, text]) => (
                <div key={title} className="rounded-[12px] border border-[#E3D7C8] bg-white p-4">
                  <h3 className="text-sm font-black text-[#4A2D1A]">{title}</h3>
                  <p className="mt-1.5 text-xs leading-5 text-[#6E635D]">{text}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative overflow-hidden rounded-[16px] border border-[#E3D7C8] bg-white p-5 shadow-[0_12px_36px_rgba(16,42,67,.08)]">
            <Image src="/images/conductors/construction/acsr-cross-section.svg" alt="ACSR conductor construction cross-section showing aluminium strands and steel core" width={680} height={680} className="h-auto w-full" />
          </div>
        </div>
      </section>

      {acsrProducts.map((product, index) => (
        <section key={product.slug} id={product.slug} className={`scroll-mt-36 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 ${index % 2 ? "bg-[#FBF7F2]" : "bg-white"}`}>
          <div className="mx-auto max-w-7xl">
            <div className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-12 ${index % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <ProductImageGallery product={product} />
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#D96B4F]">ACSR conductor • {String(index + 1).padStart(2, "0")}</p>
                <h2 className="mt-3 text-3xl font-black tracking-tight text-[#4A2D1A] sm:text-4xl">{product.name} ACSR Conductor</h2>
                <p className="mt-3 text-xl font-black text-[#D96B4F]">{product.nominalArea} mm² <span className="text-sm font-bold text-[#6E635D]">Nominal aluminium area</span></p>
                <p className="mt-5 max-w-xl text-sm leading-7 text-[#6E635D]">
                  The {product.name} ACSR conductor uses {product.aluminiumStrands} aluminium outer strands with {product.steelStrands} galvanised steel {product.steelStrands === 1 ? "core strand" : "core strands"} in a concentric stranded construction.
                </p>
                <div className="mt-6 grid grid-cols-3 gap-2">
                  {[
                    [String(product.aluminiumStrands), "Aluminium strands"],
                    [String(product.steelStrands), "Steel strands"],
                    [`${formatNumber(product.overallDiameter)} mm`, "Overall diameter"],
                  ].map(([value, label]) => (
                    <div key={label} className="rounded-[10px] border border-[#E3D7C8] bg-white p-3">
                      <p className="text-base font-black text-[#4A2D1A] sm:text-lg">{value}</p>
                      <p className="mt-1 text-[10px] leading-4 text-[#6E635D]">{label}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 hidden md:block"><SpecificationTable product={product} /></div>
                <div className="mt-6 md:hidden"><MobileSpecifications product={product} /></div>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={buildWhatsAppHref([
                      "Hello, I would like to request a quotation for:",
                      `Product: ${product.name} ACSR conductor`,
                      `Nominal aluminium area: ${product.nominalArea} mm²`,
                      `Strand configuration: ${product.aluminiumStrands} aluminium / ${product.steelStrands} steel`,
                      `Overall diameter: ${formatNumber(product.overallDiameter)} mm`,
                      "Please share pricing and availability.",
                    ].join("\n"))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center justify-center rounded-[10px] bg-[#D96B4F] px-5 text-sm font-bold text-white transition hover:bg-[#C4573B]"
                  >
                    Request Quotation
                  </a>
                  <Link href="/contact?product=Conductor&variant=Technical%20Documentation" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] border border-[#E3D7C8] bg-white px-5 text-sm font-bold text-[#4A2D1A] transition hover:border-[#D96B4F]">
                    <Download className="h-4 w-4" /> Request Datasheet
                  </Link>
                </div>
                {index < acsrProducts.length - 1 && (
                  <Link href={`#${acsrProducts[index + 1].slug}`} className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-[#6E635D] hover:text-[#D96B4F]">
                    Next: {acsrProducts[index + 1].name} <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </section>
      ))}

      <section id="comparison" className="scroll-mt-36 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#D96B4F]">Technical comparison</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#4A2D1A] sm:text-4xl">ACSR product comparison</h2>
          </div>
          <div className="mt-8 overflow-x-auto rounded-[14px] border border-[#E3D7C8] bg-white">
            <table className="w-full min-w-[920px] text-left text-sm">
              <thead className="sticky top-0 bg-[#4A2D1A] text-[10px] uppercase tracking-wide text-white">
                <tr>
                  {["Product", "Nominal area", "Aluminium strands", "Steel strands", "Al. wire dia.", "Steel wire dia.", "Overall dia.", "Resistance", "Breaking load"].map((heading) => (
                    <th key={heading} scope="col" className="px-4 py-3.5">{heading}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {acsrProducts.map((product, index) => (
                  <tr key={product.slug} className={index % 2 ? "bg-[#F7F9FB]" : "bg-white"}>
                    <th scope="row" className="px-4 py-3.5 font-black text-[#4A2D1A]">{product.name}</th>
                    <td className="px-4 py-3.5">{product.nominalArea} mm²</td>
                    <td className="px-4 py-3.5">{product.aluminiumStrands}</td>
                    <td className="px-4 py-3.5">{product.steelStrands}</td>
                    <td className="px-4 py-3.5">{formatNumber(product.aluminiumWireDiameter)} mm</td>
                    <td className="px-4 py-3.5">{formatNumber(product.steelWireDiameter)} mm</td>
                    <td className="px-4 py-3.5">{formatNumber(product.overallDiameter)} mm</td>
                    <td className="px-4 py-3.5">{formatNumber(product.resistance, 3)} Ω/km</td>
                    <td className="px-4 py-3.5 font-bold">{product.breakingLoad === null ? "To be confirmed" : `${formatNumber(product.breakingLoad)} kN`}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="manufacturing" className="scroll-mt-36 bg-[#1A1614] px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[.72fr_1.28fr] lg:gap-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F0A18A]">General manufacturing overview</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">From Raw Material to Finished Conductor</h2>
              <p className="mt-5 text-sm leading-7 text-white/70">The following describes a general ACSR production workflow. It does not confirm that every operation is performed in-house by Clamshell until company capability is verified.</p>
            </div>
            <div className="grid gap-px overflow-hidden rounded-[14px] border border-white/10 bg-white/10 sm:grid-cols-2">
              {[
                { Icon: Factory, title: "Raw Material Inspection" },
                { Icon: Gauge, title: "Aluminium Wire Preparation" },
                { Icon: ShieldCheck, title: "Steel Wire Processing and Galvanizing" },
                { Icon: Layers3, title: "Wire Drawing" },
                { Icon: Zap, title: "Stranding and Cabling" },
                { Icon: ShieldCheck, title: "Conductor Inspection" },
                { Icon: Gauge, title: "Electrical and Mechanical Testing" },
                { Icon: Layers3, title: "Drum Winding and Packing" },
              ].map(({ Icon, title }, index) => (
                <div key={title} className="bg-[#4A2D1A] p-5">
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#F0A18A]/30 text-[#F0A18A]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[10px] font-bold text-[#F0A18A]">{String(index + 1).padStart(2, "0")}</p>
                      <h3 className="mt-1 text-sm font-bold">{title as string}</h3>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[.75fr_1.25fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#D96B4F]">Quality assurance</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-[#4A2D1A]">Inspection and testing categories</h2>
              <p className="mt-4 text-sm leading-7 text-[#6E635D]">Potential ACSR quality checks include dimensional inspection, resistance verification, steel-wire properties, breaking-load testing, wrapping, coating inspection and finished-conductor review. Laboratory capability and certificates must be confirmed before publication as Clamshell claims.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {["Dimensional Inspection", "Aluminium Wire Resistance", "Steel Wire Mechanical Properties", "Tensile / Breaking Load Testing", "Wrapping Test", "Galvanizing / Zinc Coating", "Finished Conductor Inspection"].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-[12px] border border-[#E3D7C8] bg-[#FBF7F2] p-4 text-sm font-bold text-[#1A1614]">
                  <ShieldCheck className="h-5 w-5 shrink-0 text-[#D96B4F]" /> {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#FBF7F2] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#D96B4F]">Applications</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-[#4A2D1A]">Industrial applications</h2>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              ["Overhead transmission lines", "/hero.png"],
              ["Power distribution networks", "/images/about/cta-power-infrastructure.webp"],
              ["Electrical infrastructure", "/images/about/manufacturing-banner.webp"],
            ].map(([title, image]) => (
              <article key={title} className="group overflow-hidden rounded-[14px] border border-[#E3D7C8] bg-white">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={image} alt={`${title} illustrative industrial infrastructure`} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                </div>
                <h3 className="p-5 text-sm font-black text-[#4A2D1A]">{title}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 rounded-[16px] bg-[#4A2D1A] p-7 text-white sm:p-10 lg:flex-row lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F0A18A]">Technical documentation</p>
            <h2 className="mt-3 text-2xl font-black sm:text-3xl">Request approved technical documents</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-white/70">Approved catalogue PDFs, individual datasheets, technical drawings and quality certificates are available only after review and approval. No unapproved documents are represented as certified product literature.</p>
          </div>
          <Link href="/contact?product=Conductor&variant=Technical%20Documentation" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-[10px] bg-[#D96B4F] px-5 text-sm font-bold text-white transition hover:bg-[#C4573B]">
            <Download className="h-4 w-4" /> Request Technical Documentation
          </Link>
        </div>
      </section>
    </div>
  );
}


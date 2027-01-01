import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import {
  toProductCardProduct,
  type ProductFamily,
} from "@/data/products";

export function getProductFamilyMetadata(family: ProductFamily): Metadata {
  return {
    title: `${family.title} | Clamshell Infrastructure`,
    description: family.description,
  };
}

export function ProductFamiliesPage() {
  const divisions = [
    {
      label: "Concrete Infrastructure",
      title: "PSC Poles",
      description: "Explore our prestressed concrete pole range for electrical distribution and infrastructure applications.",
      image: "/hero-psc.png",
      alt: "Prestressed concrete poles at a manufacturing site",
      href: "/product/category/pscc-poles",
    },
    {
      label: "Railway Infrastructure",
      title: "Rail Poles",
      description: "Discover listed Rail Pole variants for railway infrastructure requirements.",
      image: "/rail-hero.png",
      alt: "Rail pole infrastructure reference image",
      href: "/product/category/rail-poles",
    },
    {
      label: "Electrical Products",
      title: "Wire & Cable",
      description: "A proposed manufacturing expansion covering wire and cable categories for electrical infrastructure.",
      image: "/conductor-cable.jpg",
      alt: "Electrical cable and conductor reference image",
      href: "/product/category/wire-cable",
    },
  ];

  return (
    <main className="min-h-[60vh] bg-[#FDFBF9]">
      <section aria-labelledby="product-portfolio-heading" className="relative isolate min-h-[34rem] overflow-hidden bg-[#1A1614] text-white sm:min-h-[38rem]">
        <Image src="/product-hero.png" alt="Clamshell Infrastructure product and manufacturing portfolio" fill priority sizes="100vw" className="object-cover" />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(105deg,rgba(20,15,13,0.72)_0%,rgba(38,25,20,0.54)_52%,rgba(19,24,31,0.24)_100%)]" />
        <div className="relative mx-auto flex min-h-[34rem] max-w-7xl items-center px-4 py-16 sm:min-h-[38rem] sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="animate-rise relative z-10 w-full max-w-6xl">
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-white [text-shadow:0_2px_8px_rgba(0,0,0,0.8)] sm:text-sm">
              <span className="h-1 w-9 rounded-full bg-[#D96B4F]" aria-hidden="true" />
              Our product portfolio
            </p>
            <h1 id="product-portfolio-heading" className="mt-5 max-w-none text-4xl font-extrabold leading-[1.04] tracking-tight text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.55)] sm:text-5xl lg:text-7xl">
              <span className="block lg:whitespace-nowrap">Engineering infrastructure</span>
              <span className="block lg:whitespace-nowrap">through quality products.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg font-bold leading-7 text-white [text-shadow:0_2px_8px_rgba(0,0,0,0.8)] sm:text-xl">
              PSC Poles, Rail Poles, and proposed Wire &amp; Cable products.
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/90 [text-shadow:0_2px_8px_rgba(0,0,0,0.8)] sm:text-base sm:leading-8">
              Explore Clamshell Infrastructure’s product portfolio for electrical and infrastructure applications. Wire &amp; Cable is a proposed manufacturing expansion.
            </p>
            <Link href="/contact" className="mt-7 inline-flex min-h-12 items-center justify-center rounded-sm bg-[#D96B4F] px-6 text-sm font-bold text-white transition-colors hover:bg-[#C4573B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1614]">
              Contact our team
            </Link>
          </div>
        </div>
      </section>

      <section id="product-divisions" aria-labelledby="divisions-heading" className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-5 border-b border-[#E3D7C8] pb-7 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#983B23]">Our product divisions</p>
              <h2 id="divisions-heading" className="mt-3 text-3xl font-extrabold tracking-tight text-[#1A1614] sm:text-4xl">Explore our product categories</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-[#573A29]">Discover infrastructure products organized into specialized divisions. Select a category to view its catalogue.</p>
          </div>
          <div className="grid items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3">
            {divisions.map((division, index) => (
              <article key={division.title} className="animate-rise group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#E3D7C8] bg-white shadow-[0_10px_32px_rgba(51,30,17,0.07)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#D96B4F]/60 hover:shadow-[0_22px_48px_rgba(51,30,17,0.15)]" style={{ animationDelay: `${index * 100}ms` }}>
                <Link href={division.href} aria-label={`Explore ${division.title}`} className="relative block aspect-[16/10] overflow-hidden bg-[#EDE3D7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#983B23]">
                  <Image src={division.image} alt={division.alt} fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.06]" />
                  <span className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#1A1614]/45 to-transparent" aria-hidden="true" />
                  <span className="absolute bottom-4 left-5 font-mono text-xs font-semibold tracking-[0.16em] text-white/90 [text-shadow:0_1px_5px_rgba(0,0,0,0.6)]">0{index + 1} <span className="text-white/60">/ 03</span></span>
                </Link>
                <div className="flex flex-1 flex-col p-5 sm:p-6 lg:p-7">
                  <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#983B23]">{division.label}</p>
                  <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-[#1A1614] transition-colors group-hover:text-[#983B23]">{division.title}</h3>
                  <p className="mt-3 min-h-[3rem] text-sm leading-6 text-[#573A29]">{division.description}</p>
                  <div className="mt-auto pt-6">
                    <Link href={division.href} className="inline-flex min-h-12 w-full items-center justify-between gap-3 rounded-lg bg-[#D96B4F] px-5 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#C4573B] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96B4F] focus-visible:ring-offset-2">
                      Explore {division.title} <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#FBF7F2] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-9 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden bg-[#EDE3D7] sm:aspect-[16/10]">
            <Image src="/hero-psc.png" alt="PSC poles at Clamshell Infrastructure" fill sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#983B23]">Manufacturing &amp; quality</p>
            <h2 className="mt-3 max-w-xl text-3xl font-extrabold leading-tight tracking-tight text-[#1A1614] sm:text-4xl">Built on engineering. Driven by quality.</h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-[#573A29]">Dependable infrastructure begins with engineering precision, disciplined manufacturing, and attention to product quality. Clamshell’s current manufacturing operations focus on PSC Poles.</p>
            <ul className="mt-7 space-y-4 border-t border-[#E3D7C8] pt-6">
              {["Engineering-focused PSC Pole manufacturing", "Quality-oriented production processes", "Infrastructure-driven product solutions"].map((item) => <li key={item} className="flex items-center gap-3 text-sm font-semibold text-[#1A1614]"><span className="flex h-7 w-7 shrink-0 items-center justify-center border border-[#D96B4F]/40 text-[#983B23]"><ChevronRight className="h-4 w-4" aria-hidden="true" /></span>{item}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#1A2533] px-4 py-14 text-white sm:px-6 sm:py-20 lg:px-8">
        <div className="absolute inset-y-0 right-0 hidden w-1/3 opacity-10 lg:block" aria-hidden="true" style={{ backgroundImage: "linear-gradient(135deg, transparent 49.5%, #fff 50%, transparent 50.5%)", backgroundSize: "32px 32px" }} />
        <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F0A18A]">Let’s build what’s next</p>
            <h2 className="mt-3 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">Looking for the right infrastructure solution?</h2>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-white/75">Connect with our team to discuss product requirements, technical information, and business enquiries.</p>
          </div>
          <Link href="/contact" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-3 bg-[#D96B4F] px-6 text-sm font-bold text-white transition-colors hover:bg-[#C4573B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A2533]">Get in touch <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
      </section>
    </main>
  );
}

export function ProductFamilyPage({ family }: { family: ProductFamily }) {
  const featuredProduct = family.products[0];

  if (!featuredProduct) {
    throw new Error(`Product family "${family.id}" must contain at least one product.`);
  }

  const heroImage =
    family.id === "poles" ? "/hero-psc.png" : featuredProduct.image;

  return (
    <main className="w-full bg-[#FDFBF9]">
      <section
        aria-labelledby="product-family-heading"
        className="mx-auto max-w-7xl px-4 pb-10 pt-5 sm:px-6 sm:pb-14 lg:px-8 lg:pb-16"
      >
        <div className="relative grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <nav
            aria-label="Breadcrumb"
            className="absolute inset-x-0 top-0 z-10 text-xs text-[#785135] sm:text-sm"
          >
            <ol className="flex items-center gap-1.5 sm:gap-2">
              <li>
                <Link
                  href="/"
                  className="rounded-sm hover:text-[#D96B4F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96B4F]"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li>
                <Link
                  href="/product"
                  className="rounded-sm hover:text-[#D96B4F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96B4F]"
                >
                  Products
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5" />
              </li>
              <li aria-current="page" className="font-bold text-[#1A1614]">
                {family.title}
              </li>
            </ol>
          </nav>
          <div className="pt-10 sm:pt-12">
            <p className="inline-flex items-center rounded-full border border-[#D96B4F]/20 bg-[#FEF4F0] px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#983B23]">
              Clamshell product range
            </p>
            <h1
              id="product-family-heading"
              className="mt-4 text-4xl font-extrabold leading-tight tracking-tight text-[#1A1614] sm:text-5xl"
            >
              {family.title}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-[#573A29]">
              {family.description}
            </p>
          </div>
          <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-3xl border border-[#E3D7C8] bg-[#F6F1EC] shadow-lg lg:mt-12">
            <Image
              src={heroImage}
              alt={
                family.id === "poles"
                  ? "PSC pole hero"
                  : featuredProduct.imageAlt
              }
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover"
              style={{ objectPosition: featuredProduct.imagePosition }}
            />
          </div>
        </div>
      </section>

      <section
        aria-labelledby="product-family-items-heading"
        className="border-y border-[#E3D7C8] bg-[#FBF7F2] py-12 sm:py-16"
      >
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="mb-7 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#D96B4F]">
              {family.products.length} product categories
            </p>
            <h2
              id="product-family-items-heading"
              className="mt-2 text-3xl font-extrabold tracking-tight text-[#1A1614] sm:text-4xl"
            >
              Explore {family.title}
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#573A29]">
              Choose a product category to see its catalogue and available
              configurations.
            </p>
          </div>
          <div className="grid grid-cols-1 items-stretch gap-5 min-[520px]:grid-cols-2 xl:grid-cols-3 lg:gap-6">
            {family.products.map((product) => (
              <ProductCard
                key={product.slug}
                product={{
                  ...toProductCardProduct(product),
                  destinationUrl:
                    product.routeSlug === "super-enamelled-wire" ||
                    product.routeSlug === "enamelled-flat-wire"
                      ? `/product/${product.routeSlug}`
                      : `/product/category/${product.routeSlug}`,
                  ctaLabel:
                    product.routeSlug === "super-enamelled-wire" ||
                    product.routeSlug === "enamelled-flat-wire"
                      ? "View Product"
                      : "View Category",
                }}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

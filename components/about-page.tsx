import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Eye,
  ShieldCheck,
  Target,
  type LucideIcon,
} from "lucide-react";

const products = [
  {
    title: "PSC Poles",
    description:
      "Prestressed concrete poles for electrical infrastructure applications.",
    image: "/hero-psc.png",
    alt: "Prestressed concrete poles for electrical infrastructure",
    href: "/product/category/pscc-poles",
  },
  {
    title: "Rail Poles",
    description:
      "Pole products for railway infrastructure requirements.",
    image: "/rail-hero.png",
    alt: "Rail pole products for railway infrastructure",
    href: "/product/category/rail-poles",
  },
  {
    title: "Wire & Cable",
    description:
      "A potential product portfolio expansion, subject to business development and manufacturing plans.",
    image: "/conductor-cable.jpg",
    alt: "Wire and cable products representing a potential future expansion",
    href: "/future-expansion",
  },
] as const;

const purposeCards: {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    number: "01",
    title: "Our Mission",
    description:
      "To manufacture dependable infrastructure products with a focus on quality, consistency and customer satisfaction.",
    icon: Target,
  },
  {
    number: "02",
    title: "Our Vision",
    description:
      "To become a trusted name in infrastructure manufacturing through continuous improvement and responsible growth.",
    icon: Eye,
  },
];

export function AboutPage() {
  return (
    <main className="w-full overflow-hidden bg-[#FDFBF9] text-[#1A1614]">
      <section
        aria-labelledby="about-hero-heading"
        className="relative isolate min-h-[360px] overflow-hidden bg-[#1A1614] text-white sm:min-h-[420px] lg:min-h-[470px]"
      >
        <Image
          src="/hero-psc.png"
          alt="Prestressed concrete poles stacked at an infrastructure products facility"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(100deg,rgba(20,15,13,.82)_0%,rgba(38,25,20,.58)_55%,rgba(19,24,31,.24)_100%)]"
        />
        <div className="relative mx-auto flex min-h-[360px] max-w-7xl items-center px-4 py-12 sm:min-h-[420px] sm:px-6 lg:min-h-[470px] lg:px-8">
          <div className="animate-rise max-w-3xl">
            <nav
              aria-label="Breadcrumb"
              className="text-xs font-bold uppercase tracking-[0.16em] text-white/85"
            >
              <ol className="flex items-center gap-2">
                <li>
                  <Link
                    href="/"
                    className="rounded-sm transition-colors hover:text-[#F5D7CD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96B4F]"
                  >
                    Home
                  </Link>
                </li>
                <li aria-hidden="true" className="text-[#D96B4F]">/</li>
                <li aria-current="page">About Us</li>
              </ol>
            </nav>
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-[#F0A18A]">
              Clamshell Infrastructure
            </p>
            <h1
              id="about-hero-heading"
              className="mt-3 max-w-3xl text-[clamp(2.4rem,6vw,4.5rem)] font-extrabold leading-[1.05] tracking-tight [text-shadow:0_2px_12px_rgba(0,0,0,.55)]"
            >
              Building Strength for a Connected Future.
            </h1>
            <p className="mt-4 max-w-2xl text-sm font-semibold leading-7 text-white/90 [text-shadow:0_2px_8px_rgba(0,0,0,.8)] sm:text-base">
              Manufacturing dependable PSC poles for electrical infrastructure.
            </p>
            <Link
              href="/product"
              className="mt-6 inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-[#D96B4F] px-6 text-sm font-bold text-white shadow-md transition-all duration-200 hover:bg-[#C4573B] hover:shadow-lg hover:shadow-[#D96B4F]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1614]"
            >
              Explore Products
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section
        id="overview"
        aria-labelledby="overview-heading"
        className="scroll-mt-24 px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#E3D7C8] bg-[#EDE3D7] shadow-[0_16px_40px_rgba(51,30,17,.10)]">
            <Image
              src="/images/about/company-overview.webp"
              alt="PSC pole manufacturing facility"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#983B23]">
              Corporate overview
            </p>
            <h1
              id="overview-heading"
              className="mt-3 max-w-xl text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[46px]"
            >
              About Clamshell Infrastructure
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-7 text-[#573A29] sm:text-base">
              Clamshell Infrastructure Private Limited is engaged in the
              manufacturing of Prestressed Concrete (PSC) Poles for electrical
              infrastructure applications. With a focus on dependable products,
              quality manufacturing and customer requirements, the company aims
              to support the growing infrastructure sector.
            </p>
          </div>
        </div>
      </section>

      <section
        id="history"
        aria-labelledby="history-heading"
        className="scroll-mt-24 border-y border-[#E3D7C8] bg-[#FBF7F2] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[1.05fr_.95fr] lg:gap-14">
          <div className="order-2 lg:order-1">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#983B23]">
              History
            </p>
            <h2
              id="history-heading"
              className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl"
            >
              Our Journey
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-[#573A29] sm:text-base">
              Clamshell&apos;s journey is focused on developing its
              manufacturing capabilities and strengthening its presence in the
              infrastructure sector. The company continues to focus on PSC Pole
              manufacturing while exploring opportunities to expand its product
              portfolio.
            </p>
          </div>
          <div className="relative order-1 aspect-[16/10] overflow-hidden rounded-2xl border border-[#E3D7C8] bg-[#EDE3D7] lg:order-2">
            <Image
              src="/images/about/company-history.webp"
              alt="Industrial manufacturing environment"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section
        id="mission"
        aria-labelledby="purpose-heading"
        className="scroll-mt-24 px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#983B23]">
              Our direction
            </p>
            <h2
              id="purpose-heading"
              className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl"
            >
              Our Mission &amp; Vision
            </h2>
          </div>
          <div className="mt-7 grid gap-5 md:grid-cols-2">
            {purposeCards.map(({ number, title, description, icon: Icon }, index) => (
              <article
                key={title}
                className={`relative isolate flex min-h-[260px] flex-col overflow-hidden rounded-2xl border p-6 shadow-[0_10px_30px_rgba(51,30,17,.07)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(51,30,17,.13)] sm:p-8 ${
                  index === 0
                    ? "border-[#E3D7C8] bg-white hover:border-[#D96B4F]/55"
                    : "border-[#785135]/55 bg-[#1A1614] text-white hover:border-[#D96B4F]/70"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-3 -top-8 -z-10 text-[170px] font-black leading-none ${
                    index === 0 ? "text-[#D96B4F]/[0.06]" : "text-white/[0.04]"
                  }`}
                >
                  {number}
                </span>
                <div className="flex items-center justify-between">
                  <span
                    className={`text-[11px] font-extrabold tracking-[0.18em] ${
                      index === 0 ? "text-[#983B23]" : "text-[#F0A18A]"
                    }`}
                  >
                    {number} <span aria-hidden="true">/</span> {index === 0 ? "MISSION" : "VISION"}
                  </span>
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                      index === 0
                        ? "bg-[#FEF4F0] text-[#983B23]"
                        : "bg-[#331E11] text-[#F0A18A]"
                    }`}
                  >
                    <Icon className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
                  </span>
                </div>
                <h3 className="mt-8 text-2xl font-extrabold tracking-tight sm:text-[28px]">
                  {title}
                </h3>
                <p
                  className={`mt-3 max-w-lg text-sm leading-7 sm:text-base ${
                    index === 0 ? "text-[#573A29]" : "text-white/75"
                  }`}
                >
                  {description}
                </p>
                <div aria-hidden="true" className="mt-auto pt-7 text-[#D96B4F]">
                  <span className="block h-1 w-12 rounded-full bg-current" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="products"
        aria-labelledby="products-heading"
        className="scroll-mt-24 border-y border-[#E3D7C8] bg-[#FBF7F2] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#983B23]">
                Our products
              </p>
              <h2
                id="products-heading"
                className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl"
              >
                Our Product Portfolio
              </h2>
            </div>
            <Link
              href="/product"
              className="inline-flex min-h-10 items-center gap-2 text-sm font-bold text-[#983B23] transition-colors hover:text-[#D96B4F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96B4F]"
            >
              View all products
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {products.map((product) => (
              <Link
                key={product.title}
                href={product.href}
                className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#E3D7C8] bg-white shadow-[0_8px_26px_rgba(51,30,17,.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D96B4F]/60 hover:shadow-[0_18px_36px_rgba(51,30,17,.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96B4F]"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-[#EDE3D7]">
                  <Image
                    src={product.image}
                    alt={product.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                </div>
                <div className="flex flex-1 items-start justify-between gap-3 p-5">
                  <div>
                    <h3 className="font-extrabold group-hover:text-[#983B23]">
                      {product.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#573A29]">
                      {product.description}
                    </p>
                  </div>
                  <ArrowRight
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#D96B4F] transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        id="manufacturing"
        aria-labelledby="manufacturing-heading"
        className="scroll-mt-24 px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#E3D7C8] bg-[#EDE3D7]">
            <Image
              src="/images/quality/quality-overview.webp"
              alt="Product quality inspection in a manufacturing setting"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#983B23]">
              <ShieldCheck className="h-4 w-4 text-[#D96B4F]" aria-hidden="true" />
              Manufacturing &amp; quality
            </p>
            <h2
              id="manufacturing-heading"
              className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl"
            >
              Committed to Quality Manufacturing
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-[#573A29] sm:text-base">
              Our focus is on consistent production processes, careful material
              handling, product inspection and maintaining quality throughout
              manufacturing.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {["Consistent processes", "Careful handling", "Product inspection"].map(
                (item) => (
                  <div
                    key={item}
                    className="rounded-xl border border-[#E3D7C8] bg-[#FBF7F2] px-4 py-3 text-sm font-bold text-[#4A2D1A]"
                  >
                    {item}
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      </section>

      <section
        id="management"
        aria-labelledby="management-heading"
        className="scroll-mt-24 border-t border-[#E3D7C8] bg-[#FBF7F2] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-7 rounded-2xl border border-[#E3D7C8] bg-white p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:px-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#983B23]">
                Top management
              </p>
              <h2
                id="management-heading"
                className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl"
              >
                People Behind the Progress
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-[#573A29]">
                Verified management names, designations and photographs are not
                available for publication, so individual profiles are not shown.
              </p>
            </div>
            <div
              aria-hidden="true"
              className="hidden h-16 w-16 items-center justify-center rounded-2xl bg-[#FEF4F0] text-[#983B23] lg:flex"
            >
              <ShieldCheck className="h-8 w-8" strokeWidth={1.5} />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

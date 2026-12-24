import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Ruler,
  Scale,
  Weight,
} from "lucide-react";

type PscPoleProductHeroProps = {
  categoryLabel: string;
  categoryHref: string;
  breadcrumbLabel: string;
  length: string;
  workingLoad: string;
  ultimateLoad: string;
  theoreticalWeight: string;
  image: string;
  imageAlt: string;
};

export function PscPoleProductHero({
  categoryLabel,
  categoryHref,
  breadcrumbLabel,
  length,
  workingLoad,
  ultimateLoad,
  theoreticalWeight,
  image,
  imageAlt,
}: PscPoleProductHeroProps) {
  const specifications = [
    { label: "Overall Length", value: length, Icon: Ruler },
    { label: "Working Load", value: workingLoad, Icon: Weight },
    { label: "Ultimate Load", value: ultimateLoad, Icon: Weight },
    { label: "Theoretical Weight", value: theoreticalWeight, Icon: Scale },
  ];

  return (
    <section aria-labelledby="psc-overview-heading" className="bg-white">
      <div className="relative isolate overflow-hidden bg-[#FBF7F2] lg:min-h-[36rem]">
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:min-h-[36rem] lg:px-8">
          <div className="relative flex min-h-0 flex-col justify-center py-7 sm:py-9 lg:min-h-[36rem] lg:w-[45%] lg:py-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 hidden w-[110%] bg-[#FBF7F2] lg:block lg:[clip-path:polygon(0_0,100%_0,86%_100%,0_100%)]"
            />
            <div className="relative z-10">
              <nav aria-label="Breadcrumb" className="text-sm text-[#6E635D]">
                <ol className="flex flex-wrap items-center gap-2">
                  <li><Link href="/" className="transition-colors hover:text-[#D96B4F]">Home</Link></li>
                  <li aria-hidden="true">/</li>
                  <li><Link href={categoryHref} className="transition-colors hover:text-[#D96B4F]">{categoryLabel}</Link></li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page" className="font-semibold text-[#4A2D1A]">{breadcrumbLabel}</li>
                </ol>
              </nav>

              <div className="mt-8 sm:mt-10">
                <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-[#D96B4F]">
                  <span aria-hidden="true" className="h-px w-6 bg-[#D96B4F]" />
                  Built for a stronger tomorrow.
                  <span aria-hidden="true" className="hidden h-px w-8 bg-[#D96B4F] sm:block" />
                </p>
                <h1 id="psc-overview-heading" className="mt-4 text-4xl font-black leading-[1.05] tracking-tight text-[#4A2D1A] sm:text-5xl xl:text-6xl">
                  <span className="block">{length} / {workingLoad} W/L</span>{" "}
                  <span className="mt-1 block text-[#D96B4F]">PSC Pole</span>
                </h1>
                <p className="mt-5 max-w-xl text-base leading-7 text-[#6E635D] sm:text-lg">
                  Prestressed Cement Concrete Pole designed for electrical distribution applications.
                </p>
              </div>

              <a
                href="#engineering-drawing"
                className="mt-8 inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-[#4A2D1A] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#654128] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B4F] sm:w-fit"
              >
                View Technical Details
                <ArrowRight aria-hidden="true" className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <figure className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/9] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:h-full lg:w-[70%] lg:[clip-path:polygon(25%_0,100%_0,100%_100%,0_100%)]">
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            sizes="(min-width: 1024px) 70vw, 100vw"
            className="object-cover object-center"
          />
        </figure>
      </div>

      <div aria-label="Product specifications" className="border-y border-[#E3D7C8] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-5 px-4 py-5 sm:px-6 lg:grid-cols-4 lg:gap-y-0 lg:px-8 lg:py-6">
          {specifications.map(({ label, value, Icon }, index) => (
            <div key={label} className={`flex items-center gap-3 px-1 sm:px-3 lg:px-6 ${index < specifications.length - 1 ? "lg:border-r lg:border-[#E3D7C8]" : ""}`}>
              <Icon aria-hidden="true" className="h-8 w-8 shrink-0 text-[#D96B4F]" strokeWidth={1.7} />
              <div>
                <p className="text-xs font-medium text-[#6E635D] sm:text-sm">{label}</p>
                <p className="mt-0.5 text-lg font-extrabold tracking-tight text-[#4A2D1A] sm:text-xl">{value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

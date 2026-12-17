import Image from "next/image";
import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";

export function HeroShowcaseSection() {
  const poleBackgrounds = [
    { src: "/hero1.jpeg", heading: "PSC Pole Production" },
    { src: "/hero2.jpeg", heading: "Concrete Pole Manufacturing" },
    { src: "/hero3.jpeg", heading: "Pole Casting Operations" },
    { src: "/hero4.jpeg", heading: "Infrastructure Manufacturing" },
    { src: "/hero5.jpeg", heading: "Concrete Production Facility" },
  ];
  const [activePoleBackground, setActivePoleBackground] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setActivePoleBackground((current) => (current + 1) % poleBackgrounds.length);
    }, 3000);

    return () => window.clearInterval(timer);
  }, [poleBackgrounds.length]);

  const metrics = [
    {
      metric: "1.8M+",
      label: "Annual Pole Capacity",
      desc: "Highest production in class",
    },
    {
      metric: "6 Plants",
      label: "Automated Facilities",
      desc: "Strategically located in India",
    },
    {
      metric: "450+",
      label: "Transport Trucks",
      desc: "With hydraulic boom cranes",
    },
  ];

  return (
    <section className="w-full border-b border-[#E3D7C8] bg-[#FBF7F2] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-[#E3D7C8] bg-white shadow-xl shadow-[#785135]/5">
          <div className="grid grid-cols-1 divide-y divide-[#EDE3D7] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            <div className="flex flex-col justify-between bg-gradient-to-br from-[#FFFDFB] to-[#FAF7F2] p-6 sm:p-8 lg:col-span-5">
              <div className="flex items-center gap-4">
                <div className="relative h-20 w-20 shrink-0 rounded-2xl border-2 border-[#D96B4F]/30 bg-white p-1 shadow-md">
                  <Image
                    src="/logo.jpg"
                    alt="Clamshell Infrastructure Private Limited Official Stamp"
                    width={80}
                    height={80}
                    className="rounded-xl object-contain"
                  />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#D96B4F]">
                    Corporate Identity
                  </span>
                  <h2 className="text-lg font-extrabold leading-tight text-[#1A1614]">
                    Clamshell Infrastructure Private Limited
                  </h2>
                  <p className="mt-0.5 text-xs font-semibold text-[#785135]">
                    Motto: &quot;SHAPE PERFECT&quot;
                  </p>
                </div>
              </div>

              <div className="my-6 space-y-3">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D96B4F]" />
                  <p className="text-xs text-[#4A2D1A] sm:text-sm">
                    <strong className="font-semibold text-[#1A1614]">
                      IS 1678:1998 &amp; IS 2905 Certified
                    </strong>{" "}
                    for high-stress overhead electrical transmission lines.
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D96B4F]" />
                  <p className="text-xs text-[#4A2D1A] sm:text-sm">
                    <strong className="font-semibold text-[#1A1614]">
                      1.8+ Million Units Annual Capacity
                    </strong>{" "}
                    across 6 automated casting plants in India.
                  </p>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D96B4F]" />
                  <p className="text-xs text-[#4A2D1A] sm:text-sm">
                    <strong className="font-semibold text-[#1A1614]">
                      Dedicated Logistics Fleet
                    </strong>{" "}
                    with on-board hydraulic boom cranes for pit-side offloading.
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#E3D7C8]/70 pt-4 text-xs">
                <span className="text-[#6E635D]">Approved by Major DISCOMs</span>
                <span className="font-bold text-[#D96B4F]">Pan-India Supply</span>
              </div>
            </div>

            <div className="relative isolate flex min-h-[18rem] flex-col justify-between overflow-hidden bg-transparent p-6 sm:min-h-[22rem] sm:p-8 lg:col-span-7">
              <div className="absolute inset-0 z-0" aria-hidden="true">
                {poleBackgrounds.map((image, index) => (
                  <Image
                    key={image.src}
                    src={image.src}
                    alt=""
                    fill
                    priority={index === 0}
                    sizes="(max-width: 1023px) 100vw, 60vw"
                    className={`object-cover transition-opacity duration-1000 motion-reduce:transition-none ${
                      activePoleBackground === index ? "opacity-100" : "opacity-0"
                    }`}
                  />
                ))}
              </div>
              <div className="absolute inset-0 z-0 bg-[#1A1614]/50" aria-hidden="true" />
              <div className="relative z-10 flex flex-1 flex-col">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-white">
                    Flagship Manufacturing Segments
                  </h3>
                  <span className="shrink-0 text-xs font-medium text-[#F0A18A]">
                    Tested &amp; Approved
                  </span>
                </div>
                <h4
                  key={poleBackgrounds[activePoleBackground]?.heading}
                  className="mt-auto truncate pt-8 text-lg font-extrabold text-white [text-shadow:0_2px_10px_rgba(0,0,0,0.75)] sm:text-xl"
                >
                  {poleBackgrounds[activePoleBackground]?.heading}
                </h4>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {metrics.map((item) => (
            <div
              key={item.label}
              className="group relative isolate overflow-hidden rounded-2xl border border-[#E3D7C8] bg-gradient-to-br from-white to-[#FFFAF6] p-5 shadow-sm transition-all duration-300 ease-out before:absolute before:inset-x-0 before:top-0 before:h-1 before:bg-gradient-to-r before:from-[#F0A18A] before:to-[#D96B4F] before:opacity-0 before:transition-opacity before:duration-300 hover:-translate-y-2 hover:border-[#D96B4F]/70 hover:shadow-xl hover:shadow-[#D96B4F]/15 hover:before:opacity-100"
            >
              <div className="text-2xl font-extrabold text-[#D96B4F] transition-transform duration-300 group-hover:scale-[1.04] group-hover:drop-shadow-sm sm:text-3xl">
                {item.metric}
              </div>
              <div className="mt-1 text-xs font-bold uppercase tracking-wider text-[#1A1614]">
                {item.label}
              </div>
              <div className="mt-0.5 text-xs text-[#6E635D]">{item.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

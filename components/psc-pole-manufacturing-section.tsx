"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock3,
  MoveRight,
} from "lucide-react";

type ManufacturingStage = {
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imageNote: string;
  duration?: string;
  durationContext?: string;
  details: string[];
};

export const pscPoleManufacturingDurationConfig = {
  initialSetting: {
    label: "Approximately 1 day",
    context: "DPR process-flow reference; confirm against the current factory SOP.",
  },
  hydration: {
    label: "25 days",
    context: "Pole hydration period referenced in the DPR project timeline.",
  },
  strengthDevelopment: {
    label: "28-day strength development",
    context: "Separate strength-development reference in the DPR process flowchart.",
  },
} as const;

const stages: ManufacturingStage[] = [
  {
    number: "01",
    title: "Precision Mould Preparation",
    description:
      "The process starts with preparing the mild-steel pole moulds. Cleaning, inspection, alignment and release-agent application help prepare the mould for accurate casting.",
    image: "/hero1.jpeg",
    imageAlt: "Long steel PSC pole mould lines arranged at a production site.",
    imageNote: "Production-area photograph; the image does not document a specific preparation operation.",
    details: [
      "Mild-steel moulds",
      "8 m and 9 m pole formats",
      "Alignment before casting",
      "Release agent applied before use",
    ],
  },
  {
    number: "02",
    title: "Precision Wire Prestressing",
    description:
      "High-tensile prestressing wires are arranged to the approved pole design, tensioned with suitable equipment and secured at the mould anchorage points.",
    image: "/hero2.jpeg",
    imageAlt: "Workers and long production beds in a PSC pole manufacturing area.",
    imageNote: "Production-area photograph; wire forces and anchorage details are not visible.",
    details: [
      "4 mm HT wire — DPR reference",
      "Minimum tensile strength 1,715 N/mm² — DPR reference",
      "Controlled tensioning and secure anchoring",
      "Force and wire arrangement follow the approved design",
    ],
  },
  {
    number: "03",
    title: "Controlled Concrete Mixing & Casting",
    description:
      "Cement, aggregates, sand and water are proportioned to the approved mix design. The prepared concrete is placed into the moulds around the prestressed reinforcement.",
    image: "/hero3.jpeg",
    imageAlt: "Aggregate stockpiles and production beds at a concrete pole manufacturing site.",
    imageNote: "Production-yard photograph; it does not document a specific mix batch.",
    details: [
      "Approved mix design",
      "Controlled material proportions",
      "Water content set for the approved mix and workability",
      "Strength requirements per applicable specification",
    ],
  },
  {
    number: "04",
    title: "Precision Vibration & Compaction",
    description:
      "Vibration and compaction help distribute concrete through the mould, reduce trapped air and achieve the required density and surface finish.",
    image: "/hero4.jpeg",
    imageAlt: "Concrete mixing equipment and long steel production moulds at an industrial yard.",
    imageNote: "Production-area photograph; vibrator operation is not shown.",
    details: [
      "Uniform concrete distribution",
      "Air-void reduction",
      "Compaction to the applicable production procedure",
      "Surface finish checked after casting",
    ],
  },
  {
    number: "05",
    title: "Controlled Curing & Strength Development",
    description:
      "After initial setting, prestress transfer and curing follow the applicable production procedure. Moist curing and subsequent immersion curing support concrete strength development.",
    image: "/hero5.jpeg",
    imageAlt: "Concrete pole production beds and material handling equipment at a manufacturing site.",
    imageNote: "Production-yard photograph; the curing activity itself is not pictured.",
    duration: pscPoleManufacturingDurationConfig.initialSetting.label,
    durationContext: pscPoleManufacturingDurationConfig.initialSetting.context,
    details: [
      "Initial moist curing",
      "Prestress transfer after the required strength is reached",
      "Immersion curing as specified by the applicable procedure",
      "Strength development verified to approved requirements",
    ],
  },
  {
    number: "06",
    title: "Quality Assurance & Final Dispatch",
    description:
      "Completed poles proceed through applicable customer and product checks. Accepted poles are identified, prepared for delivery and dispatched for their intended applications.",
    image: "/9m-300kg.png",
    imageAlt: "Finished PSC poles stored in a production yard; inspection and dispatch are not shown.",
    imageNote: "Finished-pole stock photograph; it does not depict inspection or dispatch.",
    details: [
      "Dimensional and visual checks, as applicable",
      "Strength and structural testing per approved requirements",
      "Customer specification review",
      "Product identification and delivery preparation",
    ],
  },
];

const productionTimeline = [
  { title: "Mould preparation", kind: "Preparation", detail: "Before casting" },
  { title: "Wire prestressing", kind: "Production", detail: "To approved design" },
  { title: "Concrete casting", kind: "Production", detail: "Mix and place" },
  {
    title: "Initial setting",
    kind: "In-mould stage",
    detail: pscPoleManufacturingDurationConfig.initialSetting.label,
    note: "DPR reference; confirm SOP",
  },
  {
    title: "Curing & strength",
    kind: "Curing",
    detail: `${pscPoleManufacturingDurationConfig.hydration.label} hydration`,
    secondaryDetail: pscPoleManufacturingDurationConfig.strengthDevelopment.label,
    note: "Separate DPR references; confirm SOP",
  },
  { title: "Inspection & dispatch", kind: "Acceptance", detail: "After applicable quality acceptance" },
];

function useStageProgress() {
  const stageRefs = useRef<(HTMLElement | null)[]>([]);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [visibleStages, setVisibleStages] = useState<Set<number>>(new Set());
  const [activeStage, setActiveStage] = useState(0);
  const [observerReady, setObserverReady] = useState(false);

  useEffect(() => {
    const targets = stageRefs.current.filter(
      (stage): stage is HTMLElement => stage !== null,
    );
    if (!targets.length || !("IntersectionObserver" in window)) {
      setVisibleStages(new Set(stages.map((_, index) => index)));
      return;
    }

    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          const index = Number(entry.target.getAttribute("data-stage-index"));
          if (entry.isIntersecting) {
            setVisibleStages(current => new Set(current).add(index));
            if (entry.intersectionRatio >= 0.32) setActiveStage(index);
          }
        }
      },
      { rootMargin: "-12% 0px -28% 0px", threshold: [0.12, 0.32, 0.6] },
    );

    targets.forEach(stage => observer.observe(stage));
    setObserverReady(true);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const updateParallax = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const viewportCenter = window.innerHeight / 2;
        imageRefs.current.forEach(image => {
          const article = image?.parentElement?.parentElement;
          if (!image || !article) return;
          const bounds = article.getBoundingClientRect();
          if (bounds.bottom < 0 || bounds.top > window.innerHeight) return;
          const stageCenter = bounds.top + bounds.height / 2;
          const offset = Math.max(
            -14,
            Math.min(14, (viewportCenter - stageCenter) * 0.035),
          );
          image.style.transform = `translate3d(0, ${offset}px, 0)`;
        });
      });
    };

    updateParallax();
    window.addEventListener("scroll", updateParallax, { passive: true });
    window.addEventListener("resize", updateParallax);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateParallax);
      window.removeEventListener("resize", updateParallax);
    };
  }, []);

  return {
    stageRefs,
    imageRefs,
    visibleStages,
    activeStage,
    setActiveStage,
    observerReady,
  };
}

export function PscPoleManufacturingSection() {
  const {
    stageRefs,
    imageRefs,
    visibleStages,
    activeStage,
    setActiveStage,
    observerReady,
  } = useStageProgress();
  const progress = activeStage / (stages.length - 1);

  function exploreStage(index: number) {
    setActiveStage(index);
    stageRefs.current[index]?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "center",
    });
  }

  return (
    <section
      id="psc-manufacturing"
      aria-labelledby="psc-manufacturing-stages-heading"
      className="overflow-hidden bg-[#FDFBF9] text-[#1A1614]"
    >
      <div
        id="psc-manufacturing-stages"
        className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28"
      >
        <div className="mb-12 flex flex-col gap-5 border-b border-[#E3D7C8] pb-7 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D96B4F]">
              The production journey
            </p>
            <h3
              id="psc-manufacturing-stages-heading"
              className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl"
            >
              Six Stages. One Carefully Made Pole.
            </h3>
          </div>
          <p className="max-w-md text-sm leading-6 text-[#6E635D]">
            Explore the steps from prepared moulds to finished poles. Photographs
            show Clamshell production areas and pole stock; they are not records
            of every specific operation.
          </p>
        </div>

        <div className="space-y-12 sm:space-y-16">
          {stages.map((stage, index) => {
            const reversed = index % 2 === 1;
            const revealed = visibleStages.has(index);
            return (
              <article
                key={stage.number}
                id={`psc-stage-${stage.number}`}
                ref={element => {
                  stageRefs.current[index] = element;
                }}
                data-stage-index={index}
                aria-labelledby={`psc-stage-title-${stage.number}`}
                className={`group grid items-center gap-7 rounded-[1.75rem] border border-[#E3D7C8] bg-white p-3 shadow-[0_12px_42px_rgba(74,45,26,0.06)] transition-[opacity,transform,box-shadow,border-color] duration-700 ease-out hover:-translate-y-1 hover:border-[#D9B19F] hover:shadow-[0_24px_58px_rgba(74,45,26,0.12)] motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none sm:gap-10 sm:p-5 lg:grid-cols-2 lg:gap-14 lg:p-6 ${observerReady && !revealed ? `opacity-0 ${reversed ? "translate-x-8" : "-translate-x-8"}` : "translate-x-0 opacity-100"}`}
              >
                <figure className={`relative isolate aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-[#2C2522] ${reversed ? "lg:order-2" : ""}`}>
                  <div
                    ref={element => {
                      imageRefs.current[index] = element;
                    }}
                    className="absolute inset-0 will-change-transform"
                  >
                    <Image
                      src={stage.image}
                      alt={stage.imageAlt}
                      fill
                      sizes="(max-width: 1023px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045] motion-reduce:transform-none motion-reduce:transition-none"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1614]/75 via-transparent to-[#1A1614]/5" />
                  <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/30 bg-[#1A1614]/65 px-3 py-1.5 text-xs font-bold tracking-[0.12em] text-white backdrop-blur-sm sm:left-6 sm:top-6">
                    STAGE {stage.number}
                    <span className="h-1.5 w-1.5 rounded-full bg-[#F1A18B]" />
                  </div>
                  {stage.duration && (
                    <div className="absolute right-4 top-4 inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-xs font-bold text-[#4A2D1A] shadow-lg sm:right-6 sm:top-6 sm:text-sm">
                      <Clock3 aria-hidden="true" className="h-4 w-4 text-[#D96B4F]" />
                      Initial setting · {stage.duration}
                    </div>
                  )}
                  <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-xs leading-5 text-white/85 sm:p-6">
                    <span className="max-w-md">{stage.imageNote}</span>
                    <span className="shrink-0 rounded-full border border-white/25 bg-black/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider">
                      Clamshell imagery
                    </span>
                  </figcaption>
                </figure>

                <div className={`px-2 pb-3 sm:px-4 sm:py-5 ${reversed ? "lg:order-1" : ""}`}>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-extrabold tabular-nums text-[#D96B4F]">
                      {stage.number}
                    </span>
                    <span className="h-px w-10 bg-[#D9B19F] transition-[width] duration-500 group-hover:w-16 motion-reduce:transition-none" />
                    <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#785135]">
                      Manufacturing stage
                    </span>
                  </div>
                  <h4
                    id={`psc-stage-title-${stage.number}`}
                    className="mt-5 text-2xl font-extrabold leading-tight tracking-tight text-[#1A1614] sm:text-3xl"
                  >
                    {stage.title}
                  </h4>
                  <p className="mt-4 text-sm leading-7 text-[#6E635D] sm:text-base">
                    {stage.description}
                  </p>
                  {stage.durationContext && (
                    <p className="mt-3 rounded-xl border border-[#E3D7C8] bg-[#FBF7F2] px-4 py-3 text-xs leading-5 text-[#6E635D]">
                      <strong className="text-[#4A2D1A]">Duration reference:</strong>{" "}
                      {stage.durationContext}
                    </p>
                  )}
                  <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                    {stage.details.map(detail => (
                      <li
                        key={detail}
                        className="flex items-start gap-2.5 text-xs leading-5 text-[#4A2D1A] transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none sm:text-sm"
                      >
                        <Check
                          aria-hidden="true"
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#D96B4F]"
                        />
                        {detail}
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => exploreStage(Math.min(index + 1, stages.length - 1))}
                    disabled={index === stages.length - 1}
                    className="mt-7 inline-flex min-h-10 items-center gap-2 rounded-lg text-xs font-bold text-[#983B23] transition-colors hover:text-[#D96B4F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D96B4F] disabled:cursor-default disabled:text-[#785135] motion-reduce:transition-none"
                  >
                    {index === stages.length - 1 ? "Final stage" : "Explore next stage"}
                    <MoveRight aria-hidden="true" className="h-4 w-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <section
        aria-labelledby="psc-manufacturing-timeline-heading"
        className="relative overflow-hidden bg-[#241B17] py-16 text-white sm:py-20 lg:py-24"
      >
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#D96B4F]/10 blur-3xl" />
        <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#F1A18B]">
              Planned sequence
            </p>
            <h3
              id="psc-manufacturing-timeline-heading"
              className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl"
            >
              Inside Our Manufacturing Timeline
            </h3>
            <p className="mt-4 text-sm leading-6 text-white/70 sm:text-base">
              Each production stage follows a planned manufacturing and curing
              sequence to support consistent product quality.
            </p>
          </div>

          <div className="mt-12 rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm sm:mt-16 sm:p-8 lg:p-10">
            <ol aria-label="PSC pole manufacturing process timeline" className="relative flex flex-col gap-7 lg:grid lg:grid-cols-6 lg:gap-0">
              <span
                aria-hidden="true"
                className="absolute bottom-5 left-[17px] top-5 w-px bg-white/15 lg:hidden"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-5 left-[17px] top-5 w-px origin-top bg-[#D96B4F] transition-[transform] duration-700 ease-out lg:hidden motion-reduce:transition-none"
                style={{ transform: `scaleY(${progress})` }}
              />
              <span
                aria-hidden="true"
                className="absolute left-[8.333%] right-[8.333%] top-[17px] hidden h-px bg-white/15 lg:block"
              />
              <span
                aria-hidden="true"
                className="absolute left-[8.333%] top-[17px] hidden h-px origin-left bg-[#D96B4F] transition-[width] duration-700 ease-out lg:block motion-reduce:transition-none"
                style={{ width: `${progress * 83.333}%` }}
              />
              {productionTimeline.map((item, index) => {
                const active = index <= activeStage;
                return (
                  <li key={item.title} className="relative z-10 min-w-0 lg:px-2">
                    <button
                      type="button"
                      onClick={() => exploreStage(index)}
                      aria-label={`Explore stage ${stages[index].number}: ${item.title}`}
                      aria-current={index === activeStage ? "step" : undefined}
                      className="group flex w-full items-start gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F1A18B] lg:flex-col lg:items-center lg:gap-0 lg:text-center"
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-xs font-extrabold transition-[color,background-color,border-color,box-shadow,transform] duration-300 motion-reduce:transition-none lg:relative lg:z-10 ${active ? "border-[#F1A18B] bg-[#D96B4F] text-white shadow-[0_0_22px_rgba(217,107,79,0.4)]" : "border-white/25 bg-[#302722] text-white/55"} ${index === activeStage ? "lg:scale-110" : ""}`}
                      >
                        {active ? <Check aria-hidden="true" className="h-4 w-4" /> : `0${index + 1}`}
                      </span>
                      <span className="min-w-0 pb-1 lg:pt-5">
                        <span className="block text-[10px] font-bold uppercase tracking-[0.13em] text-[#F1A18B]">
                          {item.kind}
                        </span>
                        <span className="mt-1 block text-sm font-bold leading-5 text-white sm:text-base">
                          {item.title}
                        </span>
                        <span className="mt-2 block text-xs leading-5 text-white/65">
                          {item.detail}
                        </span>
                        {item.secondaryDetail && (
                          <span className="mt-1 block text-xs leading-5 text-white/65">
                            {item.secondaryDetail}
                          </span>
                        )}
                        {item.note && (
                          <span className="mt-2 inline-flex items-center rounded-full border border-[#F1A18B]/30 bg-[#D96B4F]/10 px-2.5 py-1 text-[10px] font-semibold leading-4 text-[#F5D7CD]">
                            {item.note}
                          </span>
                        )}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
            <p className="mt-8 border-t border-white/10 pt-5 text-xs leading-5 text-white/60 sm:text-sm">
              Duration references are intentionally separate: the DPR process
              flow mentions approximately one day before the next in-mould
              operation and 28-day strength development; its project timeline
              separately mentions 25 days of pole hydration. These are not
              interchangeable measures or a guaranteed dispatch schedule.
              Confirm current durations against the factory SOP before
              publishing them as commitments.
            </p>
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-[#34241B] text-white">
        <Image
          src="/hero-psc.png"
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 -z-0 bg-[linear-gradient(90deg,rgba(26,22,20,0.94)_0%,rgba(26,22,20,0.78)_58%,rgba(26,22,20,0.56)_100%)]" />
        <div className="relative mx-auto flex max-w-[1400px] flex-col gap-8 px-4 py-16 sm:px-6 sm:py-20 lg:flex-row lg:items-end lg:justify-between lg:px-8 lg:py-24">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#F1A18B]">
              Clamshell Infrastructure
            </p>
            <h3 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Built with Precision. Designed for Reliability.
            </h3>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-white/75 sm:text-base">
              Discover our PSC pole range engineered for dependable power
              distribution and infrastructure applications.
            </p>
          </div>
          <div className="flex flex-col gap-3 min-[480px]:flex-row">
            <a
              href="#category-products-heading"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#D96B4F] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#C4573B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none"
            >
              Explore PSC Poles
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </a>
            <Link
              href="/contact?product=PSC%20Poles"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/35 px-5 py-3 text-sm font-bold text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none"
            >
              Contact Our Team
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </section>
  );
}

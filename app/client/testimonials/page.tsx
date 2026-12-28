import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Star, Quote, ShieldCheck, ArrowRight, Award, Clock3 } from "lucide-react";

export const metadata: Metadata = {
  title: "Testimonials | Clamshell Infrastructure Private Limited",
  description:
    "Verified feedback and endorsements from state power utilities, central electricity corporations, and EPC project directors.",
};

export default function TestimonialsPage() {
  const testimonials = [
    {
      quote:
        "Clamshell Infrastructure is our premier vendor for large-volume PSC pole dispatches. During severe storm relief operations in coastal districts, their ability to deliver 25,000 certified poles with truck-mounted boom cranes without a single broken unit saved weeks of critical restoration time.",
      author: "Chief General Manager (Procurement)",
      org: "State Power Distribution Corporation",
      rating: 5,
    },
    {
      quote:
        "Their adherence to IS:1678 standards and the 'Shape Perfect' philosophy is evident in their test reports. The poles exhibit exceptional transverse deflection recovery, and the dimensional consistency across 100,000+ units is the best we've seen in the precast sector.",
      author: "Project Director",
      org: "Leading National Power EPC Contractor",
      rating: 5,
    },
    {
      quote:
        "The dedicated logistics fleet with self-unloading hydraulic cranes is a massive operational advantage. We eliminated manual labor unloading risks on site, and our contractor teams completed rural line stringing far ahead of target milestones.",
      author: "Superintending Engineer (Grid Modernization)",
      org: "Central Electricity Utility",
      rating: 5,
    },
  ];

  return (
    <div className="w-full overflow-hidden bg-[#FBF7F2] text-[#1A1614]">
      <style>{`
        .testimonial-page .testimonial-card { position: relative; overflow: hidden; }
        .testimonial-page .testimonial-card::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(120deg, transparent 20%, rgba(217,107,79,.09) 50%, transparent 80%);
          transform: translateX(-100%);
          transition: transform .8s ease;
          pointer-events: none;
        }
        .testimonial-page .testimonial-card:hover::after { transform: translateX(100%); }
        @media (prefers-reduced-motion: reduce) {
          .testimonial-page * { animation-duration: .01ms !important; transition-duration: .01ms !important; }
        }
      `}</style>

      <section className="relative h-[420px] overflow-hidden sm:h-[520px] lg:h-[580px]">
        <Image
          src="/image1.webp"
          alt="Actual Clamshell manufacturing yard and steel mould infrastructure"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(26,22,20,.90)_0%,rgba(26,22,20,.60)_58%,rgba(26,22,20,.28)_100%)]" />
        <div className="relative mx-auto flex h-full max-w-[1440px] items-center px-4 sm:px-8 lg:px-[64px]">
          <div className="max-w-[760px] text-white">
            <Link
              href="/"
              className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D96B4F] transition-colors hover:text-white"
            >
              HOME <span className="mx-2 text-white/50">/</span> CLIENTS
            </Link>
            <div className="mt-3 h-px w-16 bg-[#D96B4F] shadow-[0_0_12px_rgba(217,107,79,.55)]" />
            <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.18em] text-white/80">
              OUR ESTEEMED CLIENTS &amp; PARTNERS
            </p>
            <h1 className="mt-3 text-[38px] font-bold leading-[1.05] tracking-[-0.03em] sm:text-[48px] lg:text-[58px]">
              Client Testimonials
            </h1>
            <p className="mt-4 max-w-[680px] text-sm leading-7 text-white/82 sm:text-base">
              Verified feedback and performance reviews from engineering authorities, procurement directors,
              and state power distribution utilities across India.
            </p>
          </div>
        </div>
      </section>

      <section className="testimonial-page mx-auto max-w-[1440px] px-4 py-10 sm:px-8 sm:py-12 lg:px-[64px] lg:py-14">
        <article className="testimonial-card relative flex flex-col justify-between rounded-[13px] border border-[#D96B4F]/45 bg-[#2C2522] p-6 text-white shadow-[0_16px_38px_rgba(26,22,20,.14)] sm:p-8">
          <Quote className="h-12 w-12 text-[#D96B4F]" strokeWidth={1.35} aria-hidden="true" />
          <div className="mt-4 flex items-center gap-1 text-[#D96B4F]" aria-label={`${testimonials[0].rating} out of 5 stars`}>
            {[...Array(testimonials[0].rating)].map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-[#D96B4F]" aria-hidden="true" />
            ))}
          </div>
          <p className="mt-5 max-w-[1120px] text-lg leading-[1.75] italic text-white/92 sm:text-xl">
            &quot;{testimonials[0].quote}&quot;
          </p>
          <div className="mt-6 border-t border-white/12 pt-5">
            <div className="text-sm font-bold text-white">{testimonials[0].author}</div>
            <div className="mt-1 text-xs font-semibold text-[#D96B4F]">{testimonials[0].org}</div>
          </div>
        </article>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {testimonials.slice(1).map((t) => (
            <article
              key={t.author}
              className="testimonial-card flex min-h-[330px] flex-col justify-between rounded-[12px] border border-[#D96B4F]/28 bg-white p-6 shadow-[0_10px_28px_rgba(26,22,20,.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D96B4F]/70 sm:p-7"
            >
              <div>
                <div className="flex items-center gap-1 text-[#D96B4F]" aria-label={`${t.rating} out of 5 stars`}>
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-[#D96B4F]" aria-hidden="true" />
                  ))}
                </div>
                <Quote className="mt-5 h-8 w-8 text-[#D96B4F]/55" strokeWidth={1.5} aria-hidden="true" />
                <p className="mt-4 text-sm leading-7 text-[#6E635D] sm:text-[15px]">
                  &quot;{t.quote}&quot;
                </p>
              </div>
              <div className="mt-6 border-t border-[#E3D7C8] pt-4">
                <div className="text-sm font-bold text-[#1A1614]">{t.author}</div>
                <div className="mt-1 text-xs font-semibold text-[#D96B4F]">{t.org}</div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 overflow-hidden rounded-[12px] border border-[#D96B4F]/20 bg-[#2C2522] text-white sm:grid-cols-3">
          {[
            { icon: ShieldCheck, number: "99.8%", title: "Zero-Breakage Delivery Rate", supporting: "Crane-assisted safe unloading" },
            { icon: Award, number: "100%", title: "IS:1678 / IS:2905 Tested", supporting: "NABL lab calibration standard" },
            { icon: Clock3, number: "24/7", title: "Disaster Restoration Desk", supporting: "Rapid emergency dispatch capability" },
          ].map(({ icon: Icon, number, title, supporting }, index) => (
            <div
              key={number}
              className={`flex min-h-[118px] items-center gap-4 px-5 py-5 ${
                index > 0 ? "border-t border-white/10 sm:border-l sm:border-t-0" : ""
              }`}
            >
              <Icon className="h-9 w-9 shrink-0 text-[#D96B4F]" strokeWidth={1.5} aria-hidden="true" />
              <div>
                <div className="text-[28px] font-extrabold text-[#D96B4F]">{number}</div>
                <div className="mt-1 text-xs font-bold text-white">{title}</div>
                <div className="mt-1 text-[11px] text-[#C8B4A2]">{supporting}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-6 border-l-4 border-[#D96B4F] bg-[#1A1614] p-6 text-white sm:p-7 lg:flex-row lg:items-center">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#D96B4F]">DOCUMENTATION DESK</p>
            <h2 className="mt-2 text-xl font-bold sm:text-2xl">Request References &amp; Test Certificates</h2>
            <p className="mt-2 text-xs leading-6 text-[#C8B4A2] sm:text-sm">
              Our engineering team can supply utility test certifications and third-party NABL reports.
            </p>
          </div>
          <Link
            href="/contact"
            className="group inline-flex shrink-0 items-center gap-3 rounded-[7px] bg-[linear-gradient(135deg,#D96B4F,#D96B4F)] px-6 py-3.5 text-sm font-bold text-[#1A1614] transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span>Contact Us</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </div>
  );
}

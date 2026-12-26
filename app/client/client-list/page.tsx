import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Client List | Clamshell Infrastructure Private Limited",
  description:
    "Our esteemed clients and partners, including state electricity boards, central transmission utilities, and leading EPC infrastructure giants.",
};

export default function ClientListPage() {
  const clients = [
    { name: "TSSPDCL", role: "Southern Power Distribution Co. of Telangana" },
    { name: "TSNPDCL", role: "Northern Power Distribution Co. of Telangana" },
    { name: "APCPDCL", role: "Central Power Distribution Co. of Andhra Pradesh" },
    { name: "APEPDCL", role: "Eastern Power Distribution Co. of Andhra Pradesh" },
    { name: "BESCOM", role: "Bangalore Electricity Supply Company" },
    { name: "MSEDCL", role: "Maharashtra State Electricity Distribution Co." },
    { name: "TANGEDCO", role: "Tamil Nadu Generation & Distribution Corp." },
    { name: "PGCIL", role: "Power Grid Corporation of India Limited" },
    { name: "L&T Construction", role: "Power Transmission & Distribution IC" },
    { name: "Tata Power", role: "Transmission & Renewable Infrastructure" },
    { name: "Adani Energy Solutions", role: "HV Transmission Lines" },
    { name: "NTPC Limited", role: "National Thermal Power Corporation" },
    { name: "KEC International", role: "EPC Infrastructure Contractors" },
    { name: "Kalpataru Projects", role: "Power Transmission & Substations" },
    { name: "Sterling & Wilson", role: "Solar Farm Grid Interconnects" },
    { name: "Indian Railways", role: "Overhead Catenary & Sleepers" },
  ];

  return (
    <div className="w-full overflow-hidden bg-[#FAF8F5] text-[#192B29]">
      <style>{`
        .client-page .client-card { position: relative; overflow: hidden; }
        .client-page .client-card::before {
          content: "";
          position: absolute;
          top: -30%;
          left: -70%;
          width: 38%;
          height: 160%;
          transform: rotate(18deg);
          background: linear-gradient(90deg, transparent, rgba(239,172,141,.18), transparent);
          transition: left .65s ease;
          pointer-events: none;
        }
        .client-page .client-card:hover::before { left: 125%; }
        @media (prefers-reduced-motion: reduce) {
          .client-page * { animation-duration: .01ms !important; transition-duration: .01ms !important; }
        }
      `}</style>

      <section className="relative h-[420px] overflow-hidden sm:h-[520px] lg:h-[580px]">
        <Image
          src="/images/about/vision-infrastructure.webp"
          alt="Electrical transmission infrastructure"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,25,30,.88)_0%,rgba(11,25,30,.58)_58%,rgba(11,25,30,.22)_100%)]" />
        <div className="relative mx-auto flex h-full max-w-[1440px] items-center px-4 sm:px-8 lg:px-[64px]">
          <div className="max-w-[720px] text-white">
            <Link
              href="/"
              className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#EFAC8D] transition-colors hover:text-white"
            >
              HOME <span className="mx-2 text-white/50">/</span> CLIENTS
            </Link>
            <div className="mt-3 h-px w-16 bg-[#EFAC8D] shadow-[0_0_12px_rgba(239,172,141,.55)]" />
            <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.18em] text-white/80">
              OUR ESTEEMED CLIENTS &amp; PARTNERS
            </p>
            <h1 className="mt-3 text-[38px] font-bold leading-[1.05] tracking-[-0.03em] sm:text-[48px] lg:text-[58px]">
              Client List
            </h1>
            <p className="mt-4 max-w-[650px] text-sm leading-7 text-white/82 sm:text-base">
              Over two decades of consistent, uncompromised delivery to India&apos;s leading state electricity
              utilities, central transmission grids, and infrastructure leaders.
            </p>
          </div>
        </div>
      </section>

      <section className="client-page mx-auto max-w-[1440px] px-4 py-10 sm:px-8 sm:py-12 lg:px-[64px] lg:py-14">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {clients.map((client) => (
            <article
              key={client.name}
              className="client-card flex min-h-[190px] flex-col justify-between rounded-[12px] border border-[#C86B47]/30 bg-white p-5 shadow-[0_8px_24px_rgba(16,31,36,.07)] transition-all duration-300 hover:-translate-y-1 hover:border-[#EFAC8D]/80 hover:shadow-[0_14px_32px_rgba(200,107,71,.14)]"
            >
              <div>
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[8px] border border-[#C86B47]/35 bg-[#FAF8F5] text-sm font-black text-[#C86B47]">
                    {client.name.slice(0, 2)}
                  </div>
                  <h2 className="text-[15px] font-extrabold leading-snug text-[#192B29]">
                    {client.name}
                  </h2>
                </div>
                <p className="text-xs leading-6 text-[#53625D]">
                  {client.role}
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-[#E7E8E3] pt-3 text-[10px] text-[#53625D]">
                <span className="font-bold uppercase tracking-[0.08em]">Approved Vendor</span>
                <span className="flex items-center gap-1 font-bold text-[#C86B47]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Active
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-[12px] border border-[#C86B47]/25 bg-[linear-gradient(135deg,#101F24,#192D32)] p-6 text-white sm:p-7 lg:flex-row lg:items-center">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#EFAC8D]">UTILITY PARTNERSHIPS</p>
            <h2 className="mt-2 text-xl font-bold sm:text-2xl">Become an Approved Utility Partner</h2>
            <p className="mt-2 text-xs leading-6 text-[#C3D0D1] sm:text-sm">
              Submit vendor registration inquiries or request immediate technical dispatches.
            </p>
          </div>
          <Link
            href="/contact"
            className="group inline-flex shrink-0 items-center gap-3 rounded-[7px] bg-[linear-gradient(135deg,#EFAC8D,#C86B47)] px-6 py-3.5 text-sm font-bold text-[#101F24] transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span>Contact Commercial Division</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </div>
  );
}

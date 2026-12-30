"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  Building2,
  Zap,
} from "lucide-react";

export function ContactSection({
  initialProduct = "PSC Poles",
}: {
  initialProduct?: string;
}) {
  const [formData, setFormData] = useState(() => {
    const params = typeof window === "undefined" ? null : new URLSearchParams(window.location.search);
    const requestedProduct = params?.get("product");
    return {
      name: "",
      company: "",
      phone: "",
      email: "",
      product:
        requestedProduct === "custom-rail-pole"
          ? "Custom Rail Pole"
          : requestedProduct === "PSC Poles (Utility)"
            ? "PSC Poles"
            : requestedProduct ?? initialProduct,
      variant: params?.get("variant") ?? "",
      quantity: "",
      location: "",
      message: "",
      requiredLength: "",
      weightPerMetre: "",
      additionalRequirements: "",
    };
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitted(false);
    setError("");
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          company: formData.company,
          phone: formData.phone,
          email: formData.email,
          product: formData.product,
          variant: formData.variant,
          quantity: formData.quantity,
          location: formData.location,
          message: [
            formData.message,
            formData.requiredLength ? `Required pole length: ${formData.requiredLength}` : "",
            formData.weightPerMetre ? `Required weight per metre: ${formData.weightPerMetre}` : "",
            formData.additionalRequirements ? `Additional requirements: ${formData.additionalRequirements}` : "",
          ].filter(Boolean).join("\n"),
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Submission failed.");
      setSubmitted(true);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Submission failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div id="contact" className="contact-page w-full overflow-hidden scroll-mt-16 bg-[#FBF7F2] text-[#1A1614]">
      <style>{`
        .contact-page .contact-input,
        .contact-page .contact-select,
        .contact-page .contact-textarea {
          width: 100%;
          height: 50px;
          border: 1px solid #E3D7C8;
          border-radius: 8px;
          background: #FBF7F2;
          padding: 0 14px;
          font-size: 13px;
          color: #1A1614;
          outline: none;
          transition: border-color .22s ease, box-shadow .22s ease, background .22s ease;
        }
        .contact-page .contact-textarea { height: 112px; resize: vertical; padding-top: 12px; }
        .contact-page .contact-input::placeholder,
        .contact-page .contact-textarea::placeholder { color: #6E635D; }
        .contact-page .contact-input:focus,
        .contact-page .contact-select:focus,
        .contact-page .contact-textarea:focus {
          border-color: #D96B4F;
          background: #FFFFFF;
          box-shadow: 0 0 0 3px rgba(217,107,79,.13), 0 8px 22px rgba(217,107,79,.08);
        }
        .contact-page .contact-button { position: relative; overflow: hidden; }
        .contact-page .contact-button::after {
          content: "";
          position: absolute;
          top: -30%;
          left: -45%;
          width: 35%;
          height: 160%;
          transform: rotate(18deg);
          background: linear-gradient(90deg, transparent, rgba(255,255,255,.28), transparent);
          transition: left .65s ease;
        }
        .contact-page .contact-button:hover::after { left: 125%; }
        @keyframes contact-rise { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        .contact-page .contact-rise { animation: contact-rise .7s cubic-bezier(.2,.7,.2,1) both; }
        @media (prefers-reduced-motion: reduce) {
          .contact-page * { animation-duration: .01ms !important; transition-duration: .01ms !important; }
        }
      `}</style>

      <section className="relative h-[420px] overflow-hidden sm:h-[520px] lg:h-[580px]">
        <Image
          src="/image1.webp"
          alt="Actual manufacturing yard with steel moulds and casting infrastructure"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(26,22,20,.92)_0%,rgba(26,22,20,.68)_58%,rgba(26,22,20,.24)_100%)]" />
        <div className="relative mx-auto flex h-full max-w-[1440px] items-center px-4 sm:px-8 lg:px-[64px]">
          <div className="contact-rise max-w-[760px] text-white">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D96B4F]">GET IN TOUCH &amp; TENDER INQUIRIES</p>
            <div className="mt-3 h-px w-16 bg-[#D96B4F] shadow-[0_0_12px_rgba(217,107,79,.55)]" />
            <h1 className="mt-4 text-[36px] font-bold leading-[1.05] tracking-[-0.03em] sm:text-[48px] lg:text-[58px]">
              Connect with Our Technical &amp; Sales Team
            </h1>
            <p className="mt-3 max-w-[680px] text-sm leading-6 text-white/82 sm:text-base">
              Whether you need prompt tenders for state utility contracts, urgent disaster restoration dispatches, or custom precast structural designs, our engineering desk is ready to assist.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-10 sm:px-8 lg:px-[64px] lg:py-12">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            {
              icon: Phone,
              title: "Call Us",
              content: "+91 (040) 4450-7070 / +91 94400 55667",
              href: "tel:+9104044507070",
            },
            {
              icon: Mail,
              title: "Email Us",
              content: "enquiry@clamshellinfra.com",
              href: "mailto:enquiry@clamshellinfra.com",
            },
            {
              icon: Clock,
              title: "Working Hours",
              content: "Mon – Sat: 8:00 AM – 6:00 PM (IST)",
              href: undefined,
            },
          ].map(({ icon: Icon, title, content, href }) => (
            <article key={title} className="flex min-h-[112px] items-center gap-4 rounded-[12px] border border-[#D96B4F]/25 bg-white p-5 shadow-[0_8px_24px_rgba(26,22,20,.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D96B4F]/65 hover:shadow-[0_14px_32px_rgba(217,107,79,.12)]">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[8px] border border-[#D96B4F]/35 bg-[#FBF7F2] text-[#D96B4F]">
                <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h2 className="text-sm font-bold text-[#1A1614]">{title}</h2>
                {href ? (
                  <a href={href} className="mt-2 block break-words text-xs leading-5 text-[#6E635D] transition-colors hover:text-[#D96B4F]">
                    {content}
                  </a>
                ) : (
                  <p className="mt-2 text-xs leading-5 text-[#6E635D]">{content}</p>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-[38%_62%]">
          <aside className="overflow-hidden rounded-[14px] border border-[#D96B4F]/35 bg-[#2C2522] text-white shadow-[0_16px_38px_rgba(26,22,20,.12)]">
            <div className="relative h-[190px] overflow-hidden">
              <Image
                src="/image17.webp"
                alt="Actual concrete pole casting operations"
                fill
                sizes="(max-width: 1024px) 100vw, 38vw"
                className="object-cover transition-transform duration-700 hover:scale-[1.035]"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_30%,rgba(26,22,20,.72)_100%)]" />
            </div>
            <div className="p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-[8px] border border-[#D96B4F]/45 bg-[#1A1614] text-[#D96B4F]">
                  <Building2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-base font-bold">Office Location 01</h2>
                  <p className="mt-1 text-[11px] font-semibold text-[#D96B4F]">Clamshell Infrastructure Private Limited</p>
                </div>
              </div>

              <div className="mt-5 space-y-4 border-t border-white/10 pt-5 text-xs leading-6 text-[#C8B4A2]">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#D96B4F]" aria-hidden="true" />
                  <span>Clamshell House, Industrial Corridor, Dwarakapuri Colony, Punjagutta, Hyderabad – 500082, Telangana, INDIA.</span>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-1 h-4 w-4 shrink-0 text-[#D96B4F]" aria-hidden="true" />
                  <a href="tel:+9104044507070" className="font-bold text-white hover:text-[#D96B4F]">+91 (040) 4450-7070 / +91 94400 55667</a>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-1 h-4 w-4 shrink-0 text-[#D96B4F]" aria-hidden="true" />
                  <a href="mailto:enquiry@clamshellinfra.com" className="break-words text-white hover:text-[#D96B4F]">enquiry@clamshellinfra.com / sales@clamshellinfra.com</a>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-1 h-4 w-4 shrink-0 text-[#D96B4F]" aria-hidden="true" />
                  <span>Mon – Sat: 8:00 AM – 6:00 PM (IST)</span>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-3 rounded-[10px] border border-[#D96B4F]/35 bg-[#1A1614] p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-[#D96B4F] text-white">
                  <Zap className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-black text-white">1800-425-9988 / +91 94400 12345</p>
                  <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#D96B4F]">24/7 Rapid Dispatch Task Force</p>
                </div>
              </div>
            </div>
          </aside>

          <div className="rounded-[14px] border border-[#D96B4F]/30 bg-white p-6 shadow-[0_16px_38px_rgba(26,22,20,.08)] sm:p-7">
            <h2 className="text-[22px] font-bold leading-tight text-[#1A1614]">Send an Inquiry / Request a Commercial Quote</h2>
            <p className="mt-2 text-xs leading-6 text-[#6E635D] sm:text-sm">
              Fill out your requirement specifications below. Our commercial bidding engineers will respond with detailed BOQ and freight schedules.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.10em] text-[#6E635D]">Contact Name *</label>
                  <input type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="e.g. Ramesh Kumar" className="contact-input" />
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.10em] text-[#6E635D]">Organization / Company *</label>
                  <input type="text" required value={formData.company} onChange={(e) => setFormData({ ...formData, company: e.target.value })} placeholder="e.g. State Electricity Board / L&T" className="contact-input" />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.10em] text-[#6E635D]">Official Mobile / Phone *</label>
                  <input type="tel" required value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} placeholder="+91 98765 43210" className="contact-input" />
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.10em] text-[#6E635D]">Official Email *</label>
                  <input type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="procurement@utility.com" className="contact-input" />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.10em] text-[#6E635D]">Product Line</label>
                  <select value={formData.product} onChange={(e) => setFormData({ ...formData, product: e.target.value })} className="contact-select contact-input">
                    <option value="PSC Poles">PSC Poles</option>
                    <option value="Rail Poles">Rail Poles</option>
                    <option value="Custom Rail Pole">Custom Rail Pole</option>
                    <option value="Conductor">Conductor</option>
                    <option value="AB Cable">AB Cable</option>
                    <option value="DPC Wire">DPC Wire</option>
                    <option value="DPC Strip">DPC Strip</option>
                    <option value="Super Enamelled Wire">Super Enamelled Wire</option>
                    <option value="Enamelled Flat Wire">Enamelled Flat Wire</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.10em] text-[#6E635D]">Estimated Qty (Units)</label>
                  <input type="text" value={formData.quantity} onChange={(e) => setFormData({ ...formData, quantity: e.target.value })} placeholder="e.g. 500 units" className="contact-input" />
                </div>
                <div>
                  <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.10em] text-[#6E635D]">Delivery State / Location</label>
                  <input type="text" value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} placeholder="e.g. Hyderabad / Vizag" className="contact-input" />
                </div>
              </div>

              {formData.product === "Rail Poles" && (
                <div className="grid grid-cols-1 gap-4 rounded-[10px] border border-[#D96B4F]/20 bg-[#FBF7F2] p-4 sm:grid-cols-3">
                  <div>
                    <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.10em] text-[#6E635D]">Required pole length</label>
                    <input type="text" value={formData.requiredLength} onChange={(e) => setFormData({ ...formData, requiredLength: e.target.value })} className="contact-input" />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.10em] text-[#6E635D]">Weight per metre</label>
                    <input type="text" value={formData.weightPerMetre} onChange={(e) => setFormData({ ...formData, weightPerMetre: e.target.value })} className="contact-input" />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.10em] text-[#6E635D]">Additional requirements</label>
                    <input type="text" value={formData.additionalRequirements} onChange={(e) => setFormData({ ...formData, additionalRequirements: e.target.value })} className="contact-input" />
                  </div>
                </div>
              )}

              <div>
                <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.10em] text-[#6E635D]">Project Notes &amp; Specifications</label>
                <textarea rows={4} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} placeholder="Mention working load, line voltage, required delivery schedule, or tender reference..." className="contact-textarea" />
              </div>

              <button type="submit" disabled={submitting} className="contact-button inline-flex w-full items-center justify-center gap-2 rounded-[8px] bg-[linear-gradient(135deg,#D96B4F,#D96B4F)] px-5 py-4 text-sm font-bold text-[#1A1614] shadow-[0_10px_26px_rgba(217,107,79,.18)] transition-transform duration-300 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70">
                <span className="relative z-10">{submitting ? "Submitting..." : "Submit Inquiry"}</span>
                <Send className="relative z-10 h-4 w-4" aria-hidden="true" />
              </button>

              {submitted && (
                <div className="flex items-center gap-2 rounded-[8px] border border-[#D96B4F]/25 bg-[#FBF7F2] p-4 text-xs font-semibold text-[#1A1614]">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#D96B4F]" aria-hidden="true" />
                  <span>Thank you. Your enquiry was received and stored successfully.</span>
                </div>
              )}
              {error && (
                <div className="rounded-[8px] border border-red-200 bg-red-50 p-4 text-xs font-semibold text-red-800">{error}</div>
              )}
            </form>
          </div>
        </div>
      </section>

      <section className="border-y border-[#D96B4F]/20 bg-[#2C2522] text-white">
        <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-8 lg:px-[64px] lg:py-12">
          <div className="mb-6">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D96B4F]">OUR OFFICES</p>
              <h2 className="mt-2 text-[30px] font-bold tracking-[-0.02em] sm:text-[38px]">Visit Our Locations</h2>
            </div>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#C8B4A2]">
              Clamshell Infrastructure operates from two office locations. The address for the second location will be added soon.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {[
              {
                number: "01",
                title: "Office Location 01",
                address:
                  "Clamshell House, Industrial Corridor, Dwarakapuri Colony, Punjagutta, Hyderabad – 500082, Telangana, India.",
                icon: Building2,
              },
              {
                number: "02",
                title: "Office Location 02",
                address: "Address details will be updated soon.",
                icon: MapPin,
              },
            ].map(({ number, title, address, icon: Icon }) => (
              <article
                key={number}
                className="flex min-h-[190px] gap-5 rounded-[12px] border border-[#D96B4F]/25 bg-[#1A1614] p-5 transition-colors hover:border-[#D96B4F]/55 sm:p-6"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[8px] border border-[#D96B4F]/35 bg-[#2C2522] text-[#D96B4F]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#D96B4F]">
                    LOCATION {number}
                  </p>
                  <h3 className="mt-2 text-lg font-bold text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#C8B4A2]">{address}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

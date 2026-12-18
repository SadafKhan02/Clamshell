"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, LoaderCircle } from "lucide-react";

const productSpecs = {
  overallLength: "8,000 mm",
  workingLoad: "200 kg",
  ultimateLoad: "500 kg",
  theoreticalWeight: "380 kg",
  concreteGrade: "M-42",
  tensionedWires: "12 × 4 mm",
  untensionedWires: "2 × 4 mm",
};

export function PscPoleQuoteForm() {
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setSubmitting(true);
    setStatus("");

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          company: formData.get("company"),
          phone: formData.get("phone"),
          email: formData.get("email"),
          product: "PSC Pole",
          variant: "8 m / 200 kg W/L PSC Pole",
          quantity: formData.get("quantity"),
          location: formData.get("location"),
          projectName: "8 m / 200 kg W/L PSC Pole quotation",
          message: formData.get("requirements"),
          calculatorCategory: "psc-product-detail",
          customerInputs: {
            quantity: formData.get("quantity"),
            location: formData.get("location"),
            contactPerson: formData.get("name"),
            company: formData.get("company"),
            productSpecifications: productSpecs,
          },
          calculatedResults: productSpecs,
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message ?? "The enquiry could not be submitted.");
      form.reset();
      setStatus("Your quote request has been received. Our team will follow up with you.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Your quote request could not be submitted. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass = "w-full rounded-xl border border-[#E3D7C8] bg-white px-4 py-3 text-sm text-[#1A1614] outline-none transition focus:border-[#D96B4F] focus:ring-2 focus:ring-[#D96B4F]/20";
  const labelClass = "grid gap-1.5 text-xs font-bold uppercase tracking-wide text-[#785135]";

  return (
    <section id="quote-8m-200kg" className="border-t border-[#E3D7C8] bg-[#4A2D1A] py-14 text-white sm:py-18">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <div className="max-w-xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#F5D7CD]">Product enquiry</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">Request a Quote for 8 m / 200 kg PSC Pole</h2>
          <p className="mt-4 text-sm leading-6 text-white/75">Share the order quantity and delivery location. The reference specifications below will be included with your enquiry.</p>
          <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 rounded-2xl border border-white/15 bg-white/5 p-5 text-sm">
            {[["Length", productSpecs.overallLength], ["Working load", productSpecs.workingLoad], ["Ultimate load", productSpecs.ultimateLoad], ["Theoretical weight", productSpecs.theoreticalWeight], ["Concrete", productSpecs.concreteGrade], ["Reinforcement", "12 tensioned + 2 untensioned wires"]].map(([label, value]) => <div key={label}><dt className="text-xs text-white/60">{label}</dt><dd className="mt-1 font-bold">{value}</dd></div>)}
          </dl>
        </div>

        <form onSubmit={submit} className="grid content-start gap-4 rounded-3xl border border-white/15 bg-white p-5 text-[#1A1614] shadow-xl sm:grid-cols-2 sm:p-7">
          <label className={labelClass}>Required quantity<input className={inputClass} name="quantity" type="number" min="1" step="1" required placeholder="Number of poles" /></label>
          <label className={labelClass}>Delivery location<input className={inputClass} name="location" required placeholder="City, district, state" /></label>
          <label className={labelClass}>Company name<input className={inputClass} name="company" placeholder="Company / organization" /></label>
          <label className={labelClass}>Contact person<input className={inputClass} name="name" required autoComplete="name" placeholder="Full name" /></label>
          <label className={labelClass}>Phone number<input className={inputClass} name="phone" type="tel" required autoComplete="tel" placeholder="Mobile number" /></label>
          <label className={labelClass}>Email<input className={inputClass} name="email" type="email" required autoComplete="email" placeholder="Official email address" /></label>
          <label className={`${labelClass} sm:col-span-2`}>Additional requirements<textarea className={inputClass} name="requirements" rows={4} placeholder="Delivery schedule, project details or other requirements" /></label>
          <div className="sm:col-span-2">
            <button type="submit" disabled={submitting} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#D96B4F] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#C4573B] disabled:cursor-wait disabled:opacity-60 sm:w-auto">
              {submitting ? <><LoaderCircle className="h-4 w-4 animate-spin" />Sending request</> : <>Send quote request<ArrowRight className="h-4 w-4" /></>}
            </button>
            {status && <p className="mt-3 text-sm text-[#4A2D1A]" role="status">{status}</p>}
          </div>
        </form>
      </div>
    </section>
  );
}

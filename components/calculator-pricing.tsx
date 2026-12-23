"use client";

export const gstRates = [0, 5, 12, 18, 28] as const;

export type PricingEstimate = {
  subtotal: number;
  gstAmount: number;
  total: number;
};

export function calculatePricing(
  quantity: number,
  unitRate: string,
  gstRate: string,
): PricingEstimate | null {
  const rate = Number(unitRate);
  const taxRate = Number(gstRate);
  if (
    unitRate.trim() === "" ||
    gstRate.trim() === "" ||
    !Number.isFinite(quantity) ||
    quantity <= 0 ||
    !Number.isFinite(rate) ||
    rate < 0 ||
    !Number.isFinite(taxRate) ||
    taxRate < 0
  ) {
    return null;
  }

  const subtotal = quantity * rate;
  const gstAmount = subtotal * taxRate / 100;
  return { subtotal, gstAmount, total: subtotal + gstAmount };
}

export function formatRupees(amount: number) {
  return amount.toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  });
}

export function PricingControls({
  unitLabel,
  unitRate,
  onUnitRateChange,
  gstRate,
  onGstRateChange,
}: {
  unitLabel: string;
  unitRate: string;
  onUnitRateChange: (value: string) => void;
  gstRate: string;
  onGstRateChange: (value: string) => void;
}) {
  return (
    <div className="rounded-2xl border border-[#E3D7C8] bg-white p-4">
      <h4 className="text-sm font-bold text-[#1A1614]">Pricing and GST</h4>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="block text-xs font-bold uppercase tracking-wide text-[#785135]">
            Price per {unitLabel} (INR)
          </span>
          <input
            className="mt-1 w-full rounded-xl border border-[#E3D7C8] bg-white px-3.5 py-3 text-sm text-[#1A1614] outline-none focus:ring-2 focus:ring-[#D96B4F]"
            type="number"
            min="0"
            step="0.01"
            inputMode="decimal"
            value={unitRate}
            onChange={event => onUnitRateChange(event.target.value)}
            placeholder="Enter your rate"
          />
        </label>
        <label className="block">
          <span className="block text-xs font-bold uppercase tracking-wide text-[#785135]">
            GST rate
          </span>
          <select
            className="mt-1 w-full rounded-xl border border-[#E3D7C8] bg-white px-3.5 py-3 text-sm text-[#1A1614] outline-none focus:ring-2 focus:ring-[#D96B4F]"
            value={gstRate}
            onChange={event => onGstRateChange(event.target.value)}
          >
            <option value="">Select GST</option>
            {gstRates.map(rate => <option key={rate} value={rate}>{rate}%</option>)}
          </select>
        </label>
      </div>
      <p className="mt-2 text-[11px] leading-4 text-[#6E635D]">
        Enter a confirmed rate. Verify the applicable GST before issuing a quotation or invoice.
      </p>
    </div>
  );
}

export function PricingSummary({
  quantity,
  unitLabel,
  unitRate,
  gstRate,
}: {
  quantity: number;
  unitLabel: string;
  unitRate: string;
  gstRate: string;
}) {
  const estimate = calculatePricing(quantity, unitRate, gstRate);

  return (
    <div className="rounded-2xl border border-[#E3D7C8] bg-[#FAF7F2] p-4">
      <h4 className="text-sm font-bold text-[#1A1614]">Indicative price estimate</h4>
      {estimate ? (
        <dl className="mt-3 space-y-2 text-sm">
          <div className="flex justify-between gap-4"><dt className="text-[#6E635D]">Subtotal</dt><dd className="font-semibold">{formatRupees(estimate.subtotal)}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-[#6E635D]">GST ({gstRate}%)</dt><dd className="font-semibold">{formatRupees(estimate.gstAmount)}</dd></div>
          <div className="flex justify-between gap-4 border-t border-[#E3D7C8] pt-2"><dt className="font-bold text-[#4A2D1A]">Total including GST</dt><dd className="font-black text-[#D96B4F]">{formatRupees(estimate.total)}</dd></div>
        </dl>
      ) : (
        <p className="mt-2 text-xs leading-5 text-[#6E635D]">
          Enter a price per {unitLabel} and select a GST rate to calculate the estimate.
        </p>
      )}
    </div>
  );
}

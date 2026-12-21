"use client";

import { useState } from "react";
import { Calculator } from "lucide-react";
import { WhatsAppShareButton } from "@/components/whatsapp-share-button";

type QuoteCalculatorProps = {
  mode?: "pscc" | "rail";
  showHeader?: boolean;
};

export function QuoteCalculator({ mode = "pscc", showHeader = true }: QuoteCalculatorProps) {
  const isRailPole = mode === "rail";
  const [poleHeight, setPoleHeight] = useState("8.0");
  const [workingLoad, setWorkingLoad] = useState("200");
  const [voltage, setVoltage] = useState("11kv");
  const [quantity, setQuantity] = useState("500");
  const [stateDest, setStateDest] = useState("Telangana");

  // Calculations
  const qtyNum = parseInt(quantity, 10) || 100;
  const heightNum = isRailPole ? 0 : parseFloat(poleHeight);
  const workingLoadNum = isRailPole ? 0 : parseInt(workingLoad, 10);

  const matchesDrawing = !isRailPole && heightNum === 8 && workingLoadNum === 200;
  const weightPerPole = matchesDrawing ? 380 : null;
  const theoreticalTotalWeightKg = weightPerPole === null ? null : weightPerPole * qtyNum;
  const theoreticalTotalWeightMt = theoreticalTotalWeightKg === null ? null : (theoreticalTotalWeightKg / 1000).toFixed(3);
  const plantingDepth = matchesDrawing ? "1.50" : null;
  const concreteGrade = matchesDrawing ? "M-42" : null;
  const reinforcement = matchesDrawing ? "12 tensioned + 2 untensioned wires, each 4 mm" : null;
  const ultimateLoad = matchesDrawing ? 500 : null;
  const factorOfSafety = matchesDrawing ? 2.5 : null;

  const whatsappMessage = isRailPole
    ? [
        "*Clamshell Infrastructure — Rail Pole Requirement*",
        `Requested quantity: ${qtyNum.toLocaleString("en-IN")} units`,
        `Delivery state: ${stateDest}`,
        "Engineering dimensions, weight, standards and logistics: please confirm with the Clamshell team.",
      ].join("\n")
    : [
        "*Clamshell Infrastructure — PSC Pole Requirement*",
        `Voltage class: ${voltage.toUpperCase()}`,
        `Pole length: ${poleHeight} m`,
        `Working load: ${workingLoad} kg`,
        `Required quantity: ${qtyNum.toLocaleString("en-IN")} poles`,
        `Delivery state: ${stateDest}`,
        "",
        matchesDrawing ? "*Matched drawing specifications*" : "No matching approved drawing is configured for this selection; structural and logistics values need technical review.",
        ...(matchesDrawing ? [
          `Ultimate load: ${ultimateLoad} kg`,
          `Factor of safety: ${factorOfSafety}`,
          `Theoretical pole weight: ${weightPerPole} kg each`,
          `Theoretical total pole weight: ${theoreticalTotalWeightKg?.toLocaleString("en-IN")} kg (${theoreticalTotalWeightMt} MT)`,
          `Planting depth: ${plantingDepth} m`,
          `Concrete: ${concreteGrade}`,
          `Reinforcement: ${reinforcement}`,
          "Shipment gross weight and vehicle loads: not calculated.",
        ] : []),
        "Drawing values are product-specific; shipment gross weight is separate from theoretical pole weight.",
      ].join("\n");

  return (
    <section
      id={isRailPole ? "rail-quote-tool" : "quote-tool"}
      className={`w-full ${showHeader ? "py-20 sm:py-28" : "py-8 sm:py-10"} bg-[#FFFDFB] border-b border-[#E3D7C8] scroll-mt-16`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showHeader && <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#FEF4F0] px-3.5 py-1 text-xs font-bold text-[#D96B4F]">
            <Calculator className="h-3.5 w-3.5" />
            <span>
              {isRailPole
                ? "RAIL POLE PROJECT QUOTE PLANNER"
                : "ENGINEERING SPECIFICATION & RFQ ESTIMATOR"}
            </span>
          </div>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#1A1614] leading-tight">
            {isRailPole
              ? "Plan a Rail Pole Quote Request"
              : "Interactive Pole Configurator & Logistics Calculator"}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#573A29]">
            {isRailPole
              ? "Share the project quantity and delivery state. Rail Pole dimensions, load data, standards, and engineering calculations must be confirmed by Clamshell for your project."
              : "Review your pole request. Drawing-backed specifications are shown for the 8 m / 200 kg PSC Pole; other selections require technical confirmation."}
          </p>
        </div>}

        {/* Interactive Grid: Inputs (Left) and Results (Right) */}
        <div className={`${showHeader ? "mt-12" : ""} grid grid-cols-1 lg:grid-cols-12 gap-8 items-start`}>
          {/* Controls Column */}
          <div className="lg:col-span-6 rounded-3xl bg-[#FAF7F2] border border-[#E3D7C8] p-6 sm:p-8 space-y-6">
            <h3 className="text-lg font-bold text-[#1A1614] flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#D96B4F]" />
              <span>
                {isRailPole
                  ? "Rail Pole Quote Request Details"
                  : "Project Technical Parameters"}
              </span>
            </h3>

            {/* Line Voltage Class */}
            {!isRailPole && (
              <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#785135] mb-2">
                1. Voltage Class &amp; Grid Application
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "lt", label: "LT 415V Line" },
                  { id: "11kv", label: "11 kV Feeder" },
                  { id: "33kv", label: "33 kV Sub-Trans" },
                ].map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setVoltage(v.id)}
                    className={`py-2 px-3 rounded-xl text-xs font-bold border transition-colors ${
                      voltage === v.id
                        ? "bg-[#D96B4F] text-white border-[#D96B4F]"
                        : "bg-white text-[#573A29] border-[#E3D7C8] hover:border-[#D96B4F]"
                    }`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
              </div>
            )}

            {/* Pole Height Selection */}
            {!isRailPole && (
              <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#785135] mb-2">
                2. Overall Pole Length (Meters)
              </label>
              <div className="grid grid-cols-5 gap-2">
                {["8.0", "9.0", "9.5", "11.0", "13.0"].map((h) => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => setPoleHeight(h)}
                    className={`py-2.5 rounded-xl text-xs font-bold border transition-colors ${
                      poleHeight === h
                        ? "bg-[#785135] text-white border-[#785135]"
                        : "bg-white text-[#573A29] border-[#E3D7C8] hover:border-[#785135]"
                    }`}
                  >
                    {h} m
                  </button>
                ))}
              </div>
              </div>
            )}

            {/* Working Load Selection */}
            {!isRailPole && (
              <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#785135] mb-2">
                3. Transverse Working Load (kg)
              </label>
              <div className="grid grid-cols-4 gap-2">
                {["140", "200", "300", "400"].map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => setWorkingLoad(l)}
                    className={`py-2.5 rounded-xl text-xs font-bold border transition-colors ${
                      workingLoad === l
                        ? "bg-[#D96B4F] text-white border-[#D96B4F]"
                        : "bg-white text-[#573A29] border-[#E3D7C8] hover:border-[#D96B4F]"
                    }`}
                  >
                    {l} kg
                  </button>
                ))}
              </div>
              </div>
            )}

            {/* Quantity Slider / Input */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold uppercase tracking-wider text-[#785135]">
                  {isRailPole
                    ? "1. Requested Quantity (Units)"
                    : "4. Required Quantity (Units)"}
                </label>
                <span className="text-sm font-extrabold text-[#D96B4F]">
                  {qtyNum.toLocaleString("en-IN")} {isRailPole ? "Units" : "Poles"}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Decrease required quantity by 50"
                  onClick={() => setQuantity(String(Math.max(50, qtyNum - 50)))}
                  disabled={qtyNum <= 50}
                  className="h-9 w-9 shrink-0 rounded-lg border border-[#E3D7C8] bg-white text-lg font-bold text-[#785135] hover:border-[#D96B4F] disabled:opacity-40"
                >−</button>
                <input
                  type="range"
                  min="50"
                  max="5000"
                  step="50"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="w-full accent-[#D96B4F] cursor-pointer"
                  aria-label="Required quantity scale"
                />
                <button
                  type="button"
                  aria-label="Increase required quantity by 50"
                  onClick={() => setQuantity(String(Math.min(5000, qtyNum + 50)))}
                  disabled={qtyNum >= 5000}
                  className="h-9 w-9 shrink-0 rounded-lg border border-[#E3D7C8] bg-white text-lg font-bold text-[#785135] hover:border-[#D96B4F] disabled:opacity-40"
                >+</button>
              </div>
              <div className="flex justify-between text-[10px] text-[#6E635D] mt-1">
                <span>50 units</span>
                <span>1,500 units</span>
                <span>3,000 units</span>
                <span>5,000+ units</span>
              </div>
            </div>

            {/* Delivery Destination State */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#785135] mb-2">
                {isRailPole
                  ? "2. Project Delivery State"
                  : "5. Project Delivery State"}
              </label>
              <select
                value={stateDest}
                onChange={(e) => setStateDest(e.target.value)}
                className="w-full p-3 rounded-xl bg-white border border-[#E3D7C8] text-xs font-semibold text-[#1A1614] focus:outline-none focus:ring-2 focus:ring-[#D96B4F]"
              >
                <option value="Telangana">Telangana (Hyd / Warangal / Nizamabad)</option>
                <option value="Andhra Pradesh">Andhra Pradesh (Vizag / Vijayawada / Tirupati)</option>
                <option value="Maharashtra">Maharashtra (Nagpur / Pune / Mumbai)</option>
                <option value="Karnataka">Karnataka (Bengaluru / Hubballi / Mysuru)</option>
                <option value="Tamil Nadu">Tamil Nadu (Chennai / Coimbatore / Madurai)</option>
                <option value="Odisha">Odisha (Bhubaneswar / Cuttack / Balasore)</option>
                <option value="Chhattisgarh">Chhattisgarh (Raipur / Bilaspur)</option>
                <option value="Madhya Pradesh">Madhya Pradesh (Bhopal / Indore / Jabalpur)</option>
                <option value="Gujarat">Gujarat (Ahmedabad / Surat / Vadodara)</option>
                <option value="Other">Other States Across India</option>
              </select>
            </div>
          </div>

          {/* Results Column */}
          <div className="lg:col-span-6 rounded-3xl bg-white border border-[#E3D7C8] p-6 sm:p-8 shadow-md space-y-6">
            {isRailPole ? (
              <>
                <div className="flex items-center justify-between pb-4 border-b border-[#E3D7C8]">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#D96B4F]">
                      Quote request summary
                    </span>
                    <h3 className="text-xl font-extrabold text-[#1A1614]">
                      Rail Pole Project Details
                    </h3>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#FEF4F0] text-[11px] font-bold text-[#D96B4F]">
                    Technical review required
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E3D7C8]">
                    <div className="text-xs font-medium text-[#6E635D]">
                      Requested Quantity
                    </div>
                    <div className="text-2xl font-black text-[#D96B4F] mt-1">
                      {qtyNum.toLocaleString("en-IN")} units
                    </div>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E3D7C8]">
                    <div className="text-xs font-medium text-[#6E635D]">
                      Delivery State
                    </div>
                    <div className="text-2xl font-black text-[#785135] mt-1">
                      {stateDest}
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#E3D7C8] bg-[#F6F1EC] p-4 text-sm leading-6 text-[#4A2D1A]">
                  <strong className="text-[#1A1614]">
                    Engineering values are not estimated here.
                  </strong>{" "}
                  Pole dimensions, loads, applicable standards, weight, and
                  logistics must be confirmed against approved Rail Pole data
                  and project requirements.
                </div>
              </>
            ) : (
              <>
            <div className="flex items-center justify-between pb-4 border-b border-[#E3D7C8]">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#D96B4F]">
                  Drawing-based specification
                </span>
                <h3 className="text-xl font-extrabold text-[#1A1614]">
                  PSC Pole Project Summary
                </h3>
              </div>
              <span className={`px-3 py-1 rounded-full text-[11px] font-bold ${matchesDrawing ? "bg-[#EAF5EE] text-[#24633B]" : "bg-[#FEF4F0] text-[#983B23]"}`}>
                {matchesDrawing ? "8 m / 200 kg drawing" : "Technical review required"}
              </span>
            </div>

            {/* Calculated Metrics Cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E3D7C8]">
                <div className="text-xs font-medium text-[#6E635D]">
                  Working load
                </div>
                <div className="text-2xl font-black text-[#D96B4F] mt-1">
                  {matchesDrawing ? `${workingLoad} kg` : "Not verified"}
                </div>
                <div className="text-[10px] text-[#785135] mt-0.5">
                  Selected: {poleHeight} m / {workingLoad} kg
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E3D7C8]">
                <div className="text-xs font-medium text-[#6E635D]">
                  Ultimate load
                </div>
                <div className="text-2xl font-black text-[#785135] mt-1">
                  {ultimateLoad === null ? "Not verified" : `${ultimateLoad} kg`}
                </div>
                <div className="text-[10px] text-[#6E635D] mt-0.5">
                  Factor of safety: {factorOfSafety ?? "Not verified"}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E3D7C8]">
                <div className="text-xs font-medium text-[#6E635D]">
                  Theoretical pole weight
                </div>
                <div className="text-2xl font-black text-[#1A1614] mt-1">
                  {weightPerPole === null ? "Not verified" : `${weightPerPole} kg each`}
                </div>
                <div className="text-[10px] text-[#6E635D] mt-0.5">
                  {theoreticalTotalWeightKg === null ? "No matching drawing data" : `Quantity total: ${theoreticalTotalWeightKg.toLocaleString("en-IN")} kg (${theoreticalTotalWeightMt} MT)`}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E3D7C8]">
                <div className="text-xs font-medium text-[#6E635D]">
                  Shipment gross weight
                </div>
                <div className="text-2xl font-black text-[#D96B4F] mt-1">
                  Not calculated
                </div>
                <div className="text-[10px] text-[#785135] mt-0.5">
                  Transport packing and vehicle loads are assessed separately.
                </div>
              </div>
            </div>

            {/* Technical Reinforcement Specs */}
            <div className="p-4 rounded-2xl bg-[#F6F1EC] border border-[#E3D7C8] space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-[#6E635D]">Concrete grade:</span>
                <span className="font-bold text-[#1A1614]">{concreteGrade ?? "Technical review required"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6E635D]">Reinforcement:</span>
                <span className="text-right font-bold text-[#1A1614]">{reinforcement ?? "Technical review required"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6E635D]">Prestress per tensioned wire:</span>
                <span className="font-bold text-[#1A1614]">{matchesDrawing ? "1,760 kg" : "Not verified"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6E635D]">Planting depth:</span>
                <span className="font-bold text-[#1A1614]">{plantingDepth ? `${plantingDepth} m` : "Not verified"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6E635D]">Project destination:</span>
                <span className="font-bold text-[#D96B4F]">{stateDest}</span>
              </div>
              {!matchesDrawing && <p className="rounded-lg bg-white p-3 text-[#6E635D]">No approved drawing data is loaded for this selection. The calculator does not estimate structural specifications or logistics for it.</p>}
            </div>
              </>
            )}

            <div className="flex justify-end">
              <WhatsAppShareButton message={whatsappMessage} />
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

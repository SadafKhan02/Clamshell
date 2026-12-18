"use client";

import { useState } from "react";
import { Download, FileText } from "lucide-react";

const specificationLines = [
  "CLAMSHELL INFRASTRUCTURE",
  "8 m / 200 kg W/L PSC POLE - TECHNICAL SPECIFICATION",
  "Source: original 8.0 m / 200 kg engineering drawing supplied for this product.",
  "",
  "A. GENERAL DIMENSIONS",
  "Overall length: 8,000 mm",
  "Top section: 145 x 90 mm",
  "Bottom section: 290 x 90 mm",
  "Planting depth: 1,500 mm",
  "Nominal above-ground projection: approximately 6,500 mm (derived: 8,000 - 1,500 mm)",
  "Load application point: 600 mm from the top",
  "",
  "B. CONCRETE SPECIFICATIONS",
  "Concrete grade: M-42",
  "Concrete quantity: 0.157 m3",
  "Minimum cube strength at 28 days: 420 kg/cm2",
  "Clear cover: 20 mm",
  "",
  "C. REINFORCEMENT DETAILS",
  "Prestressing wire diameter: 4 mm",
  "Tensioned prestressing wires: 12",
  "Untensioned wires: 2",
  "Prestress applied to each 4 mm wire: 1,760 kg",
  "Ultimate tensile strength for 4 mm wire: 17,500 kg/cm2",
  "GI earth wire: 8 SWG, 1 number",
  "Drawing legend: filled circle / O = tensioned; X = untensioned; + = possible earth wire position.",
  "",
  "D. STRUCTURAL PERFORMANCE",
  "Working load: 200 kg",
  "Ultimate load: 500 kg",
  "Factor of safety shown on drawing: 2.5",
  "Theoretical pole weight: 380 kg",
  "",
  "This specification transcribes the supplied product drawing. Confirm project suitability, approved revisions and commercial details with Clamshell Infrastructure.",
];

function makePdf(lines: string[]) {
  const normalized = lines.flatMap(line => {
    const ascii = line.replace(/[^\x20-\x7E]/g, " ");
    const wrapped: string[] = [];
    let row = "";
    for (const word of ascii.split(/\s+/)) {
      if (!word) continue;
      if (row && `${row} ${word}`.length > 88) {
        wrapped.push(row);
        row = word;
      } else row = row ? `${row} ${word}` : word;
    }
    if (row) wrapped.push(row);
    return wrapped;
  });
  const content = [
    "BT",
    "/F1 10 Tf",
    "50 790 Td",
    "14 TL",
    ...normalized.map((line, index) => `${index ? "T* " : ""}(${line.replace(/([\\()])/g, "\\$1")}) Tj`),
    "ET",
  ].join("\n");
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    `<< /Length ${content.length} >>\nstream\n${content}\nendstream`,
  ];
  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((object, index) => {
    offsets.push(pdf.length);
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });
  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const offset of offsets.slice(1)) pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
  return new Blob([pdf], { type: "application/pdf" });
}

export function PscPoleSpecificationDownload() {
  const [downloading, setDownloading] = useState(false);

  function download() {
    setDownloading(true);
    const url = URL.createObjectURL(makePdf(specificationLines));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "clamshell-8m-200kg-psc-pole-technical-specification.pdf";
    anchor.click();
    window.setTimeout(() => {
      URL.revokeObjectURL(url);
      setDownloading(false);
    }, 1000);
  }

  return <button type="button" onClick={download} disabled={downloading} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#D96B4F] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#C4573B] disabled:opacity-60"><Download className="h-4 w-4" />{downloading ? "Preparing PDF" : "Download product specification PDF"}<FileText className="h-4 w-4" /></button>;
}

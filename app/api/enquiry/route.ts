import { NextResponse } from "next/server";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { createHash } from "node:crypto";

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get("content-type") ?? "";
    let body: Record<string, unknown> = {};
    const uploadedFiles: { originalName: string; storedName: string; size: number; type: string }[] = [];

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      body = Object.fromEntries(formData.entries());
      const customerInputsText = String(body.customerInputs ?? "").trim();
      if (customerInputsText) {
        try {
          body.customerInputs = JSON.parse(customerInputsText);
        } catch {
          body.customerInputs = null;
        }
      }

      const allowedTypes = new Set([
        "application/pdf",
        "image/png",
        "image/jpeg",
        "image/webp",
        "application/acad",
        "application/x-acad",
        "image/vnd.dwg",
      ]);
      const allowedExtensions = /\.(pdf|png|jpe?g|webp|dwg)$/i;

      for (const entry of formData.getAll("attachments")) {
        if (!(entry instanceof File)) continue;
        if (entry.size > 10 * 1024 * 1024) {
          return NextResponse.json(
            { success: false, message: "Each uploaded file must be 10 MB or smaller." },
            { status: 400 },
          );
        }
        if (!allowedExtensions.test(entry.name) || (entry.type && !allowedTypes.has(entry.type))) {
          return NextResponse.json(
            { success: false, message: "Only PDF, PNG, JPG, JPEG, WebP, and DWG files are accepted." },
            { status: 400 },
          );
        }

        const extension = path.extname(entry.name).toLowerCase();
        const storedName = `${createHash("sha256").update(`${entry.name}|${entry.size}|${Date.now()}|${Math.random()}`).digest("hex").slice(0, 20)}${extension}`;
        const directory = path.join(process.cwd(), "data", "enquiries", "uploads");
        await mkdir(directory, { recursive: true });
        await appendFile(path.join(directory, storedName), new Uint8Array(await entry.arrayBuffer()));
        uploadedFiles.push({
          originalName: entry.name,
          storedName,
          size: entry.size,
          type: entry.type || "application/octet-stream",
        });
      }
    } else {
      body = await request.json();
    }

    const name = String(body.name ?? "").trim();
    const company = String(body.company ?? "").trim();
    const email = String(body.email ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const product = String(body.product ?? "").trim();
    const variant = String(body.variant ?? "").trim();
    const quantity = String(body.quantity ?? "").trim();
    const location = String(body.location ?? "").trim();
    const pickupLocation = String(body.pickupLocation ?? "").trim();
    const preferredDate = String(body.preferredDate ?? "").trim();
    const message = String(body.message ?? "").trim();
    const calculatorCategory = String(body.calculatorCategory ?? "").trim();
    const projectName = String(body.projectName ?? body.project ?? "").trim();
    const customerInputs = body.customerInputs && typeof body.customerInputs === "object" ? body.customerInputs : null;
    const calculatedResults = body.calculatedResults && typeof body.calculatedResults === "object" ? body.calculatedResults : null;

    if (!name || !email || !phone || !product) {
      return NextResponse.json(
        { success: false, message: "Name, email, phone, and product are required." },
        { status: 400 },
      );
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { success: false, message: "Enter a valid email address." },
        { status: 400 },
      );
    }
    if (/^Logistics(?:\s|—|-|$)/.test(product)) {
      const quantityValue = Number(quantity);
      if (!pickupLocation || !location || !Number.isInteger(quantityValue) || quantityValue < 1) {
        return NextResponse.json(
          { success: false, message: "Pickup, delivery, and a positive whole-number quantity are required for logistics enquiries." },
          { status: 400 },
        );
      }
      if (preferredDate && !/^\d{4}-\d{2}-\d{2}$/.test(preferredDate)) {
        return NextResponse.json(
          { success: false, message: "Enter a valid preferred delivery date." },
          { status: 400 },
        );
      }
    }

    const record = {
      id: createHash("sha256").update(`${email}|${phone}|${product}|${variant}|${quantity}|${message}`).digest("hex").slice(0, 16),
      createdAt: new Date().toISOString(),
      name,
      company,
      email,
      phone,
      product,
      variant,
      quantity,
      location,
      pickupLocation,
      preferredDate,
      message,
      calculatorCategory,
      projectName,
      customerInputs,
      calculatedResults,
      uploadedFiles,
    };

    const directory = path.join(process.cwd(), "data", "enquiries");
    await mkdir(directory, { recursive: true });
    await appendFile(path.join(directory, "enquiries.jsonl"), `${JSON.stringify(record)}\n`, "utf8");

    return NextResponse.json({
      success: true,
      message: "Your enquiry has been received and stored.",
      enquiryId: record.id,
    });
  } catch (error) {
    console.error("Enquiry submission failed", error);
    return NextResponse.json(
      { success: false, message: "Your enquiry could not be submitted. Please try again." },
      { status: 500 },
    );
  }
}

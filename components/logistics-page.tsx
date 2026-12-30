"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState, type FormEvent } from "react";
import {
  ArrowRight,
  Boxes,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Clock3,
  Copy,
  Download,
  FileCheck2,
  Forklift,
  MapPinned,
  PackageCheck,
  Route,
  ShieldCheck,
  Truck,
  Warehouse,
  type LucideIcon,
} from "lucide-react";

const productCategories = [
  "PSC Poles",
  "AB Cable",
  "Conductor",
  "Enamelled Flat Wire",
  "DPC Strip",
  "Super Enamelled Wire",
  "DPC Wire",
] as const;

type ProductCategory = (typeof productCategories)[number];

const trucks = [
  {
    id: "14ft",
    name: "14 ft Open Cargo Truck",
    category: "Light commercial vehicle",
    length: 4.27,
    width: 2.1,
    payloadKg: 3000,
    image: "/images/logistics/truck-0.webp",
    imageAlt: "Illustrative 14-foot open cargo truck",
    products: "Packaged wire, cable and compact materials",
  },
  {
    id: "19ft",
    name: "19 ft Rigid Cargo Truck",
    category: "Rigid cargo truck",
    length: 5.79,
    width: 2.3,
    payloadKg: 7000,
    image: "/images/logistics/truck-1.webp",
    imageAlt: "Illustrative 19-foot rigid cargo truck",
    products: "Cable drums, conductors and bundled materials",
  },
  {
    id: "32ft",
    name: "32 ft Flatbed Truck",
    category: "Heavy flatbed truck",
    length: 9.75,
    width: 2.45,
    payloadKg: 15000,
    image: "/images/logistics/truck-2.webp",
    imageAlt: "Illustrative 32-foot flatbed truck",
    products: "PSC poles, long products and heavy consignments",
  },
  {
    id: "40ft",
    name: "40 ft Flatbed Trailer",
    category: "Multi-axle flatbed trailer",
    length: 12.19,
    width: 2.5,
    payloadKg: 25000,
    image: "/images/logistics/truck-3.webp",
    imageAlt: "Illustrative 40-foot flatbed trailer truck",
    products: "Long PSC poles and high-volume project materials",
  },
] as const;

type TruckId = (typeof trucks)[number]["id"];

const services: {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  points: string[];
  icon: LucideIcon;
}[] = [
  {
    title: "Heavy Product Transportation",
    description:
      "Plan a shipment around product dimensions, order quantity, route conditions, and the destination site's access requirements.",
    image: "/images/logistics/photo-0.webp",
    imageAlt: "Heavy transport truck carrying concrete poles",
    points: ["Load and vehicle requirement review", "Route and access coordination"],
    icon: Truck,
  },
  {
    title: "Warehousing & Storage",
    description:
      "Discuss staging or storage needs for an order and confirm availability, timing, and handling arrangements for each requirement.",
    image: "/images/logistics/photo-1.webp",
    imageAlt: "Cable drums stored in an industrial warehouse",
    points: ["Material readiness and staging", "Storage availability confirmed per enquiry"],
    icon: Warehouse,
  },
  {
    title: "Loading & Material Handling",
    description:
      "Coordinate loading requirements with the product type, handling method, and site conditions at pickup and delivery.",
    image: "/images/logistics/photo-2.webp",
    imageAlt: "Industrial cable drums staged for material handling",
    points: ["Product-specific handling discussion", "Pickup and site access coordination"],
    icon: Forklift,
  },
  {
    title: "Delivery & Distribution",
    description:
      "Align dispatch details, delivery timing, and handover expectations with the project contact and receiving site.",
    image: "/images/logistics/photo-3.webp",
    imageAlt: "Cargo trucks prepared for industrial distribution",
    points: ["Dispatch and delivery coordination", "Receiving contact and handover details"],
    icon: MapPinned,
  },
];

const productGroups: {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  points: string[];
  enquiries: ProductCategory[];
}[] = [
  {
    eyebrow: "01 / CONCRETE INFRASTRUCTURE",
    title: "PSC Poles Logistics",
    description:
      "Discuss a pole shipment with the length, quantity, pickup and delivery points, and site access details in hand.",
    image: "/images/logistics/photo-2.webp",
    imageAlt: "Warehouse image illustrating PSC pole transport coordination",
    points: [
      "8-metre and 9-metre pole transportation planning",
      "Heavy-load vehicle requirement review",
      "Loading and unloading coordination",
      "Product condition inspection before handover",
    ],
    enquiries: ["PSC Poles"],
  },
  {
    eyebrow: "02 / OVERHEAD LINE MATERIALS",
    title: "AB Cable & Conductor Logistics",
    description:
      "Share cable or conductor packaging, drum dimensions, quantities, and destination requirements for a shipment review.",
    image: "/images/logistics/photo-4.webp",
    imageAlt: "Truck carrying secured cable drums",
    points: [
      "Cable drum transportation planning",
      "Conductor transportation coordination",
      "Warehouse or staging needs discussed",
      "Dispatch and packaging inspection",
    ],
    enquiries: ["AB Cable", "Conductor"],
  },
  {
    eyebrow: "03 / WINDING MATERIALS",
    title: "Winding Wires & Strips Logistics",
    description:
      "Plan handling and transport around the packaging, spool or coil format, quantity, and delivery requirements.",
    image: "/images/logistics/photo-5.webp",
    imageAlt: "Wire and winding material coils stored in a warehouse",
    points: [
      "Protective packaging and spool transportation",
      "Careful handling requirements discussed",
      "Dispatch readiness and packaging review",
    ],
    enquiries: [
      "Enamelled Flat Wire",
      "DPC Strip",
      "Super Enamelled Wire",
      "DPC Wire",
    ],
  },
];

const processSteps: {
  title: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    title: "Order & Planning",
    description:
      "Confirm product, quantity, dimensions, pickup point, delivery point, and preferred timing.",
    icon: ClipboardCheck,
  },
  {
    title: "Vehicle & Route Planning",
    description:
      "Review route conditions, site access, vehicle requirements, and handling constraints.",
    icon: Route,
  },
  {
    title: "Dispatch Readiness",
    description:
      "Coordinate product condition checks, packaging, documentation, and loading readiness.",
    icon: PackageCheck,
  },
  {
    title: "Transportation",
    description:
      "Align dispatch information and shipment communication with the agreed movement plan.",
    icon: Truck,
  },
  {
    title: "Site Delivery & Handover",
    description:
      "Coordinate the receiving contact, delivery acknowledgement, and any handover notes.",
    icon: CheckCircle2,
  },
];

const safetyChecks: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: "Product Condition Inspection",
    description:
      "Discuss a product condition check before dispatch and record visible concerns for follow-up.",
    icon: ShieldCheck,
  },
  {
    title: "Transport Documentation",
    description:
      "Align the shipment information and any order documents needed for the planned movement.",
    icon: FileCheck2,
  },
  {
    title: "Handling Readiness",
    description:
      "Review loading, securing, unloading, and site access requirements for the material.",
    icon: Boxes,
  },
  {
    title: "Delivery Acknowledgement",
    description:
      "Confirm the receiving contact and delivery handover details before the shipment is planned.",
    icon: Check,
  },
];

const faqs = [
  {
    question: "How do I check truck availability?",
    answer:
      "Submit a request with your product, route, and preferred dates. The selected truck is a request preference only; vehicle availability and suitability are confirmed by the team.",
  },
  {
    question: "How is transportation cost calculated?",
    answer:
      "Freight depends on the product, quantity, dimensions or weight, route, handling needs, timing, and transport-provider rates. Share those details in the form so the requirement can be reviewed; this page does not provide an automatic freight quote.",
  },
  {
    question: "Who arranges loading and unloading?",
    answer:
      "Loading and unloading arrangements depend on the shipment and site conditions. Include any equipment, access, or assistance requirements in your enquiry so responsibilities can be discussed before dispatch.",
  },
  {
    question: "How many products fit on a truck?",
    answer:
      "The calculator gives a preliminary weight-based estimate and checks product length against the example deck length. Actual usable capacity depends on verified payload, width, load distribution, packaging, vehicle rules, and route conditions.",
  },
  {
    question: "Can I track a shipment?",
    answer:
      "Shipment updates and communication arrangements can be discussed when the order is reviewed. Tracking availability depends on the confirmed transport arrangement.",
  },
];

type EnquiryForm = {
  name: string;
  company: string;
  email: string;
  phone: string;
  category: ProductCategory | "";
  truckId: TruckId | "";
  quantity: string;
  unit: string;
  weightPerItem: string;
  longestDimension: string;
  pickup: string;
  delivery: string;
  pickupDate: string;
  date: string;
  requirements: string;
};

const emptyForm: EnquiryForm = {
  name: "",
  company: "",
  email: "",
  phone: "",
  category: "",
  truckId: "",
  quantity: "",
  unit: "",
  weightPerItem: "",
  longestDimension: "",
  pickup: "",
  delivery: "",
  pickupDate: "",
  date: "",
  requirements: "",
};

const inputClass =
  "mt-1 w-full rounded-xl border border-[#E3D7C8] bg-white px-3.5 py-2 text-sm text-[#1A1614] outline-none transition placeholder:text-[#785135]/70 focus:border-[#D96B4F] focus:ring-2 focus:ring-[#D96B4F]/20";

export function LogisticsPage() {
  const [formData, setFormData] = useState<EnquiryForm>(emptyForm);
  const [calculatorCategory, setCalculatorCategory] = useState<ProductCategory | "">("");
  const [calculatorQuantity, setCalculatorQuantity] = useState("");
  const [calculatorWeight, setCalculatorWeight] = useState("");
  const [calculatorLength, setCalculatorLength] = useState("");
  const [selectedTruckId, setSelectedTruckId] = useState<TruckId>("14ft");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [copyMessage, setCopyMessage] = useState("");
  const [submissionReference, setSubmissionReference] = useState("");
  const enquirySection = useRef<HTMLElement>(null);
  const submissionInProgress = useRef(false);

  const calculatorResults = useMemo(() => {
    const quantity = Number(calculatorQuantity);
    const weightPerItem = Number(calculatorWeight);
    const productLength = Number(calculatorLength);
    const hasWeightInputs =
      Number.isFinite(quantity) &&
      quantity > 0 &&
      Number.isFinite(weightPerItem) &&
      weightPerItem > 0;

    return trucks.map((truck) => {
      const maxItemsByWeight = hasWeightInputs
        ? Math.floor(truck.payloadKg / weightPerItem)
        : null;
      return {
        truck,
        totalWeightKg: hasWeightInputs ? quantity * weightPerItem : null,
        maxItemsByWeight,
        loads:
          maxItemsByWeight && maxItemsByWeight > 0
            ? Math.ceil(quantity / maxItemsByWeight)
            : null,
        lengthCompatible:
          Number.isFinite(productLength) && productLength > 0
            ? productLength <= truck.length
            : null,
      };
    });
  }, [calculatorLength, calculatorQuantity, calculatorWeight]);
  const formCapacityResults = useMemo(() => {
    const quantity = Number(formData.quantity);
    const weightPerItem = Number(formData.weightPerItem);
    const productLength = Number(formData.longestDimension);
    const hasWeightInputs =
      Number.isInteger(quantity) &&
      quantity > 0 &&
      Number.isFinite(weightPerItem) &&
      weightPerItem > 0;
    return trucks.map((truck) => {
      const maxItemsByWeight = hasWeightInputs
        ? Math.floor(truck.payloadKg / weightPerItem)
        : null;
      return {
        truck: truck.name,
        totalDeclaredCargoWeightKg: hasWeightInputs ? quantity * weightPerItem : null,
        theoreticalMaxItemsByWeight: maxItemsByWeight,
        theoreticalLoads:
          maxItemsByWeight && maxItemsByWeight > 0
            ? Math.ceil(quantity / maxItemsByWeight)
            : null,
        preliminaryLengthCompatibility:
          Number.isFinite(productLength) && productLength > 0
            ? productLength <= truck.length
            : null,
      };
    });
  }, [formData.longestDimension, formData.quantity, formData.weightPerItem]);
  const calculatorReady =
    calculatorCategory !== "" &&
    Number.isInteger(Number(calculatorQuantity)) &&
    Number(calculatorQuantity) > 0 &&
    Number.isFinite(Number(calculatorWeight)) &&
    Number(calculatorWeight) > 0 &&
    Number.isFinite(Number(calculatorLength)) &&
    Number(calculatorLength) > 0;

  const enquirySummary = useMemo(
    () =>
      [
        `Reference: ${submissionReference || "Generated after request submission"}`,
        `Request status: ${submissionReference ? "Received for review — not a truck reservation" : "Draft preview — not submitted and not a truck reservation"}`,
        `Selected truck: ${trucks.find((truck) => truck.id === formData.truckId)?.name || "Not selected"}`,
        `Product category: ${formData.category || "Not selected"}`,
        `Quantity: ${formData.quantity ? `${formData.quantity}${formData.unit ? ` ${formData.unit}` : ""}` : "Not provided"}`,
        `Weight per item: ${formData.weightPerItem ? `${formData.weightPerItem} kg` : "Not provided"}`,
        `Longest product dimension: ${formData.longestDimension ? `${formData.longestDimension} m` : "Not provided"}`,
        `Total declared cargo weight: ${formData.quantity && formData.weightPerItem ? `${(Number(formData.quantity) * Number(formData.weightPerItem)).toLocaleString()} kg` : "Not provided"}`,
        `Pickup location: ${formData.pickup || "Not provided"}`,
        `Delivery location: ${formData.delivery || "Not provided"}`,
        `Pickup date: ${formData.pickupDate || "Not specified"}`,
        `Required delivery date: ${formData.date || "Not specified"}`,
        `Customer: ${formData.name || "Not provided"}${formData.company ? ` · ${formData.company}` : ""}`,
        `Contact: ${formData.phone || "Not provided"} · ${formData.email || "Not provided"}`,
        `Additional requirements: ${formData.requirements || "None provided"}`,
      ].join("\n"),
    [formData, submissionReference],
  );

  function updateFormField<Key extends keyof EnquiryForm>(
    field: Key,
    value: EnquiryForm[Key],
  ) {
    setFormData((current) => ({ ...current, [field]: value }));
    setSubmitMessage("");
    setSubmitError("");
    setSubmissionReference("");
  }

  function startProductEnquiry(category: ProductCategory) {
    updateFormField("category", category);
    enquirySection.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function startTruckRequest(truckId: TruckId) {
    const selectedTruck = trucks.find((truck) => truck.id === truckId);
    if (!selectedTruck) return;
    setSelectedTruckId(truckId);
    setFormData((current) => ({ ...current, truckId }));
    setSubmissionReference("");
    setSubmitMessage("");
    setSubmitError("");
    enquirySection.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function useCalculatorDetails() {
    const selectedTruck = trucks.find((truck) => truck.id === selectedTruckId);
    if (!selectedTruck) return;
    setFormData((current) => ({
      ...current,
      truckId: selectedTruck.id,
      category: calculatorCategory || current.category,
      quantity: calculatorQuantity || current.quantity,
      unit: calculatorQuantity ? "Pieces" : current.unit,
      weightPerItem: calculatorWeight || current.weightPerItem,
      longestDimension: calculatorLength || current.longestDimension,
    }));
    setSubmissionReference("");
    setSubmitMessage("");
    setSubmitError("");
    enquirySection.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function copyEnquirySummary() {
    try {
      await navigator.clipboard.writeText(enquirySummary);
      setCopyMessage("Enquiry summary copied.");
    } catch {
      setCopyMessage("Clipboard access is unavailable. Select the summary text to copy it.");
    }
  }

  function downloadEnquirySummary() {
    const file = new Blob([enquirySummary], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = "clamshell-logistics-request.txt";
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submissionInProgress.current) return;
    submissionInProgress.current = true;
    setSubmitting(true);
    setSubmitMessage("");
    setSubmitError("");

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          company: formData.company,
          email: formData.email,
          phone: formData.phone,
          product: `Logistics — ${formData.category}`,
          quantity: formData.quantity,
          location: formData.delivery,
          pickupLocation: formData.pickup,
          pickupDate: formData.pickupDate,
          preferredDate: formData.date,
          customerInputs: {
            truckType: trucks.find((truck) => truck.id === formData.truckId)?.name || "",
            unit: formData.unit,
            weightPerItemKg: formData.weightPerItem,
            longestProductDimensionM: formData.longestDimension,
          },
          calculatedResults: formCapacityResults,
          message: [
            `Selected truck: ${trucks.find((truck) => truck.id === formData.truckId)?.name || "Not selected"}`,
            `Unit: ${formData.unit}`,
            `Pickup date: ${formData.pickupDate}`,
            `Weight per item: ${formData.weightPerItem || "Not provided"} kg`,
            `Longest product dimension: ${formData.longestDimension || "Not provided"} m`,
            formData.requirements
              ? `Additional requirements: ${formData.requirements}`
              : "",
          ]
            .filter(Boolean)
            .join("\n"),
        }),
      });
      const result: { message?: string; enquiryId?: string } = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Could not submit the logistics enquiry.");
      }
      setSubmissionReference(result.enquiryId || "Received");
      setSubmitMessage(
        result.enquiryId
          ? `Your booking request has been received for review. Reference: ${result.enquiryId}. This is not a truck reservation.`
          : "Your booking request has been received for review. This is not a truck reservation.",
      );
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Could not submit the logistics enquiry. Please try again.",
      );
    } finally {
      submissionInProgress.current = false;
      setSubmitting(false);
    }
  }

  return (
    <main className="w-full overflow-hidden bg-white text-[#1A1614]">
      <section className="relative isolate min-h-[650px] overflow-hidden bg-[#0C1926] text-white lg:min-h-[710px]">
        <Image
          src="/images/logistics/photo-0.webp"
          alt="Illustrative long-load transport scene at an infrastructure site"
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 -z-20 object-cover object-center"
        />
        <div
          className="absolute inset-0 -z-10 bg-gradient-to-r from-[#081522]/95 via-[#0B1928]/80 to-[#0B1928]/35"
          aria-hidden="true"
        />
        <div className="mx-auto flex min-h-[650px] max-w-7xl flex-col justify-between px-4 pb-7 pt-12 sm:px-6 sm:pb-9 sm:pt-16 lg:min-h-[710px] lg:px-8 lg:pt-20">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#F5A184]">
              <span className="h-px w-8 bg-[#F5A184]" aria-hidden="true" />
              Logistics &amp; Distribution
            </p>
            <h1 className="mt-6 text-[clamp(2rem,8vw,3.75rem)] font-extrabold leading-[1.08] tracking-tight sm:leading-[1.12]">
              Moving Infrastructure <span className="text-[#F5A184]">Forward.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-white/80 sm:text-lg sm:leading-8">
              From heavy PSC poles to carefully packed cable and conductor,
              coordinate transportation, handling, and delivery around the
              requirements of your project.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#truck-fleet"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#D96B4F] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#C4573B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Explore Truck Options <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="#logistics-enquiry"
                className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/40 bg-white/5 px-6 py-3 text-sm font-bold text-white transition hover:border-white/70 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Request a Truck
              </Link>
            </div>
          </div>

          <div className="mt-16 grid gap-4 border-t border-white/20 pt-5 sm:grid-cols-3 sm:gap-6 sm:pt-6">
            {[
              { icon: Truck, label: "Transportation" },
              { icon: Forklift, label: "Handling" },
              { icon: MapPinned, label: "Delivery" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-3">
                <Icon className="h-5 w-5 text-[#F5A184]" aria-hidden="true" />
                <span className="text-sm font-semibold text-white/90">{label}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[11px] leading-5 text-white/55">
            Vehicle availability, transport arrangements, and shipment details
            are confirmed after enquiry review.
          </p>
        </div>
      </section>

      <section
        id="logistics-services"
        className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Logistics services"
            title="The details behind a well-planned delivery."
            description="Explore the areas we can discuss for your shipment. Final arrangements depend on product, route, timing, and confirmed availability."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {services.map(({ title, description, image, imageAlt, points, icon: Icon }) => (
              <article
                key={title}
                className="group overflow-hidden rounded-2xl border border-[#DFE5EA] bg-white shadow-[0_8px_32px_rgba(12,25,38,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#D96B4F]/50 hover:shadow-[0_18px_44px_rgba(12,25,38,0.12)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#E8EDF0]">
                  <Image
                    src={image}
                    alt={imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 sm:p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF1EC] text-[#C4573B]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold leading-snug text-[#1A1614]">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#573A29]">{description}</p>
                  <ul className="mt-4 space-y-2 border-t border-[#E8EDF0] pt-4">
                    {points.map((point) => (
                      <li key={point} className="flex gap-2 text-xs leading-5 text-[#4A2D1A]">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D96B4F]" aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="truck-fleet"
        className="scroll-mt-24 bg-[#F3F6F8] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Truck fleet"
            title="A vehicle option for every kind of load."
            description="Compare example deck dimensions and payload figures to help describe your requirement. Choose a truck to carry your preference into the request form."
          />
          <p className="mt-6 rounded-xl border border-[#F2D1C5] bg-[#FFF5F0] px-4 py-3 text-xs leading-5 text-[#77422F]">
            Illustrative specifications only. Fleet availability, actual deck
            dimensions, legal payload, vehicle suitability, and product
            quantities must be verified with the transport operator before
            booking.
          </p>
          <div className="mt-8 grid items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {trucks.map((truck) => {
              const isSelected = selectedTruckId === truck.id;
              return (
                <article
                  key={truck.id}
                  className={`flex h-full flex-col overflow-hidden rounded-2xl border bg-white shadow-[0_8px_32px_rgba(12,25,38,0.05)] transition ${isSelected ? "border-[#D96B4F] ring-2 ring-[#D96B4F]/15" : "border-[#DFE5EA] hover:border-[#D96B4F]/50"}`}
                >
                  <div className="relative aspect-[16/10] bg-[#DDE4E9]">
                    <Image
                      src={truck.image}
                      alt={truck.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                      className="object-contain"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-[#0C1926]/85 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                      Illustrative vehicle
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#C4573B]">
                      {truck.category}
                    </p>
                    <h3 className="mt-2 text-lg font-bold leading-snug text-[#1A1614]">
                      {truck.name}
                    </h3>
                    <dl className="mt-4 grid grid-cols-2 gap-3 border-y border-[#E8EDF0] py-4 text-xs">
                      <div>
                        <dt className="text-[#785135]">Example deck length</dt>
                        <dd className="mt-1 font-bold text-[#1A1614]">{truck.length} m</dd>
                      </div>
                      <div>
                        <dt className="text-[#785135]">Example deck width</dt>
                        <dd className="mt-1 font-bold text-[#1A1614]">{truck.width} m</dd>
                      </div>
                      <div className="col-span-2">
                        <dt className="text-[#785135]">Example payload</dt>
                        <dd className="mt-1 font-bold text-[#1A1614]">
                          {(truck.payloadKg / 1000).toLocaleString()} tonnes
                        </dd>
                      </div>
                    </dl>
                    <p className="mt-4 text-xs leading-5 text-[#573A29]">
                      <span className="font-bold text-[#4A2D1A]">Suitable product examples:</span>{" "}
                      {truck.products}
                    </p>
                    <p className="mt-3 rounded-lg bg-[#FAF7F2] p-3 text-xs leading-5 text-[#573A29]">
                      Example quantity at 100 kg/item:{" "}
                      <span className="font-bold text-[#1A1614]">
                        {Math.floor(truck.payloadKg / 100)} items
                      </span>
                      . This illustration does not account for dimensions or
                      load restrictions.
                    </p>
                    <button
                      type="button"
                      onClick={() => startTruckRequest(truck.id)}
                      aria-label={`Book ${truck.name}`}
                      className="mt-auto inline-flex min-h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#D96B4F] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#C4573B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96B4F] focus-visible:ring-offset-2"
                    >
                      Book Truck <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="capacity-calculator"
        className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Product capacity calculator"
            title="Estimate your load before you enquire."
            description="Enter your product details to compare theoretical weight-based loads and a preliminary length check across the example truck categories."
          />
          <div className="mt-8 rounded-2xl border border-[#DFE5EA] bg-white p-5 shadow-[0_12px_40px_rgba(12,25,38,0.05)] sm:p-7">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <FormField label="Product category" id="calculator-category" required>
                <select
                  id="calculator-category"
                  value={calculatorCategory}
                  onChange={(event) =>
                    setCalculatorCategory(event.target.value as ProductCategory | "")
                  }
                  className={inputClass}
                >
                  <option value="">Select a product</option>
                  {productCategories.map((category) => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </FormField>
              <FormField label="Required product quantity" id="calculator-quantity" required>
                <input
                  id="calculator-quantity"
                  type="number"
                  min="1"
                  step="1"
                  value={calculatorQuantity}
                  onChange={(event) => setCalculatorQuantity(event.target.value)}
                  className={inputClass}
                  placeholder="e.g. 100"
                />
              </FormField>
              <FormField label="Packaged weight per item (kg)" id="calculator-weight" required>
                <input
                  id="calculator-weight"
                  type="number"
                  min="0.01"
                  step="any"
                  value={calculatorWeight}
                  onChange={(event) => setCalculatorWeight(event.target.value)}
                  className={inputClass}
                  placeholder="e.g. 25"
                />
              </FormField>
              <FormField label="Longest product dimension (m)" id="calculator-length" required>
                <input
                  id="calculator-length"
                  type="number"
                  min="0.01"
                  step="any"
                  value={calculatorLength}
                  onChange={(event) => setCalculatorLength(event.target.value)}
                  className={inputClass}
                  placeholder="e.g. 8"
                />
              </FormField>
            </div>
            <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {calculatorResults.map((result) => {
                const { truck } = result;
                const isSelected = selectedTruckId === truck.id;
                return (
                  <article
                    key={truck.id}
                    className={`rounded-xl border p-4 ${isSelected ? "border-[#D96B4F] bg-[#FFF8F5]" : "border-[#DFE5EA] bg-[#FAFBFC]"}`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-sm font-bold leading-5 text-[#1A1614]">{truck.name}</h3>
                      <span className="shrink-0 rounded-md bg-[#FAF7F2] px-2 py-1 text-[10px] font-bold text-[#4A2D1A]">
                        {(truck.payloadKg / 1000).toLocaleString()} t*
                      </span>
                    </div>
                    <dl className="mt-4 space-y-3 text-xs">
                      <MetricRow
                        label="Total declared cargo weight"
                        value={result.totalWeightKg === null ? "Enter quantity and weight" : `${result.totalWeightKg.toLocaleString()} kg`}
                      />
                      <MetricRow
                        label="Weight-based theoretical maximum"
                        value={result.maxItemsByWeight === null ? "—" : `${result.maxItemsByWeight.toLocaleString()} items/load`}
                      />
                      <MetricRow
                        label="Theoretical number of loads"
                        value={result.loads === null ? "—" : `${result.loads} load${result.loads === 1 ? "" : "s"}`}
                      />
                      <MetricRow
                        label="Product length compatibility"
                        value={
                          result.lengthCompatible === null
                            ? "Enter product length"
                            : result.lengthCompatible
                              ? `Preliminary fit (${truck.length} m deck)`
                              : `Longer than example deck (${truck.length} m)`
                        }
                      />
                    </dl>
                    <p className="mt-4 rounded-lg border border-[#F2D1C5] bg-white p-3 text-[11px] leading-5 text-[#77422F]">
                      Operator review required: verify actual vehicle limits,
                      deck width, load distribution, packaging, route, and
                      legal restrictions. This is not a certified capacity.
                    </p>
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedTruckId(truck.id)}
                      className={`mt-4 inline-flex min-h-10 w-full items-center justify-center rounded-lg border px-3 py-2 text-xs font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1614] ${isSelected ? "border-[#D96B4F] bg-[#D96B4F] text-white" : "border-[#E3D7C8] bg-white text-[#4A2D1A] hover:border-[#D96B4F]"}`}
                    >
                      {isSelected ? "Selected for request" : "Select this truck"}
                    </button>
                  </article>
                );
              })}
            </div>
            <p className="mt-5 text-xs leading-5 text-[#6E635D]">
              *All displayed payload and deck values are illustrative examples
              only. Theoretical item counts use payload ÷ packaged item weight
              and do not represent certified or guaranteed loading capacity.
            </p>
            <button
              type="button"
              disabled={!calculatorReady}
              onClick={useCalculatorDetails}
              className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#0C1926] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#193149] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96B4F] disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
            >
              Use Details in Booking Request <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            {!calculatorReady && (
              <p className="mt-2 text-xs text-[#785135]">
                Enter a product, whole-number quantity, item weight, and product
                length to transfer these details.
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="bg-[#0C1926] px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Product-specific logistics"
            title="Handling that starts with the material."
            description="Product dimensions, packaging, quantity, and delivery conditions inform every shipment discussion."
            dark
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {productGroups.map((group) => (
              <article
                key={group.title}
                className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] transition duration-300 hover:border-white/25 hover:bg-white/[0.07]"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#142638]">
                  <Image
                    src={group.image}
                    alt={group.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C1926]/75 to-transparent" aria-hidden="true" />
                  <span className="absolute bottom-4 left-5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#F5A184]">
                    {group.eyebrow}
                  </span>
                </div>
                <div className="p-5 sm:p-6">
                  <h3 className="text-xl font-bold text-white">{group.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-white/65">{group.description}</p>
                  <ul className="mt-5 space-y-3">
                    {group.points.map((point) => (
                      <li key={point} className="flex gap-2.5 text-sm leading-5 text-white/80">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F5A184]" aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                    {group.enquiries.map((category) => (
                      <button
                        key={category}
                        type="button"
                        onClick={() => startProductEnquiry(category)}
                        className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#D96B4F] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-[#C4573B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      >
                        Enquire: {category} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="The logistics process"
            title="Five steps from order to handover."
            description="A clear coordination path helps surface product, route, handling, and delivery requirements early."
          />
          <ol className="relative mt-12 flex flex-col gap-8 before:absolute before:bottom-6 before:left-5 before:top-6 before:w-px before:bg-[#D8E0E6] lg:grid lg:grid-cols-5 lg:gap-5 lg:before:bottom-auto lg:before:left-[10%] lg:before:right-[10%] lg:before:top-6 lg:before:h-px lg:before:w-auto">
            {processSteps.map(({ title, description, icon: Icon }, index) => (
              <li key={title} className="relative flex gap-4 lg:block">
                <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#F0C2B4] bg-white text-[#C4573B] shadow-[0_0_0_6px_white] lg:mb-6">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="pb-1 lg:pr-2">
                  <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#C4573B]">
                    Step {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-1 text-base font-bold leading-snug text-[#1A1614]">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#573A29]">{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-[#F3F6F8] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-9 lg:grid-cols-2 lg:gap-14">
          <figure className="relative min-h-[320px] overflow-hidden rounded-2xl bg-[#D9E1E7] sm:min-h-[430px]">
            <Image
              src="/images/logistics/photo-1.webp"
              alt="Cable drums stored in an industrial warehouse"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0C1926]/60 via-transparent to-transparent" aria-hidden="true" />
            <figcaption className="absolute bottom-4 left-5 right-5 text-xs leading-5 text-white/85">
              Illustrative facility image; specific facilities and arrangements
              are confirmed for each shipment.
            </figcaption>
          </figure>
          <div>
            <SectionHeading
              eyebrow="Safety & quality"
              title="A considered handover at every stage."
              description="Plan around the checks and coordination that help keep product requirements visible from dispatch to delivery."
            />
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {safetyChecks.map(({ title, description, icon: Icon }) => (
                <li key={title} className="rounded-xl border border-[#DDE4E9] bg-white p-4">
                  <Icon className="h-5 w-5 text-[#C4573B]" aria-hidden="true" />
                  <h3 className="mt-3 text-sm font-bold text-[#1A1614]">{title}</h3>
                  <p className="mt-1.5 text-xs leading-5 text-[#573A29]">{description}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section
        id="logistics-enquiry"
        ref={enquirySection}
        className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Truck booking request"
            title="Plan your shipment with our team."
            description="Send your vehicle preference, cargo details, pickup and delivery requirements, and contact information for review. Submitting this form requests a booking; it does not reserve a truck."
          />
          <div className="mt-9 grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
            <form
              id="booking"
              onSubmit={submitEnquiry}
              className="rounded-2xl border border-[#E3D7C8] bg-white p-4 shadow-[0_12px_40px_rgba(26,22,20,0.06)] sm:p-5"
            >
              <div className="space-y-4">
                <fieldset>
                  <legend className="text-base font-bold text-[#1A1614]">Vehicle &amp; cargo details</legend>
                  <div className="mt-2 grid gap-x-4 gap-y-2 sm:grid-cols-2">
                    <FormField label="Truck type" id="logistics-truck" required>
                      <select
                        id="logistics-truck"
                        name="truck"
                        required
                        value={formData.truckId}
                        onChange={(event) =>
                          updateFormField("truckId", event.target.value as TruckId | "")
                        }
                        className={inputClass}
                      >
                        <option value="">Select a truck</option>
                        {trucks.map((truck) => (
                          <option key={truck.id} value={truck.id}>{truck.name}</option>
                        ))}
                      </select>
                    </FormField>
                    <FormField label="Product category" id="logistics-category" required>
                      <select
                        id="logistics-category"
                        name="category"
                        required
                        value={formData.category}
                        onChange={(event) =>
                          updateFormField("category", event.target.value as ProductCategory | "")
                        }
                        className={inputClass}
                      >
                        <option value="">Select a product</option>
                        {productCategories.map((category) => (
                          <option key={category} value={category}>{category}</option>
                        ))}
                      </select>
                    </FormField>
                    <FormField label="Product quantity" id="logistics-quantity" required>
                      <input
                        id="logistics-quantity"
                        name="quantity"
                        type="number"
                        min="1"
                        step="1"
                        required
                        value={formData.quantity}
                        onChange={(event) => updateFormField("quantity", event.target.value)}
                        className={inputClass}
                      />
                    </FormField>
                    <FormField label="Unit" id="logistics-unit" required>
                      <select
                        id="logistics-unit"
                        name="unit"
                        required
                        value={formData.unit}
                        onChange={(event) => updateFormField("unit", event.target.value)}
                        className={inputClass}
                      >
                        <option value="">Select a unit</option>
                        {["Pieces", "Drums", "Coils", "Bundles", "Other"].map((unit) => (
                          <option key={unit} value={unit}>{unit}</option>
                        ))}
                      </select>
                    </FormField>
                    <FormField label="Packaged weight per item (kg)" id="logistics-weight">
                      <input
                        id="logistics-weight"
                        name="weightPerItem"
                        type="number"
                        min="0.01"
                        step="any"
                        value={formData.weightPerItem}
                        onChange={(event) => updateFormField("weightPerItem", event.target.value)}
                        className={inputClass}
                      />
                    </FormField>
                    <FormField label="Longest product dimension (m)" id="logistics-dimension">
                      <input
                        id="logistics-dimension"
                        name="longestDimension"
                        type="number"
                        min="0.01"
                        step="any"
                        value={formData.longestDimension}
                        onChange={(event) => updateFormField("longestDimension", event.target.value)}
                        className={inputClass}
                      />
                    </FormField>
                    <FormField label="Total cargo weight (kg)" id="logistics-total-weight">
                      <input
                        id="logistics-total-weight"
                        readOnly
                        value={
                          formData.quantity && formData.weightPerItem
                            ? (Number(formData.quantity) * Number(formData.weightPerItem)).toLocaleString()
                            : ""
                        }
                        placeholder="Calculated from quantity × item weight"
                        className={`${inputClass} bg-[#F5F7F8]`}
                      />
                    </FormField>
                    <div className="rounded-xl border border-[#E3D7C8] bg-[#FAF7F2] p-2.5 sm:mt-1">
                      <p className="text-xs font-bold text-[#4A2D1A]">Indicative capacity summary</p>
                      <p className="mt-2 text-xs leading-5 text-[#573A29]">
                        {(() => {
                          const truck = trucks.find((item) => item.id === formData.truckId);
                          if (!truck) return "Select a truck and enter cargo details for a preliminary review.";
                          const weight = Number(formData.quantity) * Number(formData.weightPerItem);
                          const quantityFits =
                            Number.isFinite(weight) &&
                            weight > 0 &&
                            Number(formData.weightPerItem) > 0 &&
                            Math.floor(truck.payloadKg / Number(formData.weightPerItem)) >= Number(formData.quantity);
                          const lengthFits =
                            !formData.longestDimension ||
                            Number(formData.longestDimension) <= truck.length;
                          return `${truck.name}: ${Number.isFinite(weight) && weight > 0 ? `${weight.toLocaleString()} kg declared` : "cargo weight not provided"}; ${quantityFits ? "within illustrative payload by weight" : "payload needs operator review"}; ${lengthFits ? "preliminary length check fits" : "product exceeds example deck length"}. Not certified.`;
                        })()}
                      </p>
                    </div>
                  </div>
                </fieldset>

                <fieldset className="border-t border-[#E3D7C8] pt-3">
                  <legend className="text-base font-bold text-[#1A1614]">Pickup &amp; delivery details</legend>
                  <div className="mt-2 grid gap-x-4 gap-y-2 sm:grid-cols-2">
                    <FormField label="Pickup location" id="logistics-pickup" required>
                      <input
                        id="logistics-pickup"
                        name="pickup"
                        required
                        maxLength={200}
                        value={formData.pickup}
                        onChange={(event) => updateFormField("pickup", event.target.value)}
                        className={inputClass}
                      />
                    </FormField>
                    <FormField label="Delivery location" id="logistics-delivery" required>
                      <input
                        id="logistics-delivery"
                        name="delivery"
                        required
                        maxLength={200}
                        value={formData.delivery}
                        onChange={(event) => updateFormField("delivery", event.target.value)}
                        className={inputClass}
                      />
                    </FormField>
                    <FormField label="Pickup date" id="logistics-pickup-date" required>
                      <input
                        id="logistics-pickup-date"
                        name="pickupDate"
                        type="date"
                        required
                        value={formData.pickupDate}
                        onChange={(event) => updateFormField("pickupDate", event.target.value)}
                        className={inputClass}
                      />
                    </FormField>
                    <FormField label="Required delivery date" id="logistics-date" required>
                      <input
                        id="logistics-date"
                        name="date"
                        type="date"
                        required
                        min={formData.pickupDate || undefined}
                        value={formData.date}
                        onChange={(event) => updateFormField("date", event.target.value)}
                        className={inputClass}
                      />
                    </FormField>
                    <FormField
                      label="Additional handling requirements"
                      id="logistics-requirements"
                      className="sm:col-span-2"
                    >
                      <textarea
                        id="logistics-requirements"
                        name="requirements"
                        rows={3}
                        maxLength={3000}
                        placeholder="Handling, access, packaging, or scheduling notes"
                        value={formData.requirements}
                        onChange={(event) => updateFormField("requirements", event.target.value)}
                        className={`${inputClass} resize-y`}
                      />
                    </FormField>
                  </div>
                </fieldset>

                <fieldset className="border-t border-[#E3D7C8] pt-3">
                  <legend className="text-base font-bold text-[#1A1614]">Customer details</legend>
                  <div className="mt-2 grid gap-x-4 gap-y-2 sm:grid-cols-2">
                    <FormField label="Full name" id="logistics-name" required>
                      <input
                        id="logistics-name"
                        name="name"
                        autoComplete="name"
                        required
                        maxLength={120}
                        value={formData.name}
                        onChange={(event) => updateFormField("name", event.target.value)}
                        className={inputClass}
                      />
                    </FormField>
                    <FormField label="Company name" id="logistics-company">
                      <input
                        id="logistics-company"
                        name="company"
                        autoComplete="organization"
                        maxLength={160}
                        value={formData.company}
                        onChange={(event) => updateFormField("company", event.target.value)}
                        className={inputClass}
                      />
                    </FormField>
                    <FormField label="Mobile number" id="logistics-phone" required>
                      <input
                        id="logistics-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        required
                        minLength={7}
                        maxLength={40}
                        pattern="\+?[0-9 ]{7,18}"
                        title="Enter a valid phone number."
                        value={formData.phone}
                        onChange={(event) => updateFormField("phone", event.target.value)}
                        className={inputClass}
                      />
                    </FormField>
                    <FormField label="Email address" id="logistics-email" required>
                      <input
                        id="logistics-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        maxLength={254}
                        value={formData.email}
                        onChange={(event) => updateFormField("email", event.target.value)}
                        className={inputClass}
                      />
                    </FormField>
                  </div>
                </fieldset>
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#D96B4F] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#C4573B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1614] disabled:cursor-wait disabled:opacity-65"
              >
                {submitting ? "Sending request…" : "Submit Booking Request"}
                {!submitting && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
              </button>
              {submitMessage && (
                <p
                  role="status"
                  className="mt-4 rounded-xl border border-[#F5D7CD] bg-[#FEF4F0] p-4 text-sm font-semibold text-[#983B23]"
                >
                  <CheckCircle2 className="mr-2 inline h-4 w-4" aria-hidden="true" />
                  {submitMessage}
                </p>
              )}
              {submitError && (
                <p
                  role="alert"
                  className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-800"
                >
                  {submitError}
                </p>
              )}
            </form>

            <aside className="h-fit rounded-2xl bg-[#0C1926] p-5 text-white sm:p-6 lg:sticky lg:top-28">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-[#F5A184]">
                  <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#F5A184]">
                    Booking request
                  </p>
                    <h3 className="mt-0.5 text-lg font-bold">Request summary</h3>
                </div>
              </div>
              <p className="mt-4 text-xs leading-5 text-white/60">
                This preview updates as you fill in the form. Submission sends
                a booking request for review; it does not confirm a reservation.
              </p>
              <textarea
                aria-label="Copyable enquiry summary"
                readOnly
                value={enquirySummary}
                rows={13}
                className="mt-4 w-full resize-none rounded-xl border border-white/10 bg-white/[0.06] p-4 text-xs leading-6 text-white/85 outline-none focus-visible:ring-2 focus-visible:ring-[#F5A184]"
              />
              <button
                type="button"
                onClick={copyEnquirySummary}
                className="mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-white/20 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Copy className="h-4 w-4" aria-hidden="true" /> Copy summary
              </button>
              <button
                type="button"
                onClick={downloadEnquirySummary}
                className="mt-2 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-white/20 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Download className="h-4 w-4" aria-hidden="true" /> Download summary
              </button>
              {copyMessage && (
                <p role="status" className="mt-2 text-center text-xs text-white/70">
                  {copyMessage}
                </p>
              )}
              <div className="mt-5 flex items-start gap-2 border-t border-white/10 pt-4 text-xs leading-5 text-white/55">
                <Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-[#F5A184]" aria-hidden="true" />
                Dates, availability, pricing, and transport arrangements are
                confirmed after review.
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="bg-[#F3F6F8] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-4xl">
          <SectionHeading
            eyebrow="Frequently asked questions"
            title="Logistics, clarified."
            description="A few helpful details before you plan your shipment."
          />
          <div className="mt-8 space-y-3">
            {faqs.map(({ question, answer }, index) => {
              const isOpen = openFaq === index;
              const panelId = `logistics-faq-answer-${index}`;
              return (
                <article
                  key={question}
                  className="overflow-hidden rounded-xl border border-[#DDE4E9] bg-white"
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="flex min-h-16 w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-[#1A1614] transition hover:bg-[#FAF7F2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D96B4F]"
                    >
                      <span className="flex items-center gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FFF1EC] text-[#C4573B]">
                          <CalendarDays className="h-4 w-4" aria-hidden="true" />
                        </span>
                        {question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#C4573B] transition-transform ${isOpen ? "rotate-180" : ""}`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  {isOpen && (
                    <div
                      id={panelId}
                      className="border-t border-[#E3D7C8] px-5 py-4 pl-16 text-sm leading-6 text-[#573A29]"
                    >
                      {answer}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#0C1926] p-5 text-white sm:flex-row sm:items-center sm:p-6">
            <div>
              <h3 className="text-lg font-bold">Ready to plan your shipment?</h3>
              <p className="mt-1 text-sm text-white/65">
                Send your requirements to start a conversation.
              </p>
            </div>
            <Link
              href="#logistics-enquiry"
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#D96B4F] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#C4573B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Plan a shipment <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  description: string;
  dark?: boolean;
}) {
  return (
    <div className="max-w-3xl">
      <p className={`inline-flex items-center rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] ${dark ? "bg-white/10 text-[#F5A184]" : "bg-[#FEF4F0] text-[#D96B4F]"}`}>
        {eyebrow}
      </p>
      <h2 className={`mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl md:text-5xl ${dark ? "text-white" : "text-[#1A1614]"}`}>
        {title}
      </h2>
      <p className={`mt-4 text-base leading-relaxed sm:text-lg ${dark ? "text-[#EDE3D7]" : "text-[#573A29]"}`}>
        {description}
      </p>
    </div>
  );
}

function FormField({
  label,
  id,
  required = false,
  className = "",
  children,
}: {
  label: string;
  id: string;
  required?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-xs font-bold text-[#4A2D1A]">
        {label}
        {required && <span className="ml-1 text-[#C4573B]" aria-hidden="true">*</span>}
      </label>
      {children}
    </div>
  );
}

function MetricRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-3 border-b border-[#E8EDF0] pb-2 last:border-0 last:pb-0">
      <dt className="text-[#785135]">{label}</dt>
      <dd className="text-right font-semibold text-[#4A2D1A]">{value}</dd>
    </div>
  );
}

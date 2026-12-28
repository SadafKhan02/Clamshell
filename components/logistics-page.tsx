"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState, type FormEvent } from "react";
import { WhatsAppShareButton, WHATSAPP_NUMBER } from "@/components/whatsapp-share-button";
import {
  ArrowRight,
  Boxes,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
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
    lengthFt: 14,
    heightFt: 8,
    length: 4.27,
    width: 2.1,
    payloadKg: 3000,
    volumeCuFt: 1050,
    ratePerKm: "₹23–57",
    bestFor: "Compact cargo, wire and cable",
    image: "/image8.webp",
    imageAlt: "Actual flatbed truck loaded with long precast concrete products",
    products: "Packaged wire, cable and compact materials",
  },
  {
    id: "19ft",
    name: "19 ft Rigid Cargo Truck",
    category: "Rigid cargo truck",
    lengthFt: 19,
    heightFt: 8,
    length: 5.79,
    width: 2.3,
    payloadKg: 7000,
    volumeCuFt: 1155,
    ratePerKm: "₹22–65",
    bestFor: "Cable drums and bundled materials",
    image: "/image2.webp",
    imageAlt: "Actual truck dispatching precast concrete poles at night",
    products: "Cable drums, conductors and bundled materials",
  },
  {
    id: "32ft",
    name: "32 ft Flatbed Truck",
    category: "Heavy flatbed truck",
    lengthFt: 32,
    heightFt: 9,
    length: 9.75,
    width: 2.45,
    payloadKg: 15000,
    volumeCuFt: 2048,
    ratePerKm: "₹34–41",
    bestFor: "Heavy goods and construction materials",
    image: "/image3.webp",
    imageAlt: "Actual truck and crane activity during concrete product dispatch",
    products: "PSC poles, long products and heavy consignments",
  },
  {
    id: "40ft",
    name: "40 ft Flatbed Trailer",
    category: "Multi-axle flatbed trailer",
    lengthFt: 40,
    heightFt: 9,
    length: 12.19,
    width: 2.5,
    payloadKg: 25000,
    volumeCuFt: 2048,
    ratePerKm: "₹45–85",
    bestFor: "PSC poles and high-volume consignments",
    image: "/image15.webp",
    imageAlt: "Actual night loading of long precast concrete products onto a flatbed",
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
    image: "/image9.webp",
    imageAlt: "Crane handling and loading long concrete products",
    points: ["Load and vehicle requirement review", "Route and access coordination"],
    icon: Truck,
  },
  {
    title: "Warehousing & Storage",
    description:
      "Discuss staging or storage needs for an order and confirm availability, timing, and handling arrangements for each requirement.",
    image: "/image3.webp",
    imageAlt: "Actual industrial product dispatch and handling yard",
    points: ["Material readiness and staging", "Storage availability confirmed per enquiry"],
    icon: Warehouse,
  },
  {
    title: "Loading & Material Handling",
    description:
      "Coordinate loading requirements with the product type, handling method, and site conditions at pickup and delivery.",
    image: "/image16.webp",
    imageAlt: "Actual crane and workers handling long precast concrete products",
    points: ["Product-specific handling discussion", "Pickup and site access coordination"],
    icon: Forklift,
  },
  {
    title: "Delivery & Distribution",
    description:
      "Align dispatch details, delivery timing, and handover expectations with the project contact and receiving site.",
    image: "/image2.webp",
    imageAlt: "Actual flatbed truck ready for precast concrete product dispatch",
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
    image: "/image8.webp",
    imageAlt: "Actual finished concrete poles secured for transport",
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
    image: "/image15.webp",
    imageAlt: "Actual nighttime handling and loading of long industrial products",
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
    image: "/image4.webp",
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
  const [whatsappMessage, setWhatsappMessage] = useState("");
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

  function updateFormField<Key extends keyof EnquiryForm>(
    field: Key,
    value: EnquiryForm[Key],
  ) {
    setFormData((current) => ({ ...current, [field]: value }));
    setSubmitMessage("");
    setSubmitError("");
    setWhatsappMessage("");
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
    setSubmitMessage("");
    setSubmitError("");
    setWhatsappMessage("");
    enquirySection.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submissionInProgress.current) return;
    submissionInProgress.current = true;
    setSubmitting(true);
    setSubmitMessage("");
    setSubmitError("");
    setWhatsappMessage("");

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
      const selectedTruck = trucks.find((truck) => truck.id === formData.truckId);
      const totalWeight =
        formData.quantity && formData.weightPerItem
          ? (Number(formData.quantity) * Number(formData.weightPerItem)).toLocaleString("en-IN")
          : "Not provided";
      const message = [
        "*Clamshell Infrastructure - Logistics Booking Request*",
        "",
        `*Reference:* ${result.enquiryId || "Received"}`,
        `*Truck:* ${selectedTruck?.name || "Not selected"}`,
        `*Product:* ${formData.category || "Not selected"}`,
        `*Quantity:* ${formData.quantity ? `${formData.quantity} ${formData.unit}` : "Not provided"}`,
        `*Weight per item:* ${formData.weightPerItem ? `${formData.weightPerItem} kg` : "Not provided"}`,
        `*Longest dimension:* ${formData.longestDimension ? `${formData.longestDimension} m` : "Not provided"}`,
        `*Total cargo weight:* ${totalWeight}${totalWeight !== "Not provided" ? " kg" : ""}`,
        "",
        `*Pickup location:* ${formData.pickup}`,
        `*Delivery location:* ${formData.delivery}`,
        `*Pickup date:* ${formData.pickupDate}`,
        `*Required delivery date:* ${formData.date}`,
        `*Handling requirements:* ${formData.requirements || "None provided"}`,
        "",
        `*Customer:* ${formData.name}${formData.company ? ` (${formData.company})` : ""}`,
        `*Mobile:* ${formData.phone}`,
        `*Email:* ${formData.email}`,
        "",
        "_This request is for review and does not confirm a truck reservation._",
      ].join("\n");
      setWhatsappMessage(message);
      window.open(
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
        "_blank",
        "noopener,noreferrer",
      );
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
      <section className="relative isolate min-h-[650px] overflow-hidden bg-[#1A1614] text-white lg:min-h-[710px]">
        <Image
          src="/image9.webp"
          alt="Actual crane-assisted handling of long precast concrete products"
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 -z-20 object-cover object-center"
        />
        <div
          className="absolute inset-0 -z-10 bg-[linear-gradient(110deg,rgba(20,15,13,0.68)_0%,rgba(38,25,20,0.48)_48%,rgba(19,24,31,0.38)_100%),linear-gradient(0deg,rgba(14,14,16,0.24),transparent_65%)]"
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
        id="truck-fleet"
        className="scroll-mt-24 bg-[#F3F6F8] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Truck fleet"
            title="A vehicle option for every kind of load."
            description="Compare example deck dimensions and payload figures to help describe your requirement. Choose a truck to carry your preference into the request form."
          />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {trucks.map((truck) => {
              const isSelected = selectedTruckId === truck.id;
              return (
                <article
                  key={truck.id}
                  className={`flex min-h-full flex-col overflow-hidden rounded-2xl border bg-white shadow-[0_8px_32px_rgba(12,25,38,0.05)] transition ${isSelected ? "border-[#D96B4F] ring-2 ring-[#D96B4F]/15" : "border-[#DFE5EA] hover:border-[#D96B4F]/50"}`}
                >
                  <div className="relative aspect-[16/10] bg-[#F3F6F8]">
                    <Image
                      src={truck.image}
                      alt={truck.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                      className="object-contain"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#C4573B]">
                      {truck.category}
                    </p>
                    <h3 className="mt-2 min-h-12 text-lg font-bold leading-snug text-[#1A1614]">
                      {truck.name}
                    </h3>
                    <dl className="mt-4 space-y-3 text-xs">
                      <div>
                        <dt className="font-bold uppercase tracking-[0.12em] text-[#785135]/70">Dimensions</dt>
                        <dd className="mt-1 font-bold text-[#1A1614]">
                          {truck.lengthFt} × 8 × {truck.heightFt} ft
                        </dd>
                      </div>
                      <div>
                        <dt className="font-bold uppercase tracking-[0.12em] text-[#785135]/70">Payload</dt>
                        <dd className="mt-1 font-bold text-[#1A1614]">
                          Up to {(truck.payloadKg / 1000).toLocaleString()} tonnes
                        </dd>
                      </div>
                      <div>
                        <dt className="font-bold uppercase tracking-[0.12em] text-[#785135]/70">Volume</dt>
                        <dd className="mt-1 font-bold text-[#1A1614]">
                          ~{truck.volumeCuFt.toLocaleString()} cu ft
                        </dd>
                      </div>
                      <div>
                        <dt className="font-bold uppercase tracking-[0.12em] text-[#785135]/70">Rate per km</dt>
                        <dd className="mt-1 font-bold text-[#C4573B]">
                          {truck.ratePerKm}
                          <span className="font-normal text-[#785135]/70"> / km</span>
                        </dd>
                      </div>
                      <div>
                        <dt className="font-bold uppercase tracking-[0.12em] text-[#785135]/70">Best for</dt>
                        <dd className="mt-1 font-bold leading-5 text-[#1A1614]">{truck.bestFor}</dd>
                      </div>
                    </dl>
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
              src="/image3.webp"
              alt="Actual industrial truck dispatch and material handling"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0C1926]/60 via-transparent to-transparent" aria-hidden="true" />
            <figcaption className="absolute bottom-4 left-5 right-5 text-xs leading-5 text-white/85">
              Actual manufacturing and dispatch activity; shipment arrangements
              are confirmed for each order.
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
          <div className="mx-auto mt-9 max-w-3xl">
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
              {whatsappMessage && (
                <div className="mt-3">
                  <WhatsAppShareButton message={whatsappMessage} />
                </div>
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

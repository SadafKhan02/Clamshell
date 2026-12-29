import type { Metadata } from "next";
import { AcsrCatalogue } from "@/components/acsr-catalogue";

export const metadata: Metadata = {
  title: "ACSR Conductors Manufacturer in India | Clamshell Infrastructure",
  description:
    "Explore Clamshell Infrastructure's ACSR conductors including Mole, Squirrel, Weasel, Rabbit, Raccoon and Dog. View conductor construction, technical specifications and product information.",
  alternates: {
    canonical: "https://clamshell-blue.vercel.app/product/conductor",
  },
  openGraph: {
    title: "ACSR Conductors | Clamshell Infrastructure",
    description:
      "ACSR conductor solutions for overhead electrical infrastructure.",
    url: "https://clamshell-blue.vercel.app/product/conductor",
    type: "website",
  },
};

export default function ConductorPage() {
  return <AcsrCatalogue />;
}

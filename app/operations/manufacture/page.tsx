import type { Metadata } from "next";
import { ManufacturingPage } from "@/components/manufacturing-page";

export const metadata: Metadata = {
  title: "Manufacturing | Clamshell Infrastructure",
  description:
    "Explore Clamshell Infrastructure's PSC pole manufacturing and proposed wire and cable product workflows.",
};

export default function ManufacturePage() {
  return <ManufacturingPage />;
}

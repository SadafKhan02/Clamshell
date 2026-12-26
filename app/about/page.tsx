import type { Metadata } from "next";
import { AboutPage } from "@/components/about-page";

export const metadata: Metadata = {
  title: "About Us | Clamshell Infrastructure",
  description:
    "Discover Clamshell Infrastructure's company overview, history, mission and vision.",
};

export default function Page() {
  return <AboutPage />;
}

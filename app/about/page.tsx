import type { Metadata } from "next";
import { AboutPage } from "@/components/about-page";

export const metadata: Metadata = {
  title: "About Us | Clamshell Infrastructure",
  description:
    "Learn about Clamshell Infrastructure, its PSC pole manufacturing focus, product portfolio, process and commitment to quality.",
};

export default function Page() {
  return <AboutPage />;
}

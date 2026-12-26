import type { Metadata } from "next";
import { QualityPage } from "@/components/quality-page";

export const metadata: Metadata = {
  title: "Quality & Testing | Clamshell Infrastructure",
  description:
    "Industrial quality, inspection and testing information for Clamshell infrastructure products.",
};

export default function Page() {
  return <QualityPage />;
}
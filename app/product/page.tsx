import type { Metadata } from "next";
import { ProductFamiliesPage } from "@/components/product-family-page";

export const metadata: Metadata = {
  title: "Industrial Products | PSC Poles, Rail Poles & Wire Products – Clamshell Infrastructure",
  description:
    "Explore Clamshell Infrastructure's product portfolio, including PSC poles, rail poles, and proposed wire and cable product categories for infrastructure and electrical applications.",
};

export default function ProductIndexPage() {
  return <ProductFamiliesPage />;
}

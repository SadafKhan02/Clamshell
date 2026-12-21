import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import React from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Clamshell Infrastructure Private Limited | SHAPE PERFECT | PSC Poles & Precast Solutions",
  description:
    "Clamshell Infrastructure Private Limited manufactures PSC Poles and is planning a wire and cable manufacturing expansion.",
  keywords: [
    "Clamshell Infrastructure",
    "PSC Poles",
    "Rail Poles",
    "Wire and Cable",
    "Power Distribution Infrastructure",
  ],
  icons: {
    icon: "/logo.jpg",
    apple: "/logo.jpg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${montserrat.variable} scroll-smooth`}>
      <head>
        <link rel="icon" href="/logo.jpg" />
      </head>
      <body className="min-h-screen flex flex-col bg-[#FDFBF9] text-[#1A1614] antialiased selection:bg-[#D96B4F] selection:text-white">
        <Navbar />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

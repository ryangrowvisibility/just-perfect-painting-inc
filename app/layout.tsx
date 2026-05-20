import type { Metadata } from "next";
import { Zilla_Slab, Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Zilla_Slab({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const body = Hanken_Grotesk({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Just Perfect Painting Inc. — Tulare's Family-Run Painters Since 2012",
  description:
    "Fernando and Paloma Poo's family painting company. Whole-home repaints and kitchen cabinet refinishing across Tulare, Visalia, Exeter, Farmersville, Lindsay and Porterville. Connectpainters Premium / Vetted / Certified.",
  openGraph: {
    title: "Just Perfect Painting Inc. — Tulare's Family-Run Painters Since 2012",
    description:
      "Whole-home repaints and kitchen cabinet refinishing across Tulare County. Connectpainters Premium / Vetted / Certified.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      <body className="font-body grain-bone">{children}</body>
    </html>
  );
}

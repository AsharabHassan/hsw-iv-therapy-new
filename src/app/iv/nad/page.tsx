import type { Metadata } from "next";
import NADLanding from "./NADLanding";

export const metadata: Metadata = {
  title: "NAD+ IV London | Harley Street NAD+ Drip Clinic · From £395",
  description:
    "Physician-led NAD+ IV therapy on Harley Street (W1G) and Chancery Lane (EC1N), Central London. Pure NAD+ with synergistic co-factors for mitochondrial energy, DNA repair and Sirtuin activation. GMC-registered doctors. Free 2-minute biological age assessment.",
  alternates: { canonical: "/iv/nad" },
  keywords: [
    "NAD+ IV London",
    "NAD+ drip London",
    "NAD+ clinic London",
    "NAD+ infusion London",
    "NAD+ IV Harley Street",
    "NAD+ near me London",
    "NAD+ therapy Marylebone",
    "NAD IV Chancery Lane",
    "longevity clinic London",
    "biological age test London",
    "NMN IV London",
  ],
  openGraph: {
    title: "NAD+ IV London | Harley Street NAD+ Drip Clinic · From £395",
    description:
      "Physician-led NAD+ IV on Harley Street, Central London. Pure NAD+ with synergistic co-factors. GMC-registered doctors. Free biological age assessment.",
    type: "website",
    url: "/iv/nad",
    siteName: "Harley Street Wellness",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "NAD+ IV London — Harley Street · From £395",
    description:
      "Physician-led NAD+ IV therapy in Central London. GMC-registered. Free 2-minute assessment.",
  },
};

export default function NADIVPage() {
  return <NADLanding />;
}

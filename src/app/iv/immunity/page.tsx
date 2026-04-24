import type { Metadata } from "next";
import ImmunityLanding from "./ImmunityLanding";

export const metadata: Metadata = {
  title: "Immunity IV Drip London | Harley Street Vitamin C & B12 Clinic · From £375",
  description:
    "Physician-led Immunity IV Drip on Harley Street (W1G) and Chancery Lane (EC1N), Central London. High-dose Vitamin C (15g), Zinc, Glutathione, B-Complex, plus B12, Vitamin D and Iron IV add-ons. GMC-registered doctors. Results in 24–48 hours.",
  alternates: { canonical: "/iv/immunity" },
  keywords: [
    "immunity IV drip London",
    "vitamin C IV London",
    "immunity IV Harley Street",
    "vitamin IV drip London",
    "B12 injection London",
    "vitamin D IV London",
    "iron infusion London",
    "glutathione IV London",
    "vitamin drip Marylebone",
    "IV vitamin therapy London",
    "IV drip near me",
  ],
  openGraph: {
    title: "Immunity IV Drip London | Harley Street Vitamin C & B12 Clinic",
    description:
      "Physician-led Immunity IV on Harley Street, Central London. Vitamin C (15g), Zinc, Glutathione, B-Complex, plus B12, Vitamin D & Iron IV add-ons. GMC-registered doctors.",
    type: "website",
    url: "/iv/immunity",
    siteName: "Harley Street Wellness",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "Immunity IV Drip London — Harley Street · From £375",
    description:
      "Physician-led Immunity IV with Vitamin C, Zinc, B12, Vitamin D & Iron IV on Harley Street, London.",
  },
};

export default function ImmunityIVPage() {
  return <ImmunityLanding />;
}

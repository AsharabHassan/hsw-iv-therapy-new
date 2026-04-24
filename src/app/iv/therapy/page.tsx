import type { Metadata } from "next";
import IVTherapyLanding from "./IVTherapyLanding";

export const metadata: Metadata = {
  title: "IV Therapy London | Harley Street IV Drip Clinic · From £375",
  description:
    "Physician-led IV drip clinic on Harley Street (W1G) and Chancery Lane (EC1N), Central London — plus Glasgow. Bespoke NAD+, Immunity, Glutathione & EBOO protocols formulated by GMC-registered doctors. Not a drip bar — a medical clinic.",
  alternates: { canonical: "/iv/therapy" },
  keywords: [
    "IV therapy London",
    "IV drip London",
    "IV drip Harley Street",
    "Harley Street IV clinic",
    "IV therapy near me London",
    "IV drip clinic Marylebone",
    "doctor-led IV London",
    "IV infusion London",
    "IV drip Chancery Lane",
    "IV drip Glasgow",
    "IV drip price London",
  ],
  openGraph: {
    title: "IV Therapy London | Harley Street IV Drip Clinic · From £375",
    description:
      "Physician-led IV drip clinic on Harley Street, Central London — plus Chancery Lane and Glasgow. NAD+, Immunity, Glutathione, EBOO. GMC-registered doctors.",
    type: "website",
    url: "/iv/therapy",
    siteName: "Harley Street Wellness",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "IV Therapy London — Harley Street Clinic · From £375",
    description:
      "Physician-led IV therapy on Harley Street, Central London. NAD+, Immunity, Glutathione, EBOO. GMC-registered.",
  },
};

export default function IVTherapyPage() {
  return <IVTherapyLanding />;
}

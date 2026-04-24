import type { Metadata } from "next";
import BeautyLanding from "./BeautyLanding";

export const metadata: Metadata = {
  title: "Glutathione IV London | Beauty Drip & Skin Glow Clinic Harley Street · From £299",
  description:
    "Physician-led Glutathione IV & Beauty Drip on Harley Street (W1G) and Chancery Lane (EC1N), Central London. Glutathione (master antioxidant) + Vitamin C + Biotin + amino acids. Skin brightening, collagen support, hair & nails. GMC-registered doctors.",
  alternates: { canonical: "/iv/beauty" },
  keywords: [
    "glutathione IV London",
    "glutathione drip London",
    "beauty IV London",
    "skin glow IV London",
    "glutathione IV Harley Street",
    "skin brightening IV London",
    "bridal IV London",
    "cinderella drip London",
    "collagen IV London",
    "beauty drip Harley Street",
    "glutathione injection London",
  ],
  openGraph: {
    title: "Glutathione IV London | Beauty Drip & Skin Glow Harley Street",
    description:
      "Physician-led Glutathione IV & Beauty Drip on Harley Street, Central London. Skin brightening, collagen support, hair & nails. GMC-registered doctors.",
    type: "website",
    url: "/iv/beauty",
    siteName: "Harley Street Wellness",
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "Glutathione IV London — Beauty Drip Harley Street · From £299",
    description:
      "Physician-led Glutathione IV & Skin Glow Drip in Central London. GMC-registered.",
  },
};

export default function BeautyIVPage() {
  return <BeautyLanding />;
}

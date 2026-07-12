import { Metadata } from "next";
import AboutClient from "./AboutClient";

export const metadata: Metadata = {
  title: "About & Craft",
  description: "Discover Edama's story — 15+ years of bespoke joinery craftsmanship in Muscat. Our workshop, our materials, our process, and the people behind every project.",
  openGraph: {
    title: "About & Craft | Edama",
    description: "Discover Edama's story — 15+ years of bespoke joinery craftsmanship in Muscat.",
    images: ["/og-about.jpg"],
  },
};

export default function AboutPage() {
  return <AboutClient />;
}

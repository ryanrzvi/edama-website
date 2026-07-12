import { Metadata } from "next";
import ServicesClient from "./ServicesClient";

export const metadata: Metadata = {
  title: "Services",
  description: "Edama's four core services: custom kitchens, bedroom joinery, TV feature walls, and full interior execution. CNC precision, artisanal finishing, turnkey delivery from Muscat.",
  openGraph: {
    title: "Services | Edama",
    description: "Custom kitchens, bedroom joinery, TV feature walls, and full interior execution from Muscat, Oman.",
    images: ["/og-services.jpg"],
  },
};

export default function ServicesPage() {
  return <ServicesClient />;
}

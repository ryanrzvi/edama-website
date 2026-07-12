import { Metadata } from "next";
import HomeClient from "./HomeClient";

export const metadata: Metadata = {
  title: "Edama — Bespoke Joinery & Interior Fit-Out, Muscat",
  description: "Edama crafts bespoke kitchens, bedroom joinery, TV feature walls, and full interior execution from Muscat, Oman. CNC-cut MDF/MR-MDF precision meets artisanal finishing.",
  openGraph: {
    title: "Edama — Bespoke Joinery & Interior Fit-Out, Muscat",
    description: "Edama crafts bespoke kitchens, bedroom joinery, TV feature walls, and full interior execution from Muscat, Oman.",
    images: ["/og-default.jpg"],
  },
};

export default function HomePage() {
  return <HomeClient />;
}

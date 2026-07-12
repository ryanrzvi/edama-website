import { Metadata } from "next";
import ProjectsClient from "./ProjectsClient";

export const metadata: Metadata = {
  title: "Projects",
  description: "Explore Edama's portfolio — residential villas, penthouses, executive offices, hospitality lodges, and heritage restorations across Muscat and Oman.",
  openGraph: {
    title: "Projects | Edama",
    description: "Bespoke joinery projects: Al Mouj Villa, Ghubrah Residence, Qurm Penthouse, Al Khuwair Offices, Hajar Mountain Lodge, Muttrah Heritage.",
    images: ["/og-projects.jpg"],
  },
};

export default function ProjectsPage() {
  return <ProjectsClient />;
}

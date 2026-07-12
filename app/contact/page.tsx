import { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Edama — bespoke joinery and interior fit-out in Muscat, Oman. Workshop visits welcome by appointment.",
  openGraph: {
    title: "Contact | Edama",
    description: "Start a project with Edama. Bespoke joinery from Muscat, Oman.",
    images: ["/og-contact.jpg"],
  },
};

export default function ContactPage() {
  return <ContactClient />;
}

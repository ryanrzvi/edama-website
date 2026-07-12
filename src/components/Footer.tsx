import Link from "next/link";
import { Mailbox, Phone, MapPin, InstagramLogo, LinkedinLogo, TwitterLogo, ArrowRight } from "@phosphor-icons/react";

const footerNavigation = {
  company: [
    { name: "About & Craft", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Projects", href: "/projects" },
    { name: "Contact", href: "/contact" },
  ],
  services: [
    { name: "Custom Kitchens", href: "/services#kitchens" },
    { name: "Bedroom Joinery", href: "/services#bedroom" },
    { name: "TV Feature Walls", href: "/services#tv-walls" },
    { name: "Full Interior Execution", href: "/services#full-interior" },
  ],
  connect: [
    { name: "Instagram", href: "https://instagram.com/edama", icon: InstagramLogo, external: true },
    { name: "LinkedIn", href: "https://linkedin.com/company/edama", icon: LinkedinLogo, external: true },
    { name: "Twitter", href: "https://twitter.com/edama", icon: TwitterLogo, external: true },
  ],
};

const contactInfo = {
  address: "Al Khuwair, Muscat, Oman",
  phone: "+968 24 XX XXXX",
  email: "hello@edama.om",
};

export default function Footer() {
  return (
    <footer className="bg-bg-elevated border-t border-border" role="contentinfo">
      <div className="container py-16 md:py-24 lg:py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link
              href="/"
              className="flex items-center gap-2 mb-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-md"
              aria-label="Edama — Home"
            >
              <svg
                width="32"
                height="32"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="text-fg"
              >
                <rect width="32" height="32" rx="4" fill="currentColor" opacity="0.15" />
                <path
                  d="M8 16L14 22L24 10"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="font-display font-semibold text-xl tracking-tight text-fg">Edama</span>
            </Link>
            <p className="text-base text-fg-muted leading-relaxed mb-8 max-w-xs">
              Bespoke joinery and interior fit-out from Muscat, Oman. CNC precision meets artisanal finishing — custom kitchens, bedroom joinery, TV feature walls, and full interior execution.
            </p>
            <div className="flex gap-4">
              {footerNavigation.connect.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className="p-2 rounded-md text-fg-muted hover:text-fg hover:bg-bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                  aria-label={item.name}
                >
                  <item.icon size={20} weight="bold" />
                </a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <nav className="md:col-span-1" aria-label="Company">
            <h3 className="font-display font-semibold text-lg tracking-tight text-fg mb-6">Company</h3>
            <ul className="space-y-3" role="list">
              {footerNavigation.company.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-base text-fg-muted hover:text-fg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus rounded"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services Links */}
          <nav className="md:col-span-1" aria-label="Services">
            <h3 className="font-display font-semibold text-lg tracking-tight text-fg mb-6">Services</h3>
            <ul className="space-y-3" role="list">
              {footerNavigation.services.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-base text-fg-muted hover:text-fg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus rounded"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <address className="lg:col-span-1" aria-label="Contact information">
            <h3 className="font-display font-semibold text-lg tracking-tight text-fg mb-6">Contact</h3>
            <ul className="space-y-4 text-base text-fg-muted" role="list">
              <li className="flex items-start gap-3">
                <MapPin size={20} weight="bold" className="flex-shrink-0 mt-0.5 text-fg-subtle" aria-hidden="true" />
                <span>{contactInfo.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} weight="bold" className="flex-shrink-0 text-fg-subtle" aria-hidden="true" />
                <a href={`tel:${contactInfo.phone}`} className="hover:text-fg transition-colors">{contactInfo.phone}</a>
              </li>
              <li className="flex items-center gap-3">
                <Mailbox size={20} weight="bold" className="flex-shrink-0 text-fg-subtle" aria-hidden="true" />
                <a href={`mailto:${contactInfo.email}`} className="hover:text-fg transition-colors">{contactInfo.email}</a>
              </li>
            </ul>
          </address>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 lg:mt-16 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <p className="text-sm text-fg-subtle">
              © {new Date().getFullYear()} Edama. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm text-fg-subtle">
              <Link href="/privacy" className="hover:text-fg transition-colors">Privacy</Link>
              <Link href="/terms" className="hover:text-fg transition-colors">Terms</Link>
              <Link href="/cookies" className="hover:text-fg transition-colors">Cookies</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

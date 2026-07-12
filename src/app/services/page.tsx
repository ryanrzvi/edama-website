import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import { Button } from "@/components/Button";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Check, ArrowRight, Shield, Sparkle, Wrench, Ruler, Truck, Home } from "@phosphor-icons/react";
import { services, processSteps, materials } from "@/data/site";

export const metadata: Metadata = {
  title: "Services",
  description: "Edama's four core services: custom kitchens, bedroom joinery, TV feature walls, and full interior execution. CNC precision, artisanal finishing, turnkey delivery from Muscat.",
  openGraph: {
    title: "Services | Edama",
    description: "Custom kitchens, bedroom joinery, TV feature walls, and full interior execution from Muscat, Oman.",
    images: ["/og-services.jpg"],
  },
};

const serviceDetails = {
  kitchens: {
    icon: Home,
    heroImage: "/services/kitchen-hero.jpg",
    heroAlt: "Custom kitchen with timber veneer fronts, stone worktop, and integrated appliances",
    sections: [
      {
        title: "Carcass Construction",
        content: "All kitchen carcasses are CNC-cut from 18mm MR-MDF — moisture-resistant medium-density fibreboard. This isn't standard MDF; it's engineered for humid environments like coastal Oman. Dovetail jointed drawers, 32mm system holes for adjustable shelving, and pre-bored hardware locations ensure precision assembly.",
      },
      {
        title: "Front Finishes",
        content: "Choose from hand-sprayed 2-pack polyurethane (matte, satin, or gloss), real timber veneers (oak, walnut, ash, teak) vacuum-pressed onto MR-MDF, or high-pressure laminate for high-traffic areas. All edges receive 1mm ABS or matching veneer banding — never paper melamine.",
      },
      {
        title: "Hardware & Internals",
        content: "Blum Tandembox drawers with 30kg/50kg load ratings, soft-close as standard. Hettich or Blum hinges with 110° opening and integrated soft-close. Custom internal organisers: cutlery trays, spice pull-outs, plate racks, bin systems, and corner solutions (LeMans, Magic Corner).",
      },
      {
        title: "Worktops & Splashbacks",
        content: "Solid surface (Corian, Hi-Macs) with integrated sinks and coved upstands. Natural stone — marble, quartzite, granite — slab-selected and book-matched. Timber worktops in oiled oak or walnut. Splashbacks in matching material, glass, or mirrored glass.",
      },
    ],
    specifications: [
      "18mm MR-MDF carcass (EN 622-5)",
      "Blum Tandembox / Legrabox drawers",
      "Hettich / Blum soft-close hinges",
      "1mm ABS / veneer edge banding",
      "2-pack PU spray / veneer / HPL fronts",
      "Integrated appliance housing",
    ],
  },
  bedroom: {
    icon: Home,
    heroImage: "/services/bedroom-hero.jpg",
    heroAlt: "Walk-in dressing room with timber veneer fronts, integrated lighting, and centre island",
    sections: [
      {
        title: "Wardrobe Systems",
        content: "Floor-to-ceiling configurations in sliding or hinged formats. Sliding systems use Hafele or Raumplus top-hung tracks — no floor tracks to interrupt flooring. Hinged systems use Blum CLIP top hinges with 110° opening. All carcasses in 18mm MR-MDF with 32mm system holes.",
      },
      {
        title: "Internal Organisation",
        content: "Pull-down hanging rails, trousers racks, tie/belt organisers, jewellery trays with velvet lining, watch winders, pull-out shoe racks, laundry hampers, and safe compartments. LED lighting integrated into shelves and hanging rails — motion-activated or switched.",
      },
      {
        title: "Dressing Room Islands",
        content: "Centre islands with drawers, open shelving, glass-top display cases, and integrated charging stations. Countertop in stone, solid surface, or timber. Mirrored doors available with heated demister pads.",
      },
      {
        title: "Bedside & Occasional",
        content: "Wall-mounted or floor-standing bedside tables with integrated wireless charging, touch-activated lighting, and concealed cable routing. Matching dressing tables, stools, and benches available.",
      },
    ],
    specifications: [
      "18mm MR-MDF carcass construction",
      "Hafele / Raumplus sliding systems",
      "Blum CLIP top hinges",
      "Integrated LED lighting (2700K/3000K)",
      "Velvet-lined drawers & trays",
      "Mirrored doors with demisters",
    ],
  },
  "tv-walls": {
    icon: Sparkle,
    heroImage: "/services/tv-wall-hero.jpg",
    heroAlt: "TV feature wall with timber batten detailing, concealed AV rack, and ambient lighting",
    sections: [
      {
        title: "AV Integration",
        content: "Concealed cable routing through CNC-milled channels in the substrate. Dedicated AV rack cavity with forced ventilation. Motorised TV lift mechanisms (optional) for fully hidden screens. IR/RS232/IP control integration for smart home systems.",
      },
      {
        title: "Acoustic Treatment",
        content: "Timber batten panels on acoustic felt backing — NRC ratings up to 0.85. CNC-milled perforation patterns for diffusion. Fabric-wrapped absorber panels behind stretch fabric. Bass traps integrated into corners.",
      },
      {
        title: "Display & Shelving",
        content: "Floating shelves with concealed steel brackets (load-rated to 40kg/m). Glass display cases with integrated LED lighting. Recessed niches for sculpture or art. Motorised artwork lifts for hidden TV behind art.",
      },
      {
        title: "Surface Finishes",
        content: "Timber battens in oak, walnut, or ash — solid or veneered. Natural stone cladding (slate, travertine, limestone) on lightweight backing. Textured lime/clay plasters applied by specialists. Metal mesh or perforated metal panels.",
      },
    ],
    specifications: [
      "Concealed cable channels (CNC-milled)",
      "AV rack with forced ventilation",
      "Motorised TV lift (optional)",
      "Acoustic batten panels (NRC 0.85)",
      "Concealed shelf brackets (40kg/m)",
      "Stone / timber / plaster / metal finishes",
    ],
  },
  "full-interior": {
    icon: Ruler,
    heroImage: "/services/full-interior-hero.jpg",
    heroAlt: "Full interior fit-out showing wall panelling, custom doors, and integrated joinery",
    sections: [
      {
        title: "Scope of Works",
        content: "Fixed joinery (kitchens, wardrobes, media walls, home offices), architectural joinery (wall panelling, ceiling details, cornicing, skirting), doors (flush, panelled, pocket, pivot) with concealed hinges and magnetic latches, loose furniture specification and procurement, and final styling.",
      },
      {
        title: "Project Delivery",
        content: "Single-point responsibility: spatial planning, 3D visualisation, detailed shop drawings, material schedules, CNC production, site installation, snagging, and handover. Dedicated project manager from concept to defects liability period (12 months standard).",
      },
      {
        title: "Coordination",
        content: "We coordinate with MEP consultants for service integration, lighting designers for joinery-integrated fixtures, stone/metal/glass specialists for composite details, and main contractors for programme alignment. Weekly site reports and photo documentation.",
      },
      {
        title: "Sectors",
        content: "High-end residential (villas, penthouses, apartments), hospitality (boutique hotels, lodges, restaurants), commercial (executive offices, showrooms, retail), and heritage (sensitive restoration, replica joinery, conservation-grade materials).",
      },
    ],
    specifications: [
      "Spatial planning & 3D visualisation",
      "Full shop drawing package",
      "CNC production in-house",
      "Dedicated project manager",
      "12-month defects liability",
      "Residential / Hospitality / Commercial / Heritage",
    ],
  },
};

export default function ServicesPage() {
  return (
    <>
      <Navigation />
      <main id="main-content" className="flex-1">
        {/* Hero */}
        <section className="relative min-h-[50vh] flex items-center justify-center bg-bg-elevated">
          <div className="container relative z-10 py-20">
            <ScrollReveal>
              <div className="max-w-3xl text-center mx-auto">
                <p className="text-sm font-medium tracking-widest uppercase text-accent mb-6">What We Do</p>
                <h1 className="font-display font-semibold tracking-tight text-fg text-5xl md:text-6xl mb-8 leading-[1.05]">
                  Four Disciplines,<br />
                  <span className="text-accent">One Standard</span>
                </h1>
                <p className="text-lg md:text-xl text-fg-muted leading-relaxed">
                  Custom kitchens, bedroom joinery, TV feature walls, and full interior execution. Each service draws on the same workshop, the same craftsmen, and the same obsession with detail.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Services Grid */}
        <section className="section bg-bg" aria-labelledby="services-list-heading">
          <div className="container">
            <ScrollReveal>
              <header className="text-center max-w-2xl mx-auto mb-16">
                <h2 id="services-list-heading" className="font-display font-semibold tracking-tight text-fg text-4xl md:text-5xl mb-6">
                  Our Services
                </h2>
                <p className="text-lg text-fg-muted leading-relaxed">
                  Click any service to explore specifications, materials, and process details.
                </p>
              </header>
            </ScrollReveal>

            <div className="grid md:grid-cols-2 gap-8">
              {services.map((service, i) => (
                <ScrollReveal key={service.id} delay={i * 100}>
                  <article className="card h-full group">
                    <Link
                      href={`#${service.id}`}
                      className="block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                      aria-label={`View ${service.title} details`}
                    >
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-accent-light/50 to-sage-100/50" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <serviceDetails[service.id as keyof typeof serviceDetails].icon size={48} weight="bold" className="text-accent/30 group-hover:text-accent/50 transition-colors duration-300" />
                        </div>
                      </div>
                      <div className="p-8">
                        <h3 className="font-display font-semibold text-2xl tracking-tight text-fg mb-3 group-hover:text-accent transition-colors">{service.title}</h3>
                        <p className="text-fg-muted leading-relaxed mb-6">{service.shortDescription}</p>
                        <div className="flex items-center gap-2 text-sm font-medium tracking-wide uppercase text-accent group-hover:text-accent-hover transition-colors">
                          Explore Details
                          <ArrowRight size={16} weight="bold" />
                        </div>
                      </div>
                    </Link>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Service Details */}
        <section className="section bg-bg-elevated" aria-labelledby="details-heading">
          <div className="container">
            {services.map((service, serviceIndex) => {
              const detail = serviceDetails[service.id as keyof typeof serviceDetails];
              return (
                <ScrollReveal key={service.id} delay={serviceIndex * 100}>
                  <article id={service.id} className="mb-24 last:mb-0">
                    {/* Service Header */}
                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
                      <div>
                        <p className="text-sm font-medium tracking-widest uppercase text-accent mb-4">Service Detail</p>
                        <h2 className="font-display font-semibold tracking-tight text-fg text-4xl md:text-5xl mb-6">
                          {service.title}
                        </h2>
                        <p className="text-lg text-fg-muted leading-relaxed mb-8">
                          {service.description}
                        </p>
                        <div className="flex flex-wrap gap-3">
                          {detail.specifications.map((spec) => (
                            <span key={spec} className="px-4 py-2 bg-bg border border-border rounded-full text-sm text-fg-muted">
                              {spec}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-bg-muted">
                        <div className="absolute inset-0 bg-gradient-to-br from-accent-light/30 to-sage-100/30" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <detail.icon size={64} weight="bold" className="text-accent/30" />
                        </div>
                      </div>
                    </div>

                    {/* Detail Sections */}
                    <div className="grid lg:grid-cols-2 gap-8">
                      {detail.sections.map((section, sectionIndex) => (
                        <ScrollReveal key={`${service.id}-${section.title}`} delay={sectionIndex * 100}>
                          <div className="card p-8">
                            <div className="flex items-center gap-3 mb-4">
                              <div className="w-10 h-10 rounded-lg bg-accent-light flex items-center justify-center">
                                <Check size={20} weight="bold" className="text-accent" />
                              </div>
                              <h3 className="font-display font-semibold text-lg text-fg">{section.title}</h3>
                            </div>
                            <p className="text-fg-muted leading-relaxed">{section.content}</p>
                          </div>
                        </ScrollReveal>
                      ))}
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </section>

        {/* Process CTA */}
        <section className="section bg-bg" aria-labelledby="process-cta-heading">
          <div className="container">
            <ScrollReveal>
              <div className="card p-8 md:p-12 max-w-4-center">
                <p className="text-sm font-medium tracking-widest uppercase text-accent mb-4">Our Process</p>
                <h2 id="process-cta-heading" className="font-display font-semibold tracking-tight text-fg text-4xl md:text-5xl mb-6">
                  The Same Six Steps,<br />Every Project
                </h2>
                <p className="text-lg text-fg-muted leading-relaxed mb-10 max-w-2xl mx-auto">
                  Whether a single wardrobe or a full hotel fit-out, every project follows our proven process from consultation to handover.
                </p>
                <Link href="/about#process" className="btn-primary">
                  View Our Process
                  <ArrowRight size={18} weight="bold" />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* CTA */}
        <section className="section bg-warm-gray-900 text-cream-50" aria-labelledby="cta-heading">
          <div className="container">
            <ScrollReveal>
              <div className="max-w-3xl mx-auto text-center">
                <h2 id="cta-heading" className="font-display font-semibold tracking-tight text-4xl md:text-5xl mb-6">
                  Have a Project in Mind?
                </h2>
                <p className="text-lg text-warm-gray-300 leading-relaxed mb-10">
                  Tell us what you're planning. We'll respond within 24 hours with initial thoughts, budget guidance, and a proposed next step.
                </p>
                <Link href="/contact" className="btn-primary bg-cream-50 text-warm-gray-900 hover:bg-cream-100">
                  Start a Conversation
                  <ArrowRight size={18} weight="bold" />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

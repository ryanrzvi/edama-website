import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import { Button } from "@/components/Button";
import Image from "next/image";
import { Check, ChevronRight, Award, Users, Factory, Leaf } from "@phosphor-icons/react";
import { craftStats, processSteps, materials } from "@/data/site";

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
  return (
    <>
      <Navigation />
      <main id="main-content" className="flex-1">
        {/* Hero */}
        <section className="relative min-h-[60vh] flex items-center justify-center bg-bg-elevated">
          <div className="container relative z-10 py-20">
            <ScrollReveal>
              <div className="max-w-3xl">
                <p className="text-sm font-medium tracking-widest uppercase text-accent mb-6">Our Story</p>
                <h1 className="font-display font-semibold tracking-tight text-fg text-5xl md:text-6xl mb-8 leading-[1.05]">
                  Fifteen Years of
                  <br />
                  <span className="text-accent">Material Honesty</span>
                </h1>
                <p className="text-lg md:text-xl text-fg-muted leading-relaxed">
                  Founded in 2009 in Muscat, Edama began as a small workshop with a single CNC router and a commitment: every joint tight, every surface considered, every project delivered on our word. Today, our 2,000m² facility houses 3-axis and 5-axis CNC, spray booths, a veneer press, and a team of twelve craftsmen — but the principle remains unchanged.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Stats */}
        <section className="section bg-bg" aria-labelledby="stats-heading">
          <div className="container">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {craftStats.map((stat, i) => (
                <ScrollReveal key={stat.label} delay={i * 100}>
                  <div className="text-center p-6 md:p-8">
                    <div className="font-display font-semibold text-5xl md:text-6xl text-fg tracking-tight mb-3">{stat.value}</div>
                    <div className="text-sm text-fg-muted tracking-wide uppercase">{stat.label}</div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Philosophy */}
        <section className="section bg-bg-elevated" aria-labelledby="philosophy-heading">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
              <div>
                <ScrollReveal>
                  <p className="text-sm font-medium tracking-widest uppercase text-accent mb-4">Philosophy</p>
                  <h2 id="philosophy-heading" className="font-display font-semibold tracking-tight text-fg text-4xl md:text-5xl mb-8">
                    Material Honesty,<br />Technical Precision
                  </h2>
                  <div className="space-y-6 text-fg-muted leading-relaxed">
                    <p>
                      We work with MDF and MR-MDF not because it's cheap, but because it's stable. Uniform density means predictable CNC cuts. Moisture resistance means kitchens that withstand Oman's climate. Veneered or lacquered, the substrate never shows — but its quality determines how long the piece lasts.
                    </p>
                    <p>
                      Our finishes are hand-applied in climate-controlled spray booths. Edges are banded with 1mm ABS or matching veneer, never paper-thin melamine. Hardware is Blum or Hettich — tested to 100,000 cycles. These choices aren't visible in photographs. They're felt in daily use, years later.
                    </p>
                    <p>
                      We don't subcontract installation. The craftsmen who cut your project install it. They know every internal detail because they built it. This single-thread accountability is rare in our industry. It's why clients return.
                    </p>
                  </div>
                </ScrollReveal>
              </div>

              <div className="relative">
                <ScrollReveal delay={200}>
                  <div className="aspect-[4/3] rounded-xl overflow-hidden bg-bg-muted relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-accent-light/30 to-sage-100/30" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center p-8">
                        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-accent-light flex items-center justify-center">
                          <Factory size={40} weight="bold" className="text-accent" />
                        </div>
                        <h3 className="font-display font-semibold text-2xl text-fg mb-3">Our Workshop</h3>
                        <p className="text-fg-muted mb-6 max-w-sm mx-auto">
                          2,000m² in Muscat. 3-axis & 5-axis CNC routing. Spray booths. Veneer press. Edge banding. Dust extraction throughout.
                        </p>
                        <Button variant="outline" className="w-auto">
                          Virtual Tour
                          <ChevronRight size={18} weight="bold" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="section bg-bg" aria-labelledby="process-heading">
          <div className="container">
            <ScrollReveal>
              <header className="text-center max-w-2xl mx-auto mb-16">
                <p className="text-sm font-medium tracking-widest uppercase text-accent mb-4">Our Process</p>
                <h2 id="process-heading" className="font-display font-semibold tracking-tight text-fg text-4xl md:text-5xl mb-6">
                  Six Steps from Vision to Reality
                </h2>
                <p className="text-lg text-fg-muted leading-relaxed">
                  Every project follows the same path — whether a single wardrobe or a full hotel fit-out.
                </p>
              </header>
            </ScrollReveal>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {processSteps.map((step, i) => (
                <ScrollReveal key={step.number} delay={i * 100}>
                  <article className="card p-8 h-full">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-accent-light flex items-center justify-center font-display font-bold text-2xl text-accent">
                        {step.number}
                      </div>
                      <div>
                        <h3 className="font-display font-semibold text-xl text-fg mb-2">{step.title}</h3>
                        <p className="text-fg-muted leading-relaxed">{step.description}</p>
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Materials */}
        <section className="section bg-bg-elevated" aria-labelledby="materials-heading">
          <div className="container">
            <ScrollReveal>
              <header className="text-center max-w-2xl mx-auto mb-16">
                <p className="text-sm font-medium tracking-widest uppercase text-accent mb-4">Materials</p>
                <h2 id="materials-heading" className="font-display font-semibold tracking-tight text-fg text-4xl md:text-5xl mb-6">
                  Chosen for Performance,<br />Selected for Beauty
                </h2>
                <p className="text-lg text-fg-muted leading-relaxed">
                  We specify materials that age gracefully in Oman's climate — heat, humidity, and coastal salt.
                </p>
              </header>
            </ScrollReveal>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {materials.map((material, i) => (
                <ScrollReveal key={material.name} delay={i * 100}>
                  <article className="card p-6 h-full">
                    <h3 className="font-display font-semibold text-xl text-fg mb-3">{material.name}</h3>
                    <p className="text-fg-muted leading-relaxed mb-4">{material.description}</p>
                    <ul className="space-y-2 text-sm text-fg-muted">
                      {material.applications.map((app) => (
                        <li key={app} className="flex items-center gap-2">
                          <Check size={14} weight="bold" className="text-accent" />
                          <span>{app}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Team / Values */}
        <section className="section bg-bg" aria-labelledby="values-heading">
          <div className="container">
            <ScrollReveal>
              <header className="text-center max-w-2xl mx-auto mb-16">
                <p className="text-sm font-medium tracking-widest uppercase text-accent mb-4">Values</p>
                <h2 id="values-heading" className="font-display font-semibold tracking-tight text-fg text-4xl md:text-5xl mb-6">
                  What Guides Every Decision
                </h2>
              </header>
            </ScrollReveal>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: Award, title: "Single-Point Accountability", desc: "Design, engineering, production, and installation — all under one roof. No finger-pointing." },
                { icon: Users, title: "Craftsmen, Not Contractors", desc: "Our team of twelve are employees, not subcontractors. They build careers here, not just projects." },
                { icon: Leaf, title: "Material Responsibility", desc: "FSC-certified veneers, low-VOC finishes, waste segregation, and offcut donation to local makers." },
              ].map((value, i) => (
                <ScrollReveal key={value.title} delay={i * 100}>
                  <article className="card p-8 text-center">
                    <div className="w-16 h-16 mx-auto mb-6 rounded-xl bg-accent-light flex items-center justify-center">
                      <value.icon size={32} weight="bold" className="text-accent" />
                    </div>
                    <h3 className="font-display font-semibold text-xl text-fg mb-3">{value.title}</h3>
                    <p className="text-fg-muted leading-relaxed">{value.desc}</p>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section bg-warm-gray-900 text-cream-50" aria-labelledby="cta-heading">
          <div className="container">
            <ScrollReveal>
              <div className="max-w-3xl mx-auto text-center">
                <h2 id="cta-heading" className="font-display font-semibold tracking-tight text-4xl md:text-5xl mb-6">
                  Want to See the Workshop?
                </h2>
                <p className="text-lg text-warm-gray-300 leading-relaxed mb-10">
                  We welcome clients and architects for workshop visits by appointment. See the machines, touch the materials, meet the makers.
                </p>
                <Button variant="primary" className="bg-cream-50 text-warm-gray-900 hover:bg-cream-100" asChild>
                  <a href="/contact">Book a Visit</a>
                </Button>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

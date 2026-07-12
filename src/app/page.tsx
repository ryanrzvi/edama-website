import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import { Button } from "@/components/Button";
import { ArrowRight, Check, ChevronRight } from "@phosphor-icons/react";
import { services, craftStats } from "@/data/site";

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
  return (
    <>
      <Navigation />
      <main id="main-content" className="flex-1">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-bg">
          <div className="absolute inset-0" aria-hidden="true">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--color-cream-100)_0%,_transparent_70%)]" />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[radial-gradient(ellipse_at_top,_var(--color-clay-100)_0%,_transparent_70%)] opacity-50" />
          </div>

          <div className="container relative z-10 py-20 md:py-32">
            <ScrollReveal delay={0}>
              <div className="max-w-4xl mx-auto text-center">
                <p className="text-sm font-medium tracking-widest uppercase text-accent mb-6">Muscat, Oman</p>
                <h1 className="font-display font-semibold tracking-tight text-fg mb-8 leading-[1.05] text-5xl md:text-6xl lg:text-7xl">
                  Bespoke Joinery
                  <br />
                  <span className="text-accent">Crafted for Living</span>
                </h1>
                <p className="text-lg md:text-xl text-fg-muted leading-relaxed mb-12 max-w-2xl mx-auto">
                  CNC precision meets artisanal finishing. Custom kitchens, bedroom joinery, TV feature walls, and full interior fit-out — designed, manufactured, and installed from our Muscat workshop.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Link href="/contact" className="btn-primary">
                    Start a Project
                    <ArrowRight size={18} weight="bold" />
                  </Link>
                  <Link href="/projects" className="btn-secondary">
                    View Projects
                  </Link>
                </div>
              </div>
            </ScrollReveal>

            {/* Stats */}
            <ScrollReveal delay={300}>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 md:mt-28">
                {craftStats.map((stat, i) => (
                  <div key={stat.label} className="text-center">
                    <div className="font-display font-semibold text-4xl md:text-5xl text-fg tracking-tight mb-2">{stat.value}</div>
                    <div className="text-sm text-fg-muted tracking-wide uppercase">{stat.label}</div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-fg-subtle">
              <path d="M12 5v14M19 12l-7 7-7-7" />
            </svg>
          </div>
        </section>

        {/* Services Overview */}
        <section className="section bg-bg-elevated" aria-labelledby="services-heading">
          <div className="container">
            <ScrollReveal>
              <header className="text-center max-w-2xl mx-auto mb-16">
                <p className="text-sm font-medium tracking-widest uppercase text-accent mb-4">What We Do</p>
                <h2 id="services-heading" className="font-display font-semibold tracking-tight text-fg text-4xl md:text-5xl mb-6">
                  Four Disciplines, One Standard
                </h2>
                <p className="text-lg text-fg-muted leading-relaxed">
                  Each service draws on the same workshop, the same craftsmen, and the same obsession with detail.
                </p>
              </header>
            </ScrollReveal>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service, i) => (
                <ScrollReveal key={service.id} delay={i * 100}>
                  <article className="card p-6 md:p-8 h-full group">
                    <div className="mb-6">
                      <div className="w-12 h-12 rounded-lg bg-accent-light flex items-center justify-center mb-4 group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                        <ChevronRight size={24} weight="bold" className="text-accent group-hover:text-white transition-colors" />
                      </div>
                      <h3 className="font-display font-semibold text-xl tracking-tight text-fg mb-2">{service.title}</h3>
                      <p className="text-fg-muted leading-relaxed">{service.shortDescription}</p>
                    </div>
                    <Link
                      href={`/services#${service.id}`}
                      className="inline-flex items-center gap-2 text-sm font-medium tracking-wide uppercase text-accent hover:text-accent-hover transition-colors"
                    >
                      Explore
                      <ArrowRight size={16} weight="bold" />
                    </Link>
                  </article>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal delay={400}>
              <div className="text-center mt-12">
                <Link href="/services" className="btn-secondary">
                  View All Services
                  <ArrowRight size={18} weight="bold" />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Featured Projects */}
        <section className="section bg-bg" aria-labelledby="projects-heading">
          <div className="container">
            <ScrollReveal>
              <header className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
                <div>
                  <p className="text-sm font-medium tracking-widest uppercase text-accent mb-4">Selected Work</p>
                  <h2 id="projects-heading" className="font-display font-semibold tracking-tight text-fg text-4xl md:text-5xl">
                    Projects That Define Us
                  </h2>
                </div>
                <Link href="/projects" className="btn-ghost mt-4 md:mt-0">
                  View All Projects
                  <ArrowRight size={18} weight="bold" />
                </Link>
              </header>
            </ScrollReveal>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, i) => (
                <ScrollReveal key={service.id} delay={i * 100}>
                  <article className="card group">
                    <Link
                      href={`/services#${service.id}`}
                      className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                      aria-label={`View ${service.title} service`}
                    >
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-accent-light/50 to-sage-100/50" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <ChevronRight size={48} weight="bold" className="text-accent/30 group-hover:text-accent/50 transition-colors" />
                        </div>
                      </div>
                      <div className="p-6">
                        <div className="flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-accent mb-3">
                          <span>{service.title}</span>
                        </div>
                        <h3 className="font-display font-semibold text-xl tracking-tight text-fg mb-2">{service.shortDescription}</h3>
                        <div className="flex items-center gap-2 text-fg-muted group-hover:text-accent transition-colors">
                          <span className="text-sm font-medium">Learn More</span>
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

        {/* Craft & Process */}
        <section className="section bg-bg-elevated" aria-labelledby="craft-heading">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
              <div>
                <ScrollReveal>
                  <p className="text-sm font-medium tracking-widest uppercase text-accent mb-4">Our Way</p>
                  <h2 id="craft-heading" className="font-display font-semibold tracking-tight text-fg text-4xl md:text-5xl mb-8">
                    Six Steps from Vision to Reality
                  </h2>
                  <p className="text-lg text-fg-muted leading-relaxed mb-12">
                    We don't subcontract. Every stage — design, engineering, cutting, finishing, installation — happens under our roof, by our hands.
                  </p>
                </ScrollReveal>

                <div className="space-y-8">
                  {[
                    "Consultation & Brief",
                    "Design & Visualisation",
                    "Shop Drawings & Specs",
                    "CNC Production",
                    "Hand Finishing",
                    "Installation & Handover",
                  ].map((step, i) => (
                    <ScrollReveal key={step} delay={i * 100}>
                      <div className="flex gap-4">
                        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent-light flex items-center justify-center font-display font-semibold text-lg text-accent">
                          {String(i + 1).padStart(2, "0")}
                        </div>
                        <div>
                          <h3 className="font-display font-medium text-lg text-fg mb-1">{step}</h3>
                          <p className="text-fg-muted text-sm">
                            {processSteps[i].description}
                          </p>
                        </div>
                      </div>
                    </ScrollReveal>
                  ))}
                </div>
              </div>

              <div className="relative">
                <ScrollReveal delay={200}>
                  <div className="aspect-square rounded-xl overflow-hidden bg-bg-muted relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-accent-light/30 to-sage-100/30" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center p-8">
                        <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-accent-light flex items-center justify-center">
                          <Check size={48} weight="bold" className="text-accent" />
                        </div>
                        <h3 className="font-display font-semibold text-2xl text-fg mb-3">Workshop Tour</h3>
                        <p className="text-fg-muted mb-6 max-w-sm mx-auto">
                          2,000m² facility in Muscat with 3-axis & 5-axis CNC, spray booths, veneer press, and assembly bays.
                        </p>
                        <Button variant="outline" className="w-auto">
                          Virtual Tour
                          <ArrowRight size={18} weight="bold" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>

                {/* Floating badge */}
                <ScrollReveal delay={400}>
                  <div className="absolute -bottom-6 -right-6 md:-bottom-8 md:-right-8 bg-white/90 backdrop-blur-sm border border-border rounded-xl p-6 shadow-xl max-w-xs">
                    <p className="text-sm font-medium tracking-wider uppercase text-accent mb-2">Workshop Capabilities</p>
                    <ul className="space-y-2 text-sm text-fg-muted">
                      <li className="flex items-center gap-2"><Check size={16} weight="bold" className="text-accent" /> 3-axis & 5-axis CNC routing</li>
                      <li className="flex items-center gap-2"><Check size={16} weight="bold" className="text-accent" /> Spray finishing booths</li>
                      <li className="flex items-center gap-2"><Check size={16} weight="bold" className="text-accent" /> Veneer vacuum press</li>
                      <li className="flex items-center gap-2"><Check size={16} weight="bold" className="text-accent" /> Edge banding line</li>
                      <li className="flex items-center gap-2"><Check size={16} weight="bold" className="text-accent" /> Dust extraction throughout</li>
                    </ul>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section bg-warm-gray-900 text-cream-50" aria-labelledby="cta-heading">
          <div className="container">
            <ScrollReveal>
              <div className="max-w-3xl mx-auto text-center">
                <h2 id="cta-heading" className="font-display font-semibold tracking-tight text-4xl md:text-5xl mb-6">
                  Ready to Begin?
                </h2>
                <p className="text-lg text-warm-gray-300 leading-relaxed mb-10">
                  Tell us about your project. We'll respond within 24 hours with initial thoughts and a path forward.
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

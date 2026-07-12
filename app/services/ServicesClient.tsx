"use client";

import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import Link from "next/link";
import {
  Flame,
  Bed,
  Television,
  House,
  Sparkle,
  Users,
  Factory,
  Truck,
  ArrowRight,
  CaretRight,
} from "@phosphor-icons/react";
import { services } from "@/data/site";

import { IconProps } from "@phosphor-icons/react";
const serviceIcons: Record<string, React.ComponentType<IconProps>> = {
  kitchens: Flame,
  bedroom: Bed,
  "tv-walls": Television,
  "full-interior": House,
};

export default function ServicesClient() {
  return (
    <>
      <Navigation />
      <main id="main-content" className="flex-1">
        {/* Hero */}
        <section className="relative min-h-[50vh] flex items-center justify-center bg-bg-elevated">
          <div className="container relative z-10 py-20">
            <ScrollReveal>
              <div className="max-w-3xl text-center mx-auto">
                <p className="text-sm font-medium tracking-widest uppercase text-accent mb-6">
                  What We Do
                </p>
                <h1 className="font-display font-semibold tracking-tight text-fg text-5xl md:text-6xl mb-8 leading-[1.05]">
                  Our Four Core Services
                </h1>
                <p className="text-lg md:text-xl text-fg-muted leading-relaxed">
                  From concept to completion, we specialize in four key areas of bespoke joinery and interior execution. Each service combines CNC precision with artisanal finishing for lasting quality.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Services Grid */}
        <section className="section bg-bg" aria-labelledby="services-heading">
          <div className="container">
            <ScrollReveal>
              <header className="text-center max-w-2xl mx-auto mb-16">
                <h2 id="services-heading" className="font-display font-semibold tracking-tight text-fg text-4xl md:text-5xl mb-6">
                  Our Service Offerings
                </h2>
                <p className="text-lg text-fg-muted leading-relaxed max-w-xl mx-auto">
                  We focus on what we do best: kitchens, bedrooms, TV walls, and complete interiors. This focus ensures exceptional quality and attention to detail in every project.
                </p>
              </header>
            </ScrollReveal>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {services.map((service, index) => {
                const Icon = serviceIcons[service.id] ?? Sparkle;
                return (
                  <ScrollReveal key={service.id} delay={index * 100}>
                    <article className="card p-8 h-full flex flex-col">
                      <div className="mb-6">
                        <div className="w-16 h-16 rounded-xl bg-accent-light flex items-center justify-center mb-4">
                          <Icon size={24} weight="bold" className="text-accent" />
                        </div>
                      </div>
                      <h3 className="font-display font-semibold text-xl text-fg mb-4 flex-1">
                        {service.title}
                      </h3>
                      <p className="text-fg-muted flex-1 mb-6 leading-relaxed">
                        {service.description}
                      </p>
                      <div className="mt-auto pt-4 space-y-2">
                        <h4 className="font-display font-semibold text-sm text-fg mb-2">
                          What's Included
                        </h4>
                        <ul className="text-fg-muted space-y-1 text-sm">
                          {service.features.map((feature, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <div className="flex-shrink-0 mt-0.5">
                                <ArrowRight size={12} weight="bold" className="text-accent" />
                              </div>
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="section bg-bg-elevated" aria-labelledby="process-heading">
          <div className="container">
            <ScrollReveal>
              <header className="text-center max-w-2xl mx-auto mb-16">
                <p className="text-sm font-medium tracking-widest uppercase text-accent mb-4">
                  Our Process
                </p>
                <h2 id="process-heading" className="font-display font-semibold tracking-tight text-fg text-4xl md:text-5xl mb-6">
                  Six Steps from Vision to Reality
                </h2>
                <p className="text-lg text-fg-muted leading-relaxed">
                  Every project follows the same path — whether a single wardrobe or a full hotel fit-out.
                </p>
              </header>
            </ScrollReveal>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { number: "01", title: "Consultation & Brief", description: "We meet on-site or via video call to understand your vision, spatial constraints, budget range, and timeline." },
                { number: "02", title: "Design & Visualisation", description: "Concept sketches, 3D renders, and material boards developed iteratively with your feedback." },
                { number: "03", title: "Shop Drawings & Specs", description: "Full production drawings, cutting lists, hardware schedules, and finish specifications for sign-off." },
                { number: "04", title: "CNC Production", description: "Precision cutting, edge banding, and drilling on 3-axis and 5-axis machines in our Muscat workshop." },
                { number: "05", title: "Hand Finishing", description: "Spray finishing, veneer pressing, hand-sanding, and quality inspection at every station." },
                { number: "06", title: "Installation & Handover", description: "Our craftsmen install, align, adjust hardware, and walk you through care instructions. 12-month warranty." },
              ].map((step, i) => (
                <ScrollReveal key={step.number} delay={i * 100}>
                  <article className="card p-6 text-center h-full">
                    <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-accent-light flex items-center justify-center font-display font-bold text-xl text-accent">
                      {step.number}
                    </div>
                    <h3 className="font-display font-semibold text-lg text-fg mb-2">{step.title}</h3>
                    <p className="text-fg-muted text-sm">{step.description}</p>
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
                  Ready to Begin?
                </h2>
                <p className="text-lg text-warm-gray-300 leading-relaxed mb-10">
                  Let's discuss your project. Whether it's a kitchen renovation, bedroom suite, TV wall, or full interior, we're here to bring your vision to life with precision and care.
                </p>
                <Link href="/contact" className="btn-primary bg-cream-50 text-warm-gray-900 hover:bg-cream-100">
                  Start a Project
                  <CaretRight size={18} weight="bold" />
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

"use client";

import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import ProjectCard from "@/components/ProjectCard";
import Link from "next/link";
import { ArrowRight, FunnelSimple, TagSimple, CaretRight, Ruler, Factory, Sparkle, Truck } from "@phosphor-icons/react";
import { projects } from "@/data/site";

const categories = ["All", "Residential", "Commercial", "Hospitality", "Heritage"];

export default function ProjectsClient() {
  return (
    <>
      <Navigation />
      <main id="main-content" className="flex-1">
        {/* Hero */}
        <section className="relative min-h-[50vh] flex items-center justify-center bg-bg-elevated">
          <div className="container relative z-10 py-20">
            <ScrollReveal>
              <div className="max-w-3xl text-center mx-auto">
                <p className="text-sm font-medium tracking-widest uppercase text-accent mb-6">Portfolio</p>
                <h1 className="font-display font-semibold tracking-tight text-fg text-5xl md:text-6xl mb-8 leading-[1.05]">
                  Selected Work
                </h1>
                <p className="text-lg md:text-xl text-fg-muted leading-relaxed">
                  A cross-section of projects delivered across Muscat and Oman — from private residences to hospitality lodges and heritage restorations.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Filter */}
        <section className="section bg-bg" aria-labelledby="filter-heading">
          <div className="container">
            <ScrollReveal>
              <div className="flex flex-wrap justify-center gap-3 mb-12" role="group" aria-label="Project categories">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    className="px-5 py-2 text-sm font-medium tracking-wide uppercase text-fg-muted hover:text-fg transition-colors border border-border rounded-full hover:border-fg"
                    role="tab"
                    aria-selected={false}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </ScrollReveal>

            {/* Projects Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, i) => (
                <ScrollReveal key={project.id} delay={i * 100}>
                  <ProjectCard
                    title={project.title}
                    category={project.category}
                    location={project.location}
                    image={project.thumbnail}
                    imageAlt={project.thumbnailAlt}
                    href={`/projects/${project.id}`}
                    featured={project.featured}
                  />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Process CTA */}
        <section className="section bg-bg-elevated" aria-labelledby="process-heading">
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
              {[
                { number: "01", title: "Consultation & Brief", icon: TagSimple, description: "We meet on-site or via video call to understand your vision, spatial constraints, budget range, and timeline." },
                { number: "02", title: "Design & Visualisation", icon: FunnelSimple, description: "Concept sketches, 3D renders, and material boards developed iteratively with your feedback." },
                { number: "03", title: "Shop Drawings & Specs", icon: Ruler, description: "Full production drawings, cutting lists, hardware schedules, and finish specifications for sign-off." },
                { number: "04", title: "CNC Production", icon: Factory, description: "Precision cutting, edge banding, and drilling on 3-axis and 5-axis machines in our Muscat workshop." },
                { number: "05", title: "Hand Finishing", icon: Sparkle, description: "Spray finishing, veneer pressing, hand-sanding, and quality inspection at every station." },
                { number: "06", title: "Installation & Handover", icon: Truck, description: "Our craftsmen install, align, adjust hardware, and walk you through care instructions. 12-month warranty." },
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
                  Have a Project in Mind?
                </h2>
                <p className="text-lg text-warm-gray-300 leading-relaxed mb-10">
                  Let's discuss how we can bring your vision to life. Book a workshop visit or send us a brief.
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

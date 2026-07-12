import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import ProjectCard from "@/components/ProjectCard";
import Link from "next/link";
import { ArrowRight, Filter, Tag, ChevronRight, Ruler, Factory, Sparkle, Truck } from "@phosphor-icons/react";
import { projects } from "@/data/site";

export const metadata: Metadata = {
  title: "Projects",
  description: "Explore Edama's portfolio — residential villas, penthouses, executive offices, hospitality lodges, and heritage restorations across Muscat and Oman.",
  openGraph: {
    title: "Projects | Edama",
    description: "Bespoke joinery projects: Al Mouj Villa, Ghubrah Residence, Qurm Penthouse, Al Khuwair Offices, Hajar Mountain Lodge, Muttrah Heritage.",
    images: ["/og-projects.jpg"],
  },
};

const categories = ["All", "Residential", "Commercial", "Hospitality", "Heritage"];

export default function ProjectsPage() {
  return (
    <>
      <Navigation />
      <main id="main-content" className="flex-1">
        {/* Hero */}
        <section className="relative min-h-[50vh] flex items-center justify-center bg-bg-elevated">
          <div className="container relative z-10 py-20">
            <ScrollReveal>
              <div className="max-w-3xl text-center mx-auto">
                <p className="text-sm font-medium tracking-widest uppercase text-accent mb-6">Selected Work</p>
                <h1 className="font-display font-semibold tracking-tight text-fg text-5xl md:text-6xl mb-8 leading-[1.05]">
                  Projects That<br />
                  <span className="text-accent">Define Us</span>
                </h1>
                <p className="text-lg md:text-xl text-fg-muted leading-relaxed">
                  Six projects. Six different briefs. The same standard of craft.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="section bg-bg" aria-labelledby="projects-heading">
          <div className="container">
            {/* Filter */}
            <ScrollReveal>
              <div className="flex flex-wrap gap-3 mb-12 justify-center" role="group" aria-label="Filter projects by category">
                {categories.map((category) => (
                  <button
                    key={category}
                    className="px-6 py-2.5 text-sm font-medium tracking-wide uppercase text-fg-muted hover:text-fg hover:bg-bg-muted border border-border rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                    aria-pressed={category === "All"}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </ScrollReveal>

            {/* Project Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" role="list">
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

            {/* Load More / CTA */}
            <ScrollReveal delay={300}>
              <div className="text-center mt-16">
                <Link href="/contact" className="btn-secondary">
                  Have a Project Like These?
                  <ArrowRight size={18} weight="bold" />
                </Link>
                <p className="text-fg-muted mt-4 text-sm">We'd love to hear about it.</p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Process Reference */}
        <section className="section bg-bg-elevated" aria-labelledby="process-ref-heading">
          <div className="container">
            <ScrollReveal>
              <header className="text-center max-w-2xl mx-auto mb-16">
                <p className="text-sm font-medium tracking-widest uppercase text-accent mb-4">Our Process</p>
                <h2 id="process-ref-heading" className="font-display font-semibold tracking-tight text-fg text-4xl md:text-5xl mb-6">
                  Every Project Follows<br />The Same Path
                </h2>
              </header>
            </ScrollReveal>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { number: "01", title: "Consultation & Brief", icon: Tag },
                { number: "02", title: "Design & Visualisation", icon: Filter },
                { number: "03", title: "Shop Drawings & Specs", icon: Ruler },
                { number: "04", title: "CNC Production", icon: Factory },
                { number: "05", title: "Hand Finishing", icon: Sparkle },
                { number: "06", title: "Installation & Handover", icon: Truck },
              ].map((step, i) => (
                <ScrollReveal key={step.title} delay={i * 100}>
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
                  Ready to Start Yours?
                </h2>
                <p className="text-lg text-warm-gray-300 leading-relaxed mb-10">
                  Every project begins with a conversation. Tell us your vision, your timeline, and your budget range.
                </p>
                <Link href="/contact" className="btn-primary bg-cream-50 text-warm-gray-900 hover:bg-cream-100">
                  Begin a Project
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

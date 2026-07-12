"use client";

import { useState } from "react";
import { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import { Button } from "@/components/Button";
import Link from "next/link";
import { Mail, Phone, MapPin, Check, ChevronRight, Send } from "@phosphor-icons/react";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Edama — bespoke joinery and interior fit-out in Muscat, Oman. Workshop visits welcome by appointment.",
  openGraph: {
    title: "Contact | Edama",
    description: "Start a project with Edama. Bespoke joinery from Muscat, Oman.",
    images: ["/og-contact.jpg"],
  },
};

const contactInfo = {
  address: "Al Khuwair, Muscat, Oman",
  phone: "+968 24 XX XXXX",
  email: "hello@edama.om",
  hours: "Sat–Thu: 8:00–17:00",
};

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    budget: "",
    timeline: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setStatus("success");
    setFormState({
      name: "",
      email: "",
      phone: "",
      projectType: "",
      budget: "",
      timeline: "",
      message: "",
    });
  };

  return (
    <>
      <Navigation />
      <main id="main-content" className="flex-1">
        {/* Hero */}
        <section className="relative min-h-[50vh] flex items-center justify-center bg-bg-elevated">
          <div className="container relative z-10 py-20">
            <ScrollReveal>
              <div className="max-w-3xl text-center mx-auto">
                <p className="text-sm font-medium tracking-widest uppercase text-accent mb-6">Get in Touch</p>
                <h1 className="font-display font-semibold tracking-tight text-fg text-5xl md:text-6xl mb-8 leading-[1.05]">
                  Let's Discuss<br />
                  <span className="text-accent">Your Project</span>
                </h1>
                <p className="text-lg md:text-xl text-fg-muted leading-relaxed">
                  Every project begins with a conversation. Tell us what you're planning — we'll respond within 24 hours.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Contact Form & Info */}
        <section className="section bg-bg" aria-labelledby="contact-heading">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
              {/* Form */}
              <div>
                <ScrollReveal>
                  <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="input-group">
                        <label htmlFor="name" className="label">Full Name *</label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          className="input"
                          value={formState.name}
                          onChange={handleChange}
                          required
                          autoComplete="name"
                          disabled={status === "submitting"}
                        />
                      </div>
                      <div className="input-group">
                        <label htmlFor="email" className="label">Email *</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          className="input"
                          value={formState.email}
                          onChange={handleChange}
                          required
                          autoComplete="email"
                          disabled={status === "submitting"}
                        />
                      </div>
                      <div className="input-group">
                        <label htmlFor="phone" className="label">Phone</label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          className="input"
                          value={formState.phone}
                          onChange={handleChange}
                          autoComplete="tel"
                          disabled={status === "submitting"}
                        />
                      </div>
                      <div className="input-group">
                        <label htmlFor="projectType" className="label">Project Type *</label>
                        <select
                          id="projectType"
                          name="projectType"
                          className="input"
                          value={formState.projectType}
                          onChange={handleChange}
                          required
                          disabled={status === "submitting"}
                        >
                          <option value="">Select project type</option>
                          <option value="kitchen">Custom Kitchen</option>
                          <option value="bedroom">Bedroom Joinery</option>
                          <option value="tv-wall">TV Feature Wall</option>
                          <option value="full-interior">Full Interior Fit-Out</option>
                          <option value="commercial">Commercial / Hospitality</option>
                          <option value="heritage">Heritage Restoration</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                      <div className="input-group md:col-span-2">
                        <label htmlFor="budget" className="label">Budget Range</label>
                        <select
                          id="budget"
                          name="budget"
                          className="input"
                          value={formState.budget}
                          onChange={handleChange}
                          disabled={status === "submitting"}
                        >
                          <option value="">Select budget range (OMR)</option>
                          <option value="under-10k">Under 10,000</option>
                          <option value="10k-25k">10,000 – 25,000</option>
                          <option value="25k-50k">25,000 – 50,000</option>
                          <option value="50k-100k">50,000 – 100,000</option>
                          <option value="100k-plus">100,000+</option>
                          <option value="not-sure">Not sure yet</option>
                        </select>
                      </div>
                      <div className="input-group md:col-span-2">
                        <label htmlFor="timeline" className="label">Desired Timeline</label>
                        <select
                          id="timeline"
                          name="timeline"
                          className="input"
                          value={formState.timeline}
                          onChange={handleChange}
                          disabled={status === "submitting"}
                        >
                          <option value="">Select timeline</option>
                          <option value="asap">ASAP</option>
                          <option value="1-3-months">1–3 months</option>
                          <option value="3-6-months">3–6 months</option>
                          <option value="6-12-months">6–12 months</option>
                          <option value="12-months-plus">12+ months</option>
                          <option value="planning">Just planning</option>
                        </select>
                      </div>
                    </div>
                    <div className="input-group">
                      <label htmlFor="message" className="label">Project Details *</label>
                      <textarea
                        id="message"
                        name="message"
                        className="input textarea"
                        value={formState.message}
                        onChange={handleChange}
                        required
                        rows={6}
                        placeholder="Tell us about your vision, the space, any specific requirements, inspiration images you have, etc."
                        disabled={status === "submitting"}
                      />
                    </div>

                    {status === "success" && (
                      <div className="p-4 bg-sage-50 border border-sage-200 rounded-lg flex items-center gap-3 text-sage-700" role="alert">
                        <Check size={20} weight="bold" />
                        <div>
                          <p className="font-medium">Message sent successfully</p>
                          <p className="text-sm">We'll be in touch within 24 hours.</p>
                        </div>
                      </div>
                    )}

                    {status === "error" && (
                      <div className="p-4 bg-clay-50 border border-clay-200 rounded-lg flex items-center gap-3 text-clay-700" role="alert">
                        <p>Something went wrong. Please try again or email us directly at hello@edama.om</p>
                      </div>
                    )}

                    <Button type="submit" className="w-full md:w-auto" isLoading={status === "submitting"}>
                      <Send size={18} weight="bold" />
                      {status === "submitting" ? "Sending..." : "Send Enquiry"}
                    </Button>
                  </form>
                </ScrollReveal>
              </div>

              {/* Contact Info */}
              <div className="space-y-10">
                <ScrollReveal delay={100}>
                  <div>
                    <p className="text-sm font-medium tracking-widest uppercase text-accent mb-6">Visit Us</p>
                    <h2 className="font-display font-semibold tracking-tight text-fg text-3xl md:text-4xl mb-8">
                      Workshop & Showroom
                    </h2>
                    <p className="text-fg-muted leading-relaxed mb-8">
                      We welcome clients and architects for workshop visits by appointment. See the machines, touch the materials, meet the makers.
                    </p>
                    <div className="space-y-6">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-accent-light flex items-center justify-center">
                          <MapPin size={24} weight="bold" className="text-accent" />
                        </div>
                        <div>
                          <h3 className="font-medium text-fg mb-1">Workshop Location</h3>
                          <p className="text-fg-muted">{contactInfo.address}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-accent-light flex items-center justify-center">
                          <Phone size={24} weight="bold" className="text-accent" />
                        </div>
                        <div>
                          <h3 className="font-medium text-fg mb-1">Phone</h3>
                          <a href={`tel:${contactInfo.phone}`} className="text-fg-muted hover:text-fg transition-colors">{contactInfo.phone}</a>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-accent-light flex items-center justify-center">
                          <Mail size={24} weight="bold" className="text-accent" />
                        </div>
                        <div>
                          <h3 className="font-medium text-fg mb-1">Email</h3>
                          <a href={`mailto:${contactInfo.email}`} className="text-fg-muted hover:text-fg transition-colors">{contactInfo.email}</a>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-accent-light flex items-center justify-center">
                          <ChevronRight size={24} weight="bold" className="text-accent" />
                        </div>
                        <div>
                          <h3 className="font-medium text-fg mb-1">Hours</h3>
                          <p className="text-fg-muted">{contactInfo.hours}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={200}>
                  <div className="card p-8">
                    <h3 className="font-display font-semibold text-xl text-fg mb-4">What Happens Next?</h3>
                    <ul className="space-y-4">
                      {[
                        "We review your enquiry within 24 hours",
                        "A brief call to clarify scope and budget",
                        "Site visit or video call for measurements",
                        "Concept design & fee proposal (no obligation)",
                        "Design development & material selection",
                        "Production & installation scheduling",
                      ].map((item, i) => (
                        <li key={item} className="flex items-start gap-3">
                          <div className="flex-shrink-0 w-6 h-6 rounded-full bg-accent-light flex items-center justify-center">
                            <Check size={12} weight="bold" className="text-accent" />
                          </div>
                          <span className="text-fg-muted text-sm mt-0.5">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>

        {/* Map Placeholder */}
        <section className="section bg-bg-elevated" aria-labelledby="map-heading">
          <div className="container">
            <ScrollReveal>
              <div className="aspect-video rounded-xl overflow-hidden bg-bg-muted border border-border relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    <MapPin size={48} weight="bold" className="text-accent/30 mx-auto mb-4" />
                    <h3 className="font-display font-semibold text-xl text-fg mb-2">Interactive Map</h3>
                    <p className="text-fg-muted mb-6 max-w-sm mx-auto">
                      Google Map integration showing our workshop location in Al Khuwair, Muscat.
                    </p>
                    <Link
                      href="https://maps.google.com/?q=Al+Khuwair,+Muscat,+Oman"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline"
                    >
                      Open in Google Maps
                      <ChevronRight size={18} weight="bold" />
                    </Link>
                  </div>
                </div>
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
                  Prefer a Direct Conversation?
                </h2>
                <p className="text-lg text-warm-gray-300 leading-relaxed mb-10">
                  Call us during business hours or email anytime. We're happy to discuss your project before you fill out a form.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <a href={`tel:${contactInfo.phone}`} className="btn-primary bg-cream-50 text-warm-gray-900 hover:bg-cream-100">
                    <Phone size={18} weight="bold" />
                    Call Us
                  </a>
                  <a href={`mailto:${contactInfo.email}`} className="btn-secondary">
                    <Mail size={18} weight="bold" />
                    Email Us
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

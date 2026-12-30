import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Quote } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { ServiceCard } from '../components/ServiceCard';
import { ProjectCard } from '../components/ProjectCard';
import { ServiceIcon } from '../components/ServiceIcon';
import { CtaBanner } from '../components/CtaBanner';
import { SERVICES, TECHNOLOGIES } from '../data/services';
import { PROJECTS } from '../data/projects';
import { WHY_CHOOSE, PROCESS_STEPS, TESTIMONIALS } from '../data/company';

const TRUST_HIGHLIGHTS = [
  'Web & SaaS Engineering',
  'Custom Business Software',
  'Mobile Applications',
  'Cloud & DevOps Strategy',
  'Accessible UI/UX Design',
];

export function HomePage() {
  const featuredProjects = PROJECTS.slice(0, 4);

  return (
    <>
      <PageMeta
        title="NEXORA Technologies | Innovating Tomorrow, Today."
        description="NEXORA Technologies delivers custom software development, web development, mobile applications, UI/UX design, IT consulting, and cloud solutions for growing businesses."
        canonicalPath="/"
      />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-surface-border bg-white bg-grid-subtle">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-24">
          <div className="reveal-up lg:col-span-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-surface-border bg-surface px-3.5 py-1.5 font-heading text-xs font-bold tracking-[0.12em] text-navy uppercase">
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
              Your Digital Transformation Partner
            </p>
            <h1 className="mt-6 font-heading text-4xl font-extrabold tracking-tight text-navy sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]">
              Building Digital Solutions for a Smarter Tomorrow.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              We transform ideas into powerful digital experiences through innovative technology, intelligent solutions and creative engineering.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/services"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-lg bg-accent px-7 py-3 text-sm font-semibold text-navy shadow-sm transition hover:bg-accent-hover"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex min-h-[50px] items-center justify-center rounded-lg border border-navy/20 bg-white px-7 py-3 text-sm font-semibold text-navy transition hover:border-navy hover:bg-surface"
              >
                Let&apos;s Talk
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-muted">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-accent-text" aria-hidden="true" />
                Startups to Enterprises
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-accent-text" aria-hidden="true" />
                Quality-Driven Engineering
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-accent-text" aria-hidden="true" />
                Transparent Delivery
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-surface-border bg-surface shadow-xl shadow-navy/8">
              <img
                src="/images/hero-architecture.jpg"
                alt="Minimalist geometric architectural sculpture representing precision digital engineering"
                className="aspect-[4/3] w-full object-cover"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>

        {/* Trust / Capability Strip */}
        <div className="border-t border-surface-border bg-surface/80">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-4 py-4 sm:px-6 lg:px-8">
            <span className="font-heading text-xs font-bold tracking-[0.12em] text-muted uppercase">
              Core Expertise
            </span>
            <ul className="flex flex-wrap items-center gap-x-7 gap-y-2 text-xs font-semibold text-navy sm:text-sm">
              {TRUST_HIGHLIGHTS.map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 2: ABOUT NEXORA */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-surface-border bg-surface">
              <img
                src="/images/about-studio.jpg"
                alt="NEXORA engineering and product design collaboration space"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <p className="font-heading text-xs font-bold tracking-[0.14em] text-accent-text uppercase">
              About NEXORA
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Technology That Moves Your Business Forward.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted">
              NEXORA Technologies is a modern IT services company focused on helping startups, small businesses, and enterprises turn ambitious ideas into dependable digital products. From custom software and responsive web platforms to mobile applications, UI/UX design, and cloud strategy, we bring clarity, speed, and engineering discipline to every engagement.
            </p>
            <div className="mt-7 grid gap-5 sm:grid-cols-3">
              <div className="rounded-xl border border-surface-border bg-surface p-4">
                <p className="font-heading text-lg font-bold text-navy">6 Practices</p>
                <p className="mt-1 text-xs text-muted">End-to-end digital capabilities</p>
              </div>
              <div className="rounded-xl border border-surface-border bg-surface p-4">
                <p className="font-heading text-lg font-bold text-navy">4-Step Model</p>
                <p className="mt-1 text-xs text-muted">Discover, Plan, Develop, Deliver</p>
              </div>
              <div className="rounded-xl border border-surface-border bg-surface p-4">
                <p className="font-heading text-lg font-bold text-navy">Client-First</p>
                <p className="mt-1 text-xs text-muted">Clear milestones &amp; open dialogue</p>
              </div>
            </div>
            <div className="mt-8">
              <Link
                to="/about"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-navy px-6 py-3 text-sm font-semibold text-white transition hover:bg-navy-light"
              >
                <span>Discover NEXORA</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: OUR SERVICES */}
      <section className="border-y border-surface-border bg-surface py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="font-heading text-xs font-bold tracking-[0.14em] text-accent-text uppercase">
                Our Services
              </p>
              <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
                Comprehensive Digital Engineering &amp; Consulting
              </h2>
              <p className="mt-3 text-base text-muted">
                Practical capabilities structured around measurable product clarity, reliability, and long-term scale.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-navy transition hover:text-accent-text"
            >
              <span>Explore all services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: WHY CHOOSE NEXORA */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-heading text-xs font-bold tracking-[0.14em] text-accent-text uppercase">
              Why Choose NEXORA?
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Engineered for Reliability, Clarity, and Growth
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE.map((feature) => (
              <div
                key={feature.title}
                className="flex flex-col rounded-xl border border-surface-border bg-white p-6"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-accent-soft text-accent-text">
                  <ServiceIcon name={feature.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-heading text-lg font-bold text-navy">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: OUR WORK */}
      <section className="border-y border-surface-border bg-surface py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="font-heading text-xs font-bold tracking-[0.14em] text-accent-text uppercase">
                Our Work
              </p>
              <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
                Featured Sample Portfolio Work
              </h2>
              <p className="mt-3 text-base text-muted">
                Illustrative demonstration projects created to showcase NEXORA&apos;s architecture, design craft, and cross-industry problem solving.
              </p>
            </div>
            <Link
              to="/portfolio"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg border border-navy/20 bg-white px-5 text-sm font-semibold text-navy transition hover:border-navy hover:bg-navy hover:text-white"
            >
              <span>View All Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: OUR DEVELOPMENT PROCESS */}
      <section className="on-dark bg-navy py-20 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-heading text-xs font-bold tracking-[0.14em] text-accent uppercase">
              Our Development Process
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              A Disciplined Four-Step Delivery Model
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Clear checkpoints keep product vision, engineering quality, and business timelines tightly aligned from kickoff through launch.
            </p>
          </div>

          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item) => (
              <li
                key={item.step}
                className="relative flex flex-col rounded-xl border border-white/10 bg-navy-light p-6"
              >
                <span className="font-heading text-3xl font-extrabold text-accent">
                  {item.step}
                </span>
                <h3 className="mt-4 font-heading text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* SECTION 7: TECHNOLOGIES WE USE */}
      <section className="border-b border-surface-border bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-heading text-xs font-bold tracking-[0.14em] text-accent-text uppercase">
              Technologies We Use
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Proven, Modern Technology Stack
            </h2>
            <p className="mt-3 text-base text-muted">
              We build with widely adopted, well-supported languages, frameworks, databases, and cloud platforms engineered for long-term maintainability.
            </p>
          </div>

          <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
            {TECHNOLOGIES.map((tech) => (
              <li
                key={tech.name}
                className="flex flex-col items-center justify-center rounded-xl border border-surface-border bg-surface px-4 py-6 text-center transition hover:border-navy/25 hover:bg-white hover:shadow-sm"
              >
                <span className="font-heading text-base font-bold text-navy">{tech.name}</span>
                <span className="mt-1 text-xs font-medium text-muted">{tech.category}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SECTION 8: TESTIMONIALS */}
      <section className="bg-surface py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="font-heading text-xs font-bold tracking-[0.14em] text-accent-text uppercase">
                Client Perspectives
              </p>
              <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
                What Partners Value Working With Us
              </h2>
            </div>
            <span className="inline-flex w-fit items-center rounded-full border border-surface-border bg-white px-3.5 py-1.5 text-xs font-medium text-muted">
              Illustrative Demonstration Content
            </span>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.author}
                className="flex h-full flex-col rounded-xl border border-surface-border bg-white p-7"
              >
                <Quote className="h-7 w-7 text-accent" aria-hidden="true" />
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-ink">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-surface-border pt-4">
                  <span
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy text-xs font-bold text-white"
                    aria-hidden="true"
                  >
                    {item.initials}
                  </span>
                  <div>
                    <span className="block font-heading text-sm font-bold text-navy">
                      {item.author}
                    </span>
                    <span className="block text-xs text-muted">{item.company}</span>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: CALL TO ACTION */}
      <CtaBanner />
    </>
  );
}

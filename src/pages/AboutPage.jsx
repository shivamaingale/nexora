import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Target, Eye, CheckCircle2 } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { PageHero } from '../components/PageHero';
import { ServiceIcon } from '../components/ServiceIcon';
import { CtaBanner } from '../components/CtaBanner';
import { COMPANY, COMPANY_VALUES, WHY_CHOOSE, PROCESS_STEPS } from '../data/company';

export function AboutPage() {
  return (
    <>
      <PageMeta
        title="About Us"
        description="Learn about NEXORA Technologies, our story, mission, vision, values, and approach to software development and digital solutions."
        canonicalPath="/about"
      />

      <PageHero
        eyebrow="About NEXORA Technologies"
        title="Turning Ideas Into Digital Possibilities."
        description="We are a modern technology company helping startups, small businesses, enterprises, and entrepreneurs turn operational challenges into dependable software and refined digital experiences."
        breadcrumbs={[{ label: 'About Us' }]}
      />

      {/* Company Intro & Our Story (Split Layout) */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="font-heading text-xs font-bold tracking-[0.14em] text-accent-text uppercase">
              Our Story
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Built on Engineering Discipline and Business Clarity
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted">
              {COMPANY.fullName} was founded around a straightforward observation: businesses rarely struggle because they lack ideas—they struggle when technology becomes fragmented, overly complex, or disconnected from real customer outcomes.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted">
              We bring together web developers, software engineers, mobile specialists, UI/UX designers, and cloud advisors under one collaborative roof. Whether supporting a founder launching an initial platform or advising an established team modernizing core workflows, we focus on clean architecture, transparent milestones, and software built to endure.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/services"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-navy px-6 text-sm font-semibold text-white transition hover:bg-navy-light"
              >
                <span>Explore Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/portfolio"
                className="inline-flex min-h-[46px] items-center rounded-lg border border-surface-border bg-white px-6 text-sm font-semibold text-navy transition hover:border-navy/30 hover:bg-surface"
              >
                View Sample Work
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-surface-border bg-surface shadow-sm">
              <img
                src="/images/about-studio.jpg"
                alt="Engineers and designers discussing digital architecture around a conference table"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="border-y border-surface-border bg-surface py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <div className="rounded-2xl border border-surface-border bg-white p-8 sm:p-10">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft text-accent-text">
              <Target className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="mt-6 font-heading text-2xl font-bold text-navy">Our Mission</h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              To empower organizations of every size with practical, scalable, and thoughtfully designed digital solutions—combining modern software engineering with clear communication and dependable execution.
            </p>
          </div>
          <div className="rounded-2xl border border-surface-border bg-white p-8 sm:p-10">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-white">
              <Eye className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="mt-6 font-heading text-2xl font-bold text-navy">Our Vision</h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              To be recognized as a trusted international technology partner where innovation serves clarity, every interface respects its users, and digital infrastructure enables lasting business growth.
            </p>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-heading text-xs font-bold tracking-[0.14em] text-accent-text uppercase">
              Our Values
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Principles That Guide Every Engagement
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {COMPANY_VALUES.map((value, idx) => (
              <div key={value.title} className="rounded-xl border border-surface-border bg-surface p-6">
                <span className="font-heading text-sm font-bold text-accent-text">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 font-heading text-lg font-bold text-navy">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach (Split Layout) */}
      <section className="border-y border-surface-border bg-surface py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="order-2 lg:order-1 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-surface-border bg-white shadow-sm">
              <img
                src="/images/project-saas.jpg"
                alt="Structured digital product planning workspace interface"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
          <div className="order-1 lg:order-2 lg:col-span-7">
            <p className="font-heading text-xs font-bold tracking-[0.14em] text-accent-text uppercase">
              Our Approach
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              Structured, Transparent, and Built Around Outcomes
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Every project progresses through four predictable phases so stakeholders always understand what is being built, why each technical choice was made, and what comes next.
            </p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {PROCESS_STEPS.map((step) => (
                <li key={step.step} className="flex items-start gap-3 rounded-lg bg-white p-4 border border-surface-border">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent-text" aria-hidden="true" />
                  <div>
                    <span className="block font-heading text-sm font-bold text-navy">
                      {step.step}. {step.title}
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed text-muted">
                      {step.description}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-heading text-xs font-bold tracking-[0.14em] text-accent-text uppercase">
              Why Choose Us
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">
              A Dependable Partner From Strategy to Launch
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE.map((feature) => (
              <div key={feature.title} className="rounded-xl border border-surface-border p-6">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-surface text-navy">
                  <ServiceIcon name={feature.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-heading text-lg font-bold text-navy">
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

      <CtaBanner />
    </>
  );
}

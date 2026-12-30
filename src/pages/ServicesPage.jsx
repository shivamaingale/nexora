import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { PageHero } from '../components/PageHero';
import { ServiceIcon } from '../components/ServiceIcon';
import { CtaBanner } from '../components/CtaBanner';
import { SERVICES, TECHNOLOGIES } from '../data/services';
import { PROCESS_STEPS } from '../data/company';

export function ServicesPage() {
  return (
    <>
      <PageMeta
        title="Services"
        description="Explore NEXORA Technologies services: Web Development, Software Development, Mobile App Development, UI/UX Design, IT Consulting, and Cloud Solutions."
        canonicalPath="/services"
      />

      <PageHero
        eyebrow="Our Capabilities"
        title="Digital Services Designed to Scale With Your Business"
        description="From strategy and interface craft to custom software, mobile applications, and resilient cloud architecture—explore how NEXORA partners across the entire product lifecycle."
        breadcrumbs={[{ label: 'Services' }]}
        actions={
          <Link
            to="/get-a-quote"
            className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-accent px-6 text-sm font-semibold text-navy transition hover:bg-accent-hover"
          >
            <span>Request a Project Estimate</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />

      {/* Detailed Service Blocks */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
          {SERVICES.map((service, index) => {
            const isEven = index % 2 === 1;
            return (
              <article
                key={service.id}
                className="grid items-center gap-10 rounded-2xl border border-surface-border bg-white p-6 sm:p-10 lg:grid-cols-12"
              >
                <div className={`lg:col-span-6 ${isEven ? 'lg:order-2' : ''}`}>
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft text-accent-text">
                    <ServiceIcon name={service.icon} className="h-6 w-6" />
                  </div>
                  <h2 className="mt-5 font-heading text-2xl font-extrabold text-navy sm:text-3xl">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-muted">
                    {service.description}
                  </p>
                  <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                    {service.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-ink">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent-text"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-navy px-5 text-sm font-semibold text-white transition hover:bg-navy-light"
                    >
                      <span>Explore {service.title}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <span className="text-xs font-medium text-muted">
                      Typical timeline: {service.timeline}
                    </span>
                  </div>
                </div>

                <div className={`lg:col-span-6 ${isEven ? 'lg:order-1' : ''}`}>
                  <div className="overflow-hidden rounded-xl border border-surface-border bg-surface">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Process Strip */}
      <section className="border-y border-surface-border bg-surface py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-heading text-xs font-bold tracking-[0.14em] text-accent-text uppercase">
              How We Work
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold text-navy">
              Predictable Execution at Every Stage
            </h2>
          </div>
          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item) => (
              <li key={item.step} className="rounded-xl border border-surface-border bg-white p-6">
                <span className="font-heading text-2xl font-extrabold text-accent-text">
                  {item.step}
                </span>
                <h3 className="mt-3 font-heading text-lg font-bold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm text-muted">{item.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-heading text-2xl font-extrabold text-navy sm:text-3xl">
              Core Technologies
            </h2>
            <p className="mt-2 text-sm text-muted">
              Dependable ecosystems chosen for performance, security, and hiring accessibility.
            </p>
          </div>
          <ul className="mt-8 flex flex-wrap gap-3">
            {TECHNOLOGIES.map((tech) => (
              <li
                key={tech.name}
                className="rounded-lg border border-surface-border bg-surface px-4 py-2.5 text-sm font-semibold text-navy"
              >
                {tech.name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}

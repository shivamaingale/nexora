import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { PageHero } from '../components/PageHero';
import { ServiceIcon } from '../components/ServiceIcon';
import { CtaBanner } from '../components/CtaBanner';
import { SERVICES } from '../data/services';

export function ServiceDetailPage({ slug }) {
  const service = SERVICES.find((s) => s.slug === slug);
  const otherServices = SERVICES.filter((s) => s.slug !== slug);

  if (!service) {
    return null;
  }

  return (
    <>
      <PageMeta
        title={service.title}
        description={service.description}
        canonicalPath={`/services/${service.slug}`}
      />

      <PageHero
        eyebrow="NEXORA Service Practice"
        title={service.title}
        description={service.tagline}
        breadcrumbs={[
          { label: 'Services', to: '/services' },
          { label: service.title },
        ]}
        actions={
          <>
            <Link
              to={`/get-a-quote?service=${encodeURIComponent(service.title)}`}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-accent px-6 text-sm font-semibold text-navy transition hover:bg-accent-hover"
            >
              <span>Discuss Your Project</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/portfolio"
              className="inline-flex min-h-[46px] items-center rounded-lg border border-navy/20 bg-white px-6 text-sm font-semibold text-navy transition hover:border-navy hover:bg-white"
            >
              See Sample Work
            </Link>
          </>
        }
      />

      {/* Overview Split */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-surface text-navy">
              <ServiceIcon name={service.icon} className="h-6 w-6" />
            </span>
            <h2 className="mt-5 font-heading text-2xl font-extrabold text-navy sm:text-3xl">
              Overview &amp; Scope
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              {service.description}
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-lg border border-surface-border bg-surface px-4 py-2.5 text-sm font-medium text-navy">
              <Clock className="h-4 w-4 text-accent-text" aria-hidden="true" />
              <span>Typical Timeline: {service.timeline}</span>
            </div>
            <h3 className="mt-8 font-heading text-lg font-bold text-navy">Key Business Benefits</h3>
            <ul className="mt-4 space-y-2.5">
              {service.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2.5 text-sm text-ink">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent-text"
                    aria-hidden="true"
                  />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-surface-border bg-surface shadow-sm">
              <img
                src={service.image}
                alt={service.imageAlt}
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables Grid */}
      <section className="border-y border-surface-border bg-surface py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-heading text-xs font-bold tracking-[0.14em] text-accent-text uppercase">
              What We Deliver
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold text-navy">
              Core {service.title} Deliverables
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {service.deliverables.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-xl border border-surface-border bg-white p-7"
              >
                <span className="font-heading text-xs font-bold tracking-wider text-accent-text uppercase">
                  Deliverable 0{idx + 1}
                </span>
                <h3 className="mt-2 font-heading text-xl font-bold text-navy">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies & Related Services */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-heading text-2xl font-bold text-navy">
                Recommended Technologies
              </h2>
              <p className="mt-2 text-sm text-muted">
                Tools selected based on your team familiarity, scale targets, and integration requirements.
              </p>
              <ul className="mt-5 flex flex-wrap gap-2.5">
                {service.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-lg border border-surface-border bg-surface px-4 py-2 text-sm font-semibold text-navy"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <h2 className="font-heading text-2xl font-bold text-navy">
                Explore Other Capabilities
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {otherServices.map((other) => (
                  <li key={other.id}>
                    <Link
                      to={`/services/${other.slug}`}
                      className="flex items-center justify-between gap-3 rounded-xl border border-surface-border bg-surface/60 px-4 py-3.5 text-sm font-semibold text-navy transition hover:border-navy/25 hover:bg-surface"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <ServiceIcon name={other.icon} className="h-4 w-4 text-accent-text" />
                        <span>{other.title}</span>
                      </span>
                      <ArrowRight className="h-4 w-4 text-muted" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        heading={`Ready to plan your ${service.title.toLowerCase()} initiative?`}
        primaryLabel="Request a Quote"
        primaryTo={`/get-a-quote?service=${encodeURIComponent(service.title)}`}
      />
    </>
  );
}

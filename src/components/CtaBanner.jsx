import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export function CtaBanner({
  heading = "Have an Idea? Let's Build Something Great.",
  description = 'Share your goals with NEXORA Technologies. We help turn complex requirements into dependable digital products, scalable software, and clear user experiences.',
  primaryLabel = 'Start Your Project',
  primaryTo = '/get-a-quote',
  secondaryLabel = 'Contact Our Team',
  secondaryTo = '/contact',
}) {
  return (
    <section className="on-dark bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-navy-light px-6 py-12 sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:px-14 lg:py-14">
          <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />
          <div className="relative max-w-2xl">
            <h2 className="font-heading text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
              {heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {description}
            </p>
          </div>
          <div className="relative mt-8 flex flex-wrap items-center gap-3.5 lg:mt-0 lg:shrink-0">
            <Link
              to={primaryTo}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-navy shadow-sm transition hover:bg-accent-hover"
            >
              <span>{primaryLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            {secondaryLabel && (
              <Link
                to={secondaryTo}
                className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                {secondaryLabel}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ServiceIcon } from './ServiceIcon';

export function ServiceCard({ service }) {
  return (
    <article className="group flex h-full flex-col rounded-xl border border-surface-border bg-white p-7 transition duration-200 hover:-translate-y-0.5 hover:border-navy/25 hover:shadow-lg hover:shadow-navy/5">
      <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-surface text-navy transition-colors duration-200 group-hover:bg-accent group-hover:text-navy">
        <ServiceIcon name={service.icon} className="h-6 w-6" />
      </div>
      <h3 className="mt-5 font-heading text-xl font-bold text-navy">
        {service.title}
      </h3>
      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
        {service.summary}
      </p>
      <div className="mt-6 pt-4 border-t border-surface-border/70">
        <Link
          to={`/services/${service.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition-colors hover:text-accent-text"
        >
          <span>Learn More</span>
          <span className="visually-hidden"> about {service.title}</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}

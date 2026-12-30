import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export function PageHero({ eyebrow, title, description, breadcrumbs = [], actions }) {
  return (
    <section className="border-b border-surface-border bg-surface bg-grid-subtle">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-muted">
              <li>
                <Link to="/" className="transition hover:text-navy">
                  Home
                </Link>
              </li>
              {breadcrumbs.map((crumb, index) => {
                const isLast = index === breadcrumbs.length - 1;
                return (
                  <li key={crumb.label} className="inline-flex items-center gap-1.5">
                    <ChevronRight className="h-3.5 w-3.5 text-muted/70" aria-hidden="true" />
                    {isLast || !crumb.to ? (
                      <span className="font-semibold text-navy" aria-current={isLast ? 'page' : undefined}>
                        {crumb.label}
                      </span>
                    ) : (
                      <Link to={crumb.to} className="transition hover:text-navy">
                        {crumb.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        )}

        <div className="max-w-3xl">
          {eyebrow && (
            <p className="font-heading text-xs font-bold tracking-[0.14em] text-accent-text uppercase">
              {eyebrow}
            </p>
          )}
          <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-navy sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          {description && (
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              {description}
            </p>
          )}
          {actions && <div className="mt-7 flex flex-wrap items-center gap-3.5">{actions}</div>}
        </div>
      </div>
    </section>
  );
}

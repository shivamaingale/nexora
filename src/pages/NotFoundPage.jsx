import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';

export function NotFoundPage() {
  return (
    <>
      <PageMeta
        title="Page Not Found (404)"
        description="The requested page could not be found on NEXORA Technologies."
      />

      <section className="bg-white bg-grid-subtle py-24 sm:py-32">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
          <p className="font-heading text-sm font-bold tracking-[0.18em] text-accent-text uppercase">
            Error 404
          </p>
          <h1 className="mt-4 font-heading text-4xl font-extrabold tracking-tight text-navy sm:text-5xl">
            Page Not Found
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted">
            The page you&apos;re looking for may have moved, been renamed, or doesn&apos;t exist. Use the links below to continue exploring NEXORA Technologies.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-navy px-6 text-sm font-semibold text-white transition hover:bg-navy-light"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Return Home</span>
            </Link>
            <Link
              to="/services"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-surface-border bg-white px-6 text-sm font-semibold text-navy transition hover:border-navy/30 hover:bg-surface"
            >
              <span>Explore Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

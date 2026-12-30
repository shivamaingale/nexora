import React from 'react';
import { PageMeta } from '../components/PageMeta';
import { PageHero } from '../components/PageHero';
import { COMPANY } from '../data/company';

export function TermsPage() {
  return (
    <>
      <PageMeta
        title="Terms & Conditions"
        description="Read the demonstration Terms & Conditions governing use of the NEXORA Technologies website."
        canonicalPath="/terms"
      />

      <PageHero
        eyebrow="Legal Documentation"
        title="Terms & Conditions"
        description="Last updated: December 2026 — Sample terms governing use of the NEXORA Technologies website."
        breadcrumbs={[{ label: 'Terms & Conditions' }]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl space-y-10 px-4 text-sm leading-relaxed text-ink/90 sm:px-6 sm:text-base lg:px-8">
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-950">
            <strong>Template Notice:</strong> These Terms &amp; Conditions are provided as sample copy for the NEXORA Technologies demonstration site and should be reviewed by legal counsel before live commercial use.
          </div>

          <section>
            <h2 className="font-heading text-2xl font-bold text-navy">1. Acceptance of Terms</h2>
            <p className="mt-3">
              By accessing or browsing this website, you acknowledge these sample terms. All portfolio items, testimonials, job openings, and contact details shown in this showcase are clearly labeled as illustrative demonstration content.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-bold text-navy">2. Intellectual Property</h2>
            <p className="mt-3">
              The NEXORA name, geometric N emblem, copy, layouts, and custom graphics presented on this website are prepared for {COMPANY.fullName}. Unauthorized commercial reproduction prior to formal assignment or licensing is prohibited.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-bold text-navy">3. No Binding Service Offer</h2>
            <p className="mt-3">
              Descriptions of services, indicative timelines, and sample case studies are informational only. Actual project scope, pricing, service levels, and confidentiality obligations are established strictly through signed written agreements.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-bold text-navy">4. Limitation of Liability</h2>
            <p className="mt-3">
              This demonstration website is provided &ldquo;as is&rdquo; without warranties regarding uninterrupted availability or live email submission. {COMPANY.fullName} assumes no liability for actions taken solely on sample demonstration content.
            </p>
          </section>
        </div>
      </section>
    </>
  );
}

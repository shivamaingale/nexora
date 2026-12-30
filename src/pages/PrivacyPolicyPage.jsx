import React from 'react';
import { PageMeta } from '../components/PageMeta';
import { PageHero } from '../components/PageHero';
import { COMPANY } from '../data/company';

export function PrivacyPolicyPage() {
  return (
    <>
      <PageMeta
        title="Privacy Policy"
        description="Read the demonstration privacy policy for NEXORA Technologies outlining how local form inputs and visitor preferences are handled."
        canonicalPath="/privacy-policy"
      />

      <PageHero
        eyebrow="Legal Documentation"
        title="Privacy Policy"
        description="Last updated: December 2026 — Demonstration legal policy template for NEXORA Technologies."
        breadcrumbs={[{ label: 'Privacy Policy' }]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl space-y-10 px-4 text-sm leading-relaxed text-ink/90 sm:px-6 sm:text-base lg:px-8">
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-950">
            <strong>Template Notice:</strong> This policy is a sample document prepared for the frontend demonstration website. Before commercial launch, consult qualified legal counsel to tailor it to your jurisdiction and actual data processing systems.
          </div>

          <section>
            <h2 className="font-heading text-2xl font-bold text-navy">1. Overview</h2>
            <p className="mt-3">
              {COMPANY.fullName} respects the privacy of visitors, prospective clients, and job applicants. This Privacy Policy explains what information may be entered on this website and how it is handled during demonstration use.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-bold text-navy">2. Information Collected Locally</h2>
            <p className="mt-3">
              In this frontend demonstration build, forms across Contact Us, Get a Quote, Careers, and Newsletter subscription do <strong>not</strong> transmit data to an external server or send emails. Instead, entries are stored locally in your browser&apos;s <code>localStorage</code> so you can verify form validation and submission flows.
            </p>
            <p className="mt-3">
              You may clear locally stored demonstration data at any time through your browser&apos;s site storage settings.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-bold text-navy">3. Production Integration Considerations</h2>
            <p className="mt-3">
              When {COMPANY.fullName} connects backend APIs, email delivery providers, analytics tools, or applicant tracking systems, this policy should be updated to describe specific retention periods, encryption safeguards, third-party processors, and user access or deletion rights.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-2xl font-bold text-navy">4. Contact</h2>
            <p className="mt-3">
              For privacy-related demonstration enquiries, please reference <strong>{COMPANY.email}</strong> (demonstration address) or visit our Contact Us page.
            </p>
          </section>
        </div>
      </section>
    </>
  );
}

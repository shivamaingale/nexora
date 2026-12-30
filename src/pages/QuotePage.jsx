import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Info, ShieldCheck, Clock, Users } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { PageHero } from '../components/PageHero';
import { SERVICES } from '../data/services';
import { loadEntries, saveEntry } from '../utils/storage';

const BUDGET_OPTIONS = [
  'Under $5,000',
  '$5,000 – $15,000',
  '$15,000 – $40,000',
  '$40,000 – $100,000',
  '$100,000+',
  'To be discussed',
];

const TIMELINE_OPTIONS = [
  'Immediate (within 2–4 weeks)',
  '1–3 months',
  '3–6 months',
  '6+ months / Phased roadmap',
  'Flexible / Exploring options',
];

export function QuotePage() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') || '';

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    service: SERVICES.some((s) => s.title === initialService) ? initialService : '',
    budget: '',
    timeline: '',
    description: '',
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(null);
  const [savedCount, setSavedCount] = useState(() => loadEntries('quotes').length);

  const validate = (values) => {
    const next = {};
    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!values.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Please enter a valid business email address.';
    }
    if (!values.phone.trim() || values.phone.replace(/\D/g, '').length < 7) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!values.company.trim()) {
      next.company = 'Please enter your company or organization name.';
    }
    if (!values.service) {
      next.service = 'Please choose the primary service required.';
    }
    if (!values.budget) {
      next.budget = 'Please select an estimated budget range.';
    }
    if (!values.timeline) {
      next.timeline = 'Please select your target project timeline.';
    }
    if (!values.description.trim() || values.description.trim().length < 25) {
      next.description = 'Please describe your project goals (at least 25 characters).';
    }
    return next;
  };

  const handleFieldChange = (field, value) => {
    const nextForm = { ...form, [field]: value };
    setForm(nextForm);
    if (errors[field]) {
      const check = validate(nextForm);
      if (!check[field]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
    }
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const check = validate(form);
    setErrors((prev) => ({ ...prev, [field]: check[field] }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    setTouched({
      fullName: true,
      email: true,
      phone: true,
      company: true,
      service: true,
      budget: true,
      timeline: true,
      description: true,
    });

    const firstKey = Object.keys(validationErrors).find((k) => validationErrors[k]);
    if (firstKey) {
      document.getElementById(`quote-${firstKey}`)?.focus();
      return;
    }

    const result = saveEntry('quotes', {
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      company: form.company.trim(),
      service: form.service,
      budget: form.budget,
      timeline: form.timeline,
      description: form.description.trim(),
    });

    if (result.ok) {
      setSubmitted(result.record);
      setSavedCount(result.count);
      setForm({
        fullName: '',
        email: '',
        phone: '',
        company: '',
        service: '',
        budget: '',
        timeline: '',
        description: '',
      });
      setTouched({});
      setErrors({});
    }
  };

  return (
    <>
      <PageMeta
        title="Get a Quote"
        description="Request a tailored project proposal and estimate from NEXORA Technologies for web development, custom software, mobile apps, UI/UX design, consulting, or cloud solutions."
        canonicalPath="/get-a-quote"
      />

      <PageHero
        eyebrow="Start Your Project"
        title="Request a Project Quote"
        description="Share your scope, timeline, and objectives below. We structure every proposal around clear deliverables, pragmatic architecture, and realistic milestones."
        breadcrumbs={[{ label: 'Get a Quote' }]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-8">
            <div className="mb-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
              <p>
                <strong>Frontend Demo Notice:</strong> Submitting this form validates all fields and stores your enquiry in LocalStorage ({savedCount} saved {savedCount === 1 ? 'enquiry' : 'enquiries'}). Connect a backend API or email gateway before accepting live client requests.
              </p>
            </div>

            {submitted && (
              <div
                role="status"
                aria-live="polite"
                className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-sm text-emerald-950"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
                  <div>
                    <p className="font-heading font-bold">
                      Quote enquiry saved locally — Reference {submitted.id}
                    </p>
                    <p className="mt-1">
                      Thank you, {submitted.fullName} ({submitted.company}). Your {submitted.service} enquiry with budget {submitted.budget} was recorded locally in your browser.
                    </p>
                  </div>
                </div>
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-6 rounded-2xl border border-surface-border bg-white p-6 sm:p-8"
              aria-label="Project quote request form"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="quote-fullName" className="block text-sm font-semibold text-navy">
                    Full Name <span aria-hidden="true" className="text-accent-text">*</span>
                  </label>
                  <input
                    id="quote-fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    required
                    value={form.fullName}
                    onChange={(e) => handleFieldChange('fullName', e.target.value)}
                    onBlur={() => handleBlur('fullName')}
                    aria-invalid={Boolean(touched.fullName && errors.fullName)}
                    aria-describedby={errors.fullName ? 'quote-fullName-err' : undefined}
                    className="nexora-field mt-1.5 min-h-[48px] w-full rounded-lg border border-surface-border bg-white px-4 text-sm text-ink transition focus:border-navy"
                  />
                  {touched.fullName && errors.fullName && (
                    <p id="quote-fullName-err" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="quote-email" className="block text-sm font-semibold text-navy">
                    Email <span aria-hidden="true" className="text-accent-text">*</span>
                  </label>
                  <input
                    id="quote-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    spellCheck="false"
                    required
                    value={form.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    onBlur={() => handleBlur('email')}
                    aria-invalid={Boolean(touched.email && errors.email)}
                    aria-describedby={errors.email ? 'quote-email-err' : undefined}
                    className="nexora-field mt-1.5 min-h-[48px] w-full rounded-lg border border-surface-border bg-white px-4 text-sm text-ink transition focus:border-navy"
                  />
                  {touched.email && errors.email && (
                    <p id="quote-email-err" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="quote-phone" className="block text-sm font-semibold text-navy">
                    Phone <span aria-hidden="true" className="text-accent-text">*</span>
                  </label>
                  <input
                    id="quote-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    value={form.phone}
                    onChange={(e) => handleFieldChange('phone', e.target.value)}
                    onBlur={() => handleBlur('phone')}
                    aria-invalid={Boolean(touched.phone && errors.phone)}
                    aria-describedby={errors.phone ? 'quote-phone-err' : undefined}
                    className="nexora-field mt-1.5 min-h-[48px] w-full rounded-lg border border-surface-border bg-white px-4 text-sm text-ink transition focus:border-navy"
                  />
                  {touched.phone && errors.phone && (
                    <p id="quote-phone-err" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="quote-company" className="block text-sm font-semibold text-navy">
                    Company Name <span aria-hidden="true" className="text-accent-text">*</span>
                  </label>
                  <input
                    id="quote-company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    required
                    value={form.company}
                    onChange={(e) => handleFieldChange('company', e.target.value)}
                    onBlur={() => handleBlur('company')}
                    aria-invalid={Boolean(touched.company && errors.company)}
                    aria-describedby={errors.company ? 'quote-company-err' : undefined}
                    className="nexora-field mt-1.5 min-h-[48px] w-full rounded-lg border border-surface-border bg-white px-4 text-sm text-ink transition focus:border-navy"
                  />
                  {touched.company && errors.company && (
                    <p id="quote-company-err" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.company}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-3">
                <div>
                  <label htmlFor="quote-service" className="block text-sm font-semibold text-navy">
                    Service Required <span aria-hidden="true" className="text-accent-text">*</span>
                  </label>
                  <select
                    id="quote-service"
                    name="service"
                    required
                    value={form.service}
                    onChange={(e) => handleFieldChange('service', e.target.value)}
                    onBlur={() => handleBlur('service')}
                    aria-invalid={Boolean(touched.service && errors.service)}
                    aria-describedby={errors.service ? 'quote-service-err' : undefined}
                    className="nexora-field mt-1.5 min-h-[48px] w-full rounded-lg border border-surface-border bg-white px-3 text-sm text-ink transition focus:border-navy"
                  >
                    <option value="">Select service...</option>
                    {SERVICES.map((service) => (
                      <option key={service.id} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                    <option value="Multiple Services">Multiple Services</option>
                  </select>
                  {touched.service && errors.service && (
                    <p id="quote-service-err" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.service}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="quote-budget" className="block text-sm font-semibold text-navy">
                    Estimated Budget <span aria-hidden="true" className="text-accent-text">*</span>
                  </label>
                  <select
                    id="quote-budget"
                    name="budget"
                    required
                    value={form.budget}
                    onChange={(e) => handleFieldChange('budget', e.target.value)}
                    onBlur={() => handleBlur('budget')}
                    aria-invalid={Boolean(touched.budget && errors.budget)}
                    aria-describedby={errors.budget ? 'quote-budget-err' : undefined}
                    className="nexora-field mt-1.5 min-h-[48px] w-full rounded-lg border border-surface-border bg-white px-3 text-sm text-ink transition focus:border-navy"
                  >
                    <option value="">Select budget...</option>
                    {BUDGET_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {touched.budget && errors.budget && (
                    <p id="quote-budget-err" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.budget}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="quote-timeline" className="block text-sm font-semibold text-navy">
                    Project Timeline <span aria-hidden="true" className="text-accent-text">*</span>
                  </label>
                  <select
                    id="quote-timeline"
                    name="timeline"
                    required
                    value={form.timeline}
                    onChange={(e) => handleFieldChange('timeline', e.target.value)}
                    onBlur={() => handleBlur('timeline')}
                    aria-invalid={Boolean(touched.timeline && errors.timeline)}
                    aria-describedby={errors.timeline ? 'quote-timeline-err' : undefined}
                    className="nexora-field mt-1.5 min-h-[48px] w-full rounded-lg border border-surface-border bg-white px-3 text-sm text-ink transition focus:border-navy"
                  >
                    <option value="">Select timeline...</option>
                    {TIMELINE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {touched.timeline && errors.timeline && (
                    <p id="quote-timeline-err" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.timeline}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="quote-description" className="block text-sm font-semibold text-navy">
                  Project Description <span aria-hidden="true" className="text-accent-text">*</span>
                </label>
                <p id="quote-description-hint" className="mt-0.5 text-xs text-muted">
                  Outline your core goals, target users, key features, or existing systems to integrate with.
                </p>
                <textarea
                  id="quote-description"
                  name="description"
                  rows={6}
                  required
                  value={form.description}
                  onChange={(e) => handleFieldChange('description', e.target.value)}
                  onBlur={() => handleBlur('description')}
                  aria-invalid={Boolean(touched.description && errors.description)}
                  aria-describedby={`quote-description-hint${errors.description ? ' quote-description-err' : ''}`}
                  className="nexora-field mt-1.5 w-full rounded-lg border border-surface-border bg-white px-4 py-3 text-sm text-ink transition focus:border-navy"
                />
                {touched.description && errors.description && (
                  <p id="quote-description-err" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.description}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[50px] w-full items-center justify-center rounded-lg bg-accent px-8 text-sm font-semibold text-navy transition hover:bg-accent-hover sm:w-auto cursor-pointer"
              >
                Submit Quote Request (Demo)
              </button>
            </form>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-2xl border border-surface-border bg-surface p-7">
              <h2 className="font-heading text-xl font-bold text-navy">What Happens Next</h2>
              <ol className="mt-5 space-y-5 text-sm">
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy text-xs font-bold text-white">
                    1
                  </span>
                  <div>
                    <p className="font-heading font-bold text-navy">Scope Review</p>
                    <p className="mt-0.5 text-muted">
                      Our architects examine your requirements, timeline, and technical priorities.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy text-xs font-bold text-white">
                    2
                  </span>
                  <div>
                    <p className="font-heading font-bold text-navy">Discovery Call</p>
                    <p className="mt-0.5 text-muted">
                      A focused session to align on deliverables, milestones, and integration details.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy text-xs font-bold text-white">
                    3
                  </span>
                  <div>
                    <p className="font-heading font-bold text-navy">Tailored Proposal</p>
                    <p className="mt-0.5 text-muted">
                      Clear written estimate covering approach, phased schedule, and investment options.
                    </p>
                  </div>
                </li>
              </ol>
            </div>

            <div className="space-y-4 rounded-2xl border border-surface-border bg-white p-7 text-sm">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 text-accent-text" aria-hidden="true" />
                <span className="font-semibold text-navy">Confidential Discovery Process</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-accent-text" aria-hidden="true" />
                <span className="font-semibold text-navy">Structured Phased Milestones</span>
              </div>
              <div className="flex items-center gap-3">
                <Users className="h-5 w-5 text-accent-text" aria-hidden="true" />
                <span className="font-semibold text-navy">Direct Engineering Collaboration</span>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

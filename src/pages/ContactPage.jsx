import React, { useState } from 'react';
import { Mail, MapPin, Clock, CheckCircle2, Info, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { PageHero } from '../components/PageHero';
import { COMPANY } from '../data/company';
import { SERVICES } from '../data/services';
import { loadEntries, saveEntry } from '../utils/storage';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  subject: '',
  service: '',
  message: '',
};

export function ContactPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(null);
  const [savedCount, setSavedCount] = useState(() => loadEntries('contact').length);

  const validate = (values) => {
    const next = {};
    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!values.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!values.phone.trim() || values.phone.replace(/\D/g, '').length < 7) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!values.subject.trim() || values.subject.trim().length < 3) {
      next.subject = 'Please enter a short subject line.';
    }
    if (!values.service) {
      next.service = 'Please select the service you are interested in.';
    }
    if (!values.message.trim() || values.message.trim().length < 15) {
      next.message = 'Please enter a message of at least 15 characters.';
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
      subject: true,
      service: true,
      message: true,
    });

    const firstKey = Object.keys(validationErrors).find((k) => validationErrors[k]);
    if (firstKey) {
      const targetMap = {
        fullName: 'contact-full-name',
        email: 'contact-email',
        phone: 'contact-phone',
        subject: 'contact-subject',
        service: 'contact-service',
        message: 'contact-message',
      };
      document.getElementById(targetMap[firstKey])?.focus();
      return;
    }

    const result = saveEntry('contact', {
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      subject: form.subject.trim(),
      service: form.service,
      message: form.message.trim(),
    });

    if (result.ok) {
      setSubmitted(result.record);
      setSavedCount(result.count);
      setForm(INITIAL_FORM);
      setTouched({});
      setErrors({});
    }
  };

  return (
    <>
      <PageMeta
        title="Contact Us"
        description="Get in touch with NEXORA Technologies to discuss web development, software engineering, mobile applications, UI/UX design, IT consulting, or cloud solutions."
        canonicalPath="/contact"
      />

      <PageHero
        eyebrow="Contact Us"
        title="Let's Start a Conversation"
        description="Have a question about our services, partnership opportunities, or an upcoming digital initiative? Reach out and our team will respond promptly."
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Contact Information Sidebar */}
          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-surface-border bg-surface p-7 sm:p-8">
              <h2 className="font-heading text-2xl font-bold text-navy">
                {COMPANY.fullName}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                We collaborate with startups, small businesses, enterprises, and entrepreneurs to build clear, scalable software solutions.
              </p>

              <ul className="mt-7 space-y-5 text-sm">
                <li className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-accent-text shadow-xs">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block font-heading font-bold text-navy">Email</span>
                    <a
                      href={`mailto:${COMPANY.email}`}
                      className="text-muted transition hover:text-navy"
                    >
                      {COMPANY.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-accent-text shadow-xs">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block font-heading font-bold text-navy">Location</span>
                    <span className="text-muted">{COMPANY.location}</span>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-accent-text shadow-xs">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block font-heading font-bold text-navy">Business Hours</span>
                    <span className="text-muted">{COMPANY.availability}</span>
                  </div>
                </li>
              </ul>

              <div className="mt-7 rounded-lg border border-surface-border bg-white p-4 text-xs leading-relaxed text-muted">
                <strong className="font-semibold text-navy">Note:</strong> {COMPANY.demoNotice}
              </div>
            </div>

            <div className="rounded-2xl bg-navy p-7 text-white">
              <h3 className="font-heading text-lg font-bold text-white">
                Need a Detailed Project Estimate?
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                Share your scope, target timeline, and budget range using our structured quote form.
              </p>
              <Link
                to="/get-a-quote"
                className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-accent px-5 text-sm font-semibold text-navy transition hover:bg-accent-hover"
              >
                <span>Go to Get a Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </aside>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <h2 className="font-heading text-2xl font-bold text-navy">Send Us a Message</h2>
            <p className="mt-2 text-sm text-muted">
              All fields marked with <span aria-hidden="true">*</span> are required.
            </p>

            <div className="mt-5 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
              <p>
                <strong>Local Demo Storage:</strong> This form validates input and saves submissions to your browser&apos;s LocalStorage ({savedCount} saved {savedCount === 1 ? 'message' : 'messages'}). It does not send emails without a connected backend email service.
              </p>
            </div>

            {submitted && (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-sm text-emerald-950"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
                  <div>
                    <p className="font-heading font-bold">Message saved locally (Demo)</p>
                    <p className="mt-1">
                      Thank you, {submitted.fullName}. Your enquiry regarding &ldquo;{submitted.subject}&rdquo; was recorded with reference <code>{submitted.id}</code>. No email was transmitted.
                    </p>
                  </div>
                </div>
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-7 space-y-6 rounded-2xl border border-surface-border bg-white p-6 sm:p-8"
              aria-label="Contact form"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-full-name" className="block text-sm font-semibold text-navy">
                    Full Name <span aria-hidden="true" className="text-accent-text">*</span>
                  </label>
                  <input
                    id="contact-full-name"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    required
                    value={form.fullName}
                    onChange={(e) => handleFieldChange('fullName', e.target.value)}
                    onBlur={() => handleBlur('fullName')}
                    aria-invalid={Boolean(touched.fullName && errors.fullName)}
                    aria-describedby={errors.fullName ? 'contact-full-name-err' : undefined}
                    className="nexora-field mt-1.5 min-h-[48px] w-full rounded-lg border border-surface-border bg-white px-4 text-sm text-ink transition focus:border-navy"
                  />
                  {touched.fullName && errors.fullName && (
                    <p id="contact-full-name-err" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-semibold text-navy">
                    Email <span aria-hidden="true" className="text-accent-text">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    spellCheck="false"
                    required
                    value={form.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    onBlur={() => handleBlur('email')}
                    aria-invalid={Boolean(touched.email && errors.email)}
                    aria-describedby={errors.email ? 'contact-email-err' : undefined}
                    className="nexora-field mt-1.5 min-h-[48px] w-full rounded-lg border border-surface-border bg-white px-4 text-sm text-ink transition focus:border-navy"
                  />
                  {touched.email && errors.email && (
                    <p id="contact-email-err" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-phone" className="block text-sm font-semibold text-navy">
                    Phone <span aria-hidden="true" className="text-accent-text">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    value={form.phone}
                    onChange={(e) => handleFieldChange('phone', e.target.value)}
                    onBlur={() => handleBlur('phone')}
                    aria-invalid={Boolean(touched.phone && errors.phone)}
                    aria-describedby={errors.phone ? 'contact-phone-err' : undefined}
                    className="nexora-field mt-1.5 min-h-[48px] w-full rounded-lg border border-surface-border bg-white px-4 text-sm text-ink transition focus:border-navy"
                  />
                  {touched.phone && errors.phone && (
                    <p id="contact-phone-err" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-service" className="block text-sm font-semibold text-navy">
                    Service Interested In <span aria-hidden="true" className="text-accent-text">*</span>
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    required
                    value={form.service}
                    onChange={(e) => handleFieldChange('service', e.target.value)}
                    onBlur={() => handleBlur('service')}
                    aria-invalid={Boolean(touched.service && errors.service)}
                    aria-describedby={errors.service ? 'contact-service-err' : undefined}
                    className="nexora-field mt-1.5 min-h-[48px] w-full rounded-lg border border-surface-border bg-white px-4 text-sm text-ink transition focus:border-navy"
                  >
                    <option value="">Select a service...</option>
                    {SERVICES.map((service) => (
                      <option key={service.id} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                    <option value="General Enquiry">General Enquiry</option>
                  </select>
                  {touched.service && errors.service && (
                    <p id="contact-service-err" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.service}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-sm font-semibold text-navy">
                  Subject <span aria-hidden="true" className="text-accent-text">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => handleFieldChange('subject', e.target.value)}
                  onBlur={() => handleBlur('subject')}
                  aria-invalid={Boolean(touched.subject && errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-err' : undefined}
                  className="nexora-field mt-1.5 min-h-[48px] w-full rounded-lg border border-surface-border bg-white px-4 text-sm text-ink transition focus:border-navy"
                />
                {touched.subject && errors.subject && (
                  <p id="contact-subject-err" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-semibold text-navy">
                  Message <span aria-hidden="true" className="text-accent-text">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => handleFieldChange('message', e.target.value)}
                  onBlur={() => handleBlur('message')}
                  aria-invalid={Boolean(touched.message && errors.message)}
                  aria-describedby={errors.message ? 'contact-message-err' : undefined}
                  placeholder="How can NEXORA help your team?"
                  className="nexora-field mt-1.5 w-full rounded-lg border border-surface-border bg-white px-4 py-3 text-sm text-ink transition focus:border-navy"
                />
                {touched.message && errors.message && (
                  <p id="contact-message-err" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex min-h-[50px] w-full items-center justify-center rounded-lg bg-accent px-7 text-sm font-semibold text-navy transition hover:bg-accent-hover sm:w-auto cursor-pointer"
              >
                Send Message (Demo)
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

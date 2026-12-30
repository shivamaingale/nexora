import React, { useMemo, useRef, useState } from 'react';
import { Briefcase, MapPin, Clock, CheckCircle2, Info, Sparkles, BookOpen, HeartHandshake } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { PageHero } from '../components/PageHero';
import { JOBS, JOB_CATEGORIES } from '../data/company';
import { loadEntries, saveEntry } from '../utils/storage';

const CULTURE_POINTS = [
  {
    icon: Sparkles,
    title: 'Ownership & Craft',
    description: 'We care deeply about maintainable code, accessible interfaces, and solving real problems cleanly.',
  },
  {
    icon: BookOpen,
    title: 'Continuous Learning',
    description: 'Regular code walkthroughs, design critiques, and space to deepen skills across modern stacks.',
  },
  {
    icon: HeartHandshake,
    title: 'Calm, Collaborative Culture',
    description: 'Respectful feedback, sustainable delivery rhythms, and transparent cross-functional teamwork.',
  },
];

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  position: JOBS[0].title,
  experience: '',
  resumeName: '',
  message: '',
};

export function CareersPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(null);
  const [savedCount, setSavedCount] = useState(() => loadEntries('careers').length);
  const formRef = useRef(null);
  const fileInputRef = useRef(null);

  const filteredJobs = useMemo(() => {
    if (selectedCategory === 'All') return JOBS;
    return JOBS.filter((job) => job.category === selectedCategory);
  }, [selectedCategory]);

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
    if (!values.position.trim()) {
      next.position = 'Please select a position.';
    }
    if (!values.experience.trim()) {
      next.experience = 'Please select your experience level.';
    }
    if (!values.resumeName) {
      next.resume = 'Please attach a sample resume filename (PDF, DOC, or DOCX).';
    }
    if (!values.message.trim() || values.message.trim().length < 15) {
      next.message = 'Please share a brief note (at least 15 characters) about your background.';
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

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) {
      handleFieldChange('resumeName', '');
      return;
    }
    const allowed = /\.(pdf|doc|docx)$/i;
    if (!allowed.test(file.name)) {
      setErrors((prev) => ({ ...prev, resume: 'Accepted formats: PDF, DOC, or DOCX.' }));
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, resume: 'File size must be under 5 MB.' }));
      return;
    }
    setForm((prev) => ({ ...prev, resumeName: `${file.name} (${Math.max(1, Math.round(file.size / 1024))} KB)` }));
    setErrors((prev) => ({ ...prev, resume: undefined }));
  };

  const handleApplyClick = (jobTitle) => {
    setForm((prev) => ({ ...prev, position: jobTitle }));
    setSubmitted(null);
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => {
      document.getElementById('career-full-name')?.focus();
    }, 400);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    setTouched({
      fullName: true,
      email: true,
      phone: true,
      position: true,
      experience: true,
      resume: true,
      message: true,
    });

    const firstErrorKey = Object.keys(validationErrors).find((k) => validationErrors[k]);
    if (firstErrorKey) {
      const targetMap = {
        fullName: 'career-full-name',
        email: 'career-email',
        phone: 'career-phone',
        position: 'career-position',
        experience: 'career-experience',
        resume: 'career-resume',
        message: 'career-message',
      };
      document.getElementById(targetMap[firstErrorKey])?.focus();
      return;
    }

    const result = saveEntry('careers', {
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      position: form.position,
      experience: form.experience,
      resumeFile: form.resumeName,
      message: form.message.trim(),
    });

    if (result.ok) {
      setSubmitted(result.record);
      setSavedCount(result.count);
      setForm(INITIAL_FORM);
      setTouched({});
      setErrors({});
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <>
      <PageMeta
        title="Careers"
        description="Explore open career opportunities at NEXORA Technologies across frontend, backend, Python, software engineering, and UI/UX design."
        canonicalPath="/careers"
      />

      <PageHero
        eyebrow="Careers at NEXORA"
        title="Build Meaningful Software With People Who Care About Craft"
        description="We look for thoughtful engineers, designers, and problem solvers who value clarity, continuous growth, and dependable teamwork."
        breadcrumbs={[{ label: 'Careers' }]}
      />

      {/* Culture / Why Work With Us */}
      <section className="border-b border-surface-border bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-heading text-xs font-bold tracking-[0.14em] text-accent-text uppercase">
              Why Work With Us
            </p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold text-navy">
              An Environment Built for Focused, High-Quality Work
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {CULTURE_POINTS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-xl border border-surface-border bg-surface p-7">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-white text-navy shadow-xs">
                    <Icon className="h-5 w-5 text-accent-text" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-heading text-lg font-bold text-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="border-b border-surface-border bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-heading text-xs font-bold tracking-[0.14em] text-accent-text uppercase">
                Open Roles
              </p>
              <h2 className="mt-2 font-heading text-3xl font-extrabold text-navy">
                Available Sample Positions
              </h2>
            </div>

            <div role="group" aria-label="Filter jobs by category" className="flex flex-wrap gap-2">
              {JOB_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`min-h-[40px] rounded-full px-4 text-xs font-semibold transition sm:text-sm cursor-pointer ${
                      active
                        ? 'bg-navy text-white'
                        : 'border border-surface-border bg-white text-ink hover:border-navy/30'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <ul className="mt-10 space-y-4">
            {filteredJobs.map((job) => (
              <li
                key={job.id}
                className="flex flex-col gap-6 rounded-xl border border-surface-border bg-white p-6 transition hover:border-navy/25 hover:shadow-sm lg:flex-row lg:items-center lg:justify-between"
              >
                <div className="max-w-3xl">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-muted">
                    <span className="rounded-full bg-accent-soft px-3 py-1 font-semibold text-accent-text">
                      {job.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {job.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                      {job.type}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {job.experience}
                    </span>
                  </div>
                  <h3 className="mt-3 font-heading text-xl font-bold text-navy">{job.title}</h3>
                  <p className="mt-2 text-sm text-muted">{job.summary}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {job.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded bg-surface px-2.5 py-1 text-xs font-medium text-navy"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="shrink-0">
                  <button
                    type="button"
                    onClick={() => handleApplyClick(job.title)}
                    className="inline-flex min-h-[46px] w-full items-center justify-center rounded-lg bg-navy px-6 text-sm font-semibold text-white transition hover:bg-navy-light lg:w-auto cursor-pointer"
                  >
                    Apply Now
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Application Form */}
      <section ref={formRef} id="apply" className="bg-white py-16 sm:py-20 scroll-mt-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="font-heading text-xs font-bold tracking-[0.14em] text-accent-text uppercase">
            Submit Application
          </p>
          <h2 className="mt-2 font-heading text-3xl font-extrabold text-navy">
            Apply to Join NEXORA Technologies
          </h2>
          <p className="mt-3 text-sm text-muted">
            All fields marked with <span aria-hidden="true">*</span> are required.
          </p>

          <div className="mt-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
            <p>
              <strong>Frontend Demo Notice:</strong> This application form validates your input and saves application metadata locally in your browser&apos;s LocalStorage ({savedCount} saved {savedCount === 1 ? 'entry' : 'entries'}). Actual candidate submissions and resume file uploads require backend server integration.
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
                  <p className="font-heading font-bold">
                    Application recorded locally for {submitted.position}
                  </p>
                  <p className="mt-1">
                    Thank you, {submitted.fullName}. Reference ID: <code>{submitted.id}</code>. No email or server upload was performed in this demo build.
                  </p>
                </div>
              </div>
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-8 space-y-6 rounded-2xl border border-surface-border bg-white p-6 sm:p-8"
            aria-label="Job application form"
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="career-full-name" className="block text-sm font-semibold text-navy">
                  Full Name <span aria-hidden="true" className="text-accent-text">*</span>
                </label>
                <input
                  id="career-full-name"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  required
                  value={form.fullName}
                  onChange={(e) => handleFieldChange('fullName', e.target.value)}
                  onBlur={() => handleBlur('fullName')}
                  aria-invalid={Boolean(touched.fullName && errors.fullName)}
                  aria-describedby={errors.fullName ? 'career-full-name-err' : undefined}
                  className="nexora-field mt-1.5 min-h-[48px] w-full rounded-lg border border-surface-border bg-white px-4 text-sm text-ink transition focus:border-navy"
                />
                {touched.fullName && errors.fullName && (
                  <p id="career-full-name-err" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="career-email" className="block text-sm font-semibold text-navy">
                  Email Address <span aria-hidden="true" className="text-accent-text">*</span>
                </label>
                <input
                  id="career-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  spellCheck="false"
                  required
                  value={form.email}
                  onChange={(e) => handleFieldChange('email', e.target.value)}
                  onBlur={() => handleBlur('email')}
                  aria-invalid={Boolean(touched.email && errors.email)}
                  aria-describedby={errors.email ? 'career-email-err' : undefined}
                  className="nexora-field mt-1.5 min-h-[48px] w-full rounded-lg border border-surface-border bg-white px-4 text-sm text-ink transition focus:border-navy"
                />
                {touched.email && errors.email && (
                  <p id="career-email-err" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="career-phone" className="block text-sm font-semibold text-navy">
                  Phone Number <span aria-hidden="true" className="text-accent-text">*</span>
                </label>
                <input
                  id="career-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  value={form.phone}
                  onChange={(e) => handleFieldChange('phone', e.target.value)}
                  onBlur={() => handleBlur('phone')}
                  aria-invalid={Boolean(touched.phone && errors.phone)}
                  aria-describedby={errors.phone ? 'career-phone-err' : undefined}
                  className="nexora-field mt-1.5 min-h-[48px] w-full rounded-lg border border-surface-border bg-white px-4 text-sm text-ink transition focus:border-navy"
                />
                {touched.phone && errors.phone && (
                  <p id="career-phone-err" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="career-position" className="block text-sm font-semibold text-navy">
                  Position <span aria-hidden="true" className="text-accent-text">*</span>
                </label>
                <select
                  id="career-position"
                  name="position"
                  required
                  value={form.position}
                  onChange={(e) => handleFieldChange('position', e.target.value)}
                  onBlur={() => handleBlur('position')}
                  aria-invalid={Boolean(touched.position && errors.position)}
                  className="nexora-field mt-1.5 min-h-[48px] w-full rounded-lg border border-surface-border bg-white px-4 text-sm text-ink transition focus:border-navy"
                >
                  {JOBS.map((job) => (
                    <option key={job.id} value={job.title}>
                      {job.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="career-experience" className="block text-sm font-semibold text-navy">
                  Experience Level <span aria-hidden="true" className="text-accent-text">*</span>
                </label>
                <select
                  id="career-experience"
                  name="experience"
                  required
                  value={form.experience}
                  onChange={(e) => handleFieldChange('experience', e.target.value)}
                  onBlur={() => handleBlur('experience')}
                  aria-invalid={Boolean(touched.experience && errors.experience)}
                  aria-describedby={errors.experience ? 'career-experience-err' : undefined}
                  className="nexora-field mt-1.5 min-h-[48px] w-full rounded-lg border border-surface-border bg-white px-4 text-sm text-ink transition focus:border-navy"
                >
                  <option value="">Select experience...</option>
                  <option value="0–1 years (Entry Level / Fresher)">0–1 years (Entry Level)</option>
                  <option value="1–3 years">1–3 years</option>
                  <option value="3–5 years">3–5 years</option>
                  <option value="5+ years">5+ years</option>
                </select>
                {touched.experience && errors.experience && (
                  <p id="career-experience-err" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.experience}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="career-resume" className="block text-sm font-semibold text-navy">
                  Resume Upload <span aria-hidden="true" className="text-accent-text">*</span>
                </label>
                <p id="career-resume-hint" className="mt-0.5 text-xs text-muted">
                  PDF, DOC, or DOCX (max 5 MB; stored as filename only in demo).
                </p>
                <input
                  ref={fileInputRef}
                  id="career-resume"
                  name="resume"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  required
                  onChange={handleFileChange}
                  aria-invalid={Boolean(touched.resume && errors.resume)}
                  aria-describedby={`career-resume-hint${errors.resume ? ' career-resume-err' : ''}`}
                  className="mt-1.5 block w-full rounded-lg border border-surface-border bg-surface px-3 py-2.5 text-xs text-ink file:mr-3 file:rounded-md file:border-0 file:bg-navy file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white hover:file:bg-navy-light cursor-pointer"
                />
                {form.resumeName && (
                  <p className="mt-1 text-xs font-medium text-emerald-700">Selected: {form.resumeName}</p>
                )}
                {touched.resume && errors.resume && (
                  <p id="career-resume-err" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                    {errors.resume}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="career-message" className="block text-sm font-semibold text-navy">
                Cover Message / Portfolio Links <span aria-hidden="true" className="text-accent-text">*</span>
              </label>
              <textarea
                id="career-message"
                name="message"
                rows={4}
                required
                value={form.message}
                onChange={(e) => handleFieldChange('message', e.target.value)}
                onBlur={() => handleBlur('message')}
                aria-invalid={Boolean(touched.message && errors.message)}
                aria-describedby={errors.message ? 'career-message-err' : undefined}
                placeholder="Tell us about your recent projects, strengths, or links to your GitHub/portfolio..."
                className="nexora-field mt-1.5 w-full rounded-lg border border-surface-border bg-white px-4 py-3 text-sm text-ink transition focus:border-navy"
              />
              {touched.message && errors.message && (
                <p id="career-message-err" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="inline-flex min-h-[50px] w-full items-center justify-center rounded-lg bg-accent px-6 text-sm font-semibold text-navy transition hover:bg-accent-hover sm:w-auto cursor-pointer"
            >
              Submit Application (Demo)
            </button>
          </form>
        </div>
      </section>
    </>
  );
}

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, ArrowRight, CheckCircle2 } from 'lucide-react';
import { NexoraLogo } from './NexoraLogo';
import { SERVICES } from '../data/services';
import { COMPANY } from '../data/company';
import { saveEntry } from '../utils/storage';

export function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const handleNewsletter = (event) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus({ type: 'error', message: 'Please enter a valid email address.' });
      return;
    }
    const result = saveEntry('newsletter', { email: trimmed });
    if (result.ok) {
      setEmail('');
      setStatus({
        type: 'success',
        message: 'Subscribed locally for demo purposes. Live email delivery requires a backend service.',
      });
    } else {
      setStatus({ type: 'error', message: result.error || 'Could not save subscription locally.' });
    }
  };

  return (
    <footer className="on-dark bg-navy text-white">
      {/* Newsletter Strip */}
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-12 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="max-w-lg">
            <h2 className="font-heading text-xl font-bold text-white sm:text-2xl">
              Stay ahead with NEXORA Insights
            </h2>
            <p className="mt-1.5 text-sm text-slate-300">
              Practical perspectives on software engineering, cloud strategy, and digital product design.
            </p>
          </div>
          <form onSubmit={handleNewsletter} noValidate className="w-full max-w-md" aria-label="Newsletter signup">
            <div className="flex flex-col gap-3 sm:flex-row">
              <label htmlFor="footer-newsletter-email" className="visually-hidden">
                Email address for newsletter
              </label>
              <input
                id="footer-newsletter-email"
                name="newsletter_email"
                type="email"
                autoComplete="email"
                spellCheck="false"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status.type !== 'idle') setStatus({ type: 'idle', message: '' });
                }}
                placeholder="you@company.com"
                aria-invalid={status.type === 'error'}
                aria-describedby={status.message ? 'footer-newsletter-status' : undefined}
                className="min-h-[48px] flex-1 rounded-lg border border-white/20 bg-white/10 px-4 text-sm text-white placeholder:text-slate-300/80 transition focus:border-accent focus:bg-white/15"
              />
              <button
                type="submit"
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-lg bg-accent px-5 text-sm font-semibold text-navy transition hover:bg-accent-hover cursor-pointer"
              >
                <span>Subscribe</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            {status.message && (
              <p
                id="footer-newsletter-status"
                role={status.type === 'error' ? 'alert' : 'status'}
                aria-live="polite"
                className={`mt-2.5 flex items-start gap-2 text-xs ${
                  status.type === 'error' ? 'text-orange-300' : 'text-emerald-300'
                }`}
              >
                {status.type === 'success' && (
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                )}
                <span>{status.message}</span>
              </p>
            )}
          </form>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Brand Intro */}
        <div className="lg:col-span-4">
          <Link to="/" className="inline-flex rounded-md" aria-label="NEXORA Technologies home">
            <NexoraLogo variant="dark" className="h-9" showTagline />
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
            NEXORA Technologies partners with startups, growing businesses, and enterprises to engineer dependable software, web platforms, mobile apps, and cloud solutions.
          </p>
          <p className="mt-3 text-xs font-medium text-accent">
            &ldquo;{COMPANY.tagline}&rdquo;
          </p>
          <div className="mt-6 flex items-center gap-3">
            <Link
              to="/contact"
              aria-label="Connect with NEXORA on LinkedIn (demo link to Contact)"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 transition hover:border-accent hover:bg-accent hover:text-navy"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.06 8.22C14.12 8.22 13.18 9.28 12.69 10.07V8.5H9.32C9.37 9.57 9.32 19.5 9.32 19.5H12.69V13.36C12.69 13.02 12.72 12.68 12.82 12.44C13.09 11.77 13.71 11.08 14.75 11.08C16.11 11.08 17.07 12.11 17.07 13.62V19.5H20.44V13.02Z" />
              </svg>
            </Link>
            <Link
              to="/portfolio"
              aria-label="View NEXORA engineering showcase on Portfolio"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 transition hover:border-accent hover:bg-accent hover:text-navy"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                <path d="M12 2C6.48 2 2 6.58 2 12.23C2 16.75 4.87 20.58 8.84 21.93C9.34 22.02 9.52 21.71 9.52 21.44C9.52 21.2 9.51 20.4 9.51 19.54C7 20.01 6.35 18.92 6.15 18.35C6.04 18.06 5.55 17.17 5.12 16.93C4.77 16.74 4.27 16.27 5.11 16.26C5.9 16.25 6.47 17 6.66 17.31C7.57 18.87 9.02 18.43 9.6 18.16C9.69 17.49 9.95 17.04 10.24 16.78C8.02 16.52 5.69 15.65 5.69 11.75C5.69 10.64 6.08 9.72 6.72 9.01C6.62 8.75 6.27 7.7 6.82 6.29C6.82 6.29 7.66 6.02 9.57 7.34C10.37 7.11 11.22 7 12.07 7C12.92 7 13.77 7.11 14.57 7.34C16.48 6.01 17.32 6.29 17.32 6.29C17.87 7.7 17.52 8.75 17.42 9.01C18.06 9.72 18.45 10.63 18.45 11.75C18.45 15.66 16.11 16.52 13.88 16.78C14.25 17.1 14.57 17.72 14.57 18.68C14.57 20.06 14.56 21.17 14.56 21.44C14.56 21.71 14.74 22.03 15.25 21.93C19.2 20.58 22.05 16.74 22.05 12.23C22.05 6.58 17.52 2 12 2Z" />
              </svg>
            </Link>
            <Link
              to="/insights"
              aria-label="Read NEXORA Insights updates"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 transition hover:border-accent hover:bg-accent hover:text-navy"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                <path d="M18.244 2.25H21.552L14.325 10.51L22.827 21.75H16.17L10.956 14.933L4.99 21.75H1.68L9.41 12.915L1.254 2.25H8.08L12.793 8.481L18.244 2.25ZM17.083 19.77H18.916L7.084 4.126H5.117L17.083 19.77Z" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Quick Links */}
        <div className="lg:col-span-2">
          <h3 className="font-heading text-sm font-semibold tracking-wider text-white uppercase">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
            <li><Link to="/" className="transition hover:text-white">Home</Link></li>
            <li><Link to="/about" className="transition hover:text-white">About Us</Link></li>
            <li><Link to="/portfolio" className="transition hover:text-white">Portfolio</Link></li>
            <li><Link to="/insights" className="transition hover:text-white">Insights</Link></li>
            <li><Link to="/careers" className="transition hover:text-white">Careers</Link></li>
            <li><Link to="/faq" className="transition hover:text-white">FAQ</Link></li>
            <li><Link to="/contact" className="transition hover:text-white">Contact</Link></li>
          </ul>
        </div>

        {/* Services Links */}
        <div className="lg:col-span-3">
          <h3 className="font-heading text-sm font-semibold tracking-wider text-white uppercase">
            Services
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
            {SERVICES.map((service) => (
              <li key={service.id}>
                <Link
                  to={`/services/${service.slug}`}
                  className="transition hover:text-white"
                >
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="lg:col-span-3">
          <h3 className="font-heading text-sm font-semibold tracking-wider text-white uppercase">
            Contact
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            <li className="flex items-start gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <a
                href={`mailto:${COMPANY.email}`}
                className="transition hover:text-white"
              >
                {COMPANY.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <span>{COMPANY.location} (Global Delivery)</span>
            </li>
          </ul>
          <p className="mt-3 text-xs leading-relaxed text-slate-400">
            Demo contact details for preview purposes until official business channels are configured.
          </p>
          <div className="mt-5">
            <Link
              to="/get-a-quote"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-4 text-sm font-semibold text-white transition hover:border-accent hover:bg-accent hover:text-navy"
            >
              <span>Request a Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-4 py-5 text-xs text-slate-400 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} {COMPANY.fullName}. All rights reserved. Sample corporate showcase.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy-policy" className="transition hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition hover:text-white">
              Terms &amp; Conditions
            </Link>
            <Link to="/faq" className="transition hover:text-white">
              Help &amp; FAQ
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

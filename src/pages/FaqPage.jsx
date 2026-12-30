import React, { useRef, useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { PageHero } from '../components/PageHero';
import { CtaBanner } from '../components/CtaBanner';
import { FAQS } from '../data/company';

export function FaqPage() {
  const accordionRef = useRef(null);
  const [allExpanded, setAllExpanded] = useState(false);

  const syncToggleState = () => {
    const items = accordionRef.current?.querySelectorAll('details');
    if (!items || items.length === 0) return;
    const everyOpen = Array.from(items).every((el) => el.open);
    setAllExpanded(everyOpen);
  };

  const handleToggleAll = () => {
    const items = accordionRef.current?.querySelectorAll('details');
    if (!items) return;
    const nextOpen = !allExpanded;
    items.forEach((el) => {
      el.open = nextOpen;
    });
    setAllExpanded(nextOpen);
  };

  return (
    <>
      <PageMeta
        title="Frequently Asked Questions"
        description="Find answers to common questions about NEXORA Technologies services, project timelines, custom websites, mobile apps, and how to get started."
        canonicalPath="/faq"
      />

      <PageHero
        eyebrow="Help & Support"
        title="Frequently Asked Questions"
        description="Clear answers on how NEXORA Technologies works, what we build, how timelines are structured, and how to start a conversation with our team."
        breadcrumbs={[{ label: 'FAQ' }]}
      />

      <section className="bg-white py-16 sm:py-20" aria-labelledby="faq-section-heading">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <h2 id="faq-section-heading" className="font-heading text-2xl font-bold text-navy">
              Common Questions
            </h2>
            <button
              type="button"
              onClick={handleToggleAll}
              aria-expanded={allExpanded}
              className="min-h-[40px] rounded-lg border border-surface-border bg-surface px-4 text-sm font-semibold text-navy transition hover:border-navy/30 hover:bg-white cursor-pointer"
            >
              {allExpanded ? 'Collapse all' : 'Expand all'}
            </button>
          </div>

          <div ref={accordionRef} className="nexora-accordion">
            {FAQS.map((item, idx) => (
              <details
                key={item.question}
                open={idx === 0}
                onToggle={syncToggleState}
              >
                <summary>
                  <span>{item.question}</span>
                  <ChevronDown className="accordion-chevron h-5 w-5" aria-hidden="true" />
                </summary>
                <div className="pb-6 pr-8 text-sm leading-relaxed text-muted sm:text-base">
                  <p>{item.answer}</p>
                </div>
              </details>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-xl border border-surface-border bg-surface p-7 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-heading text-lg font-bold text-navy">
                Still have a specific question?
              </h3>
              <p className="mt-1 text-sm text-muted">
                Reach out directly and we&apos;ll be happy to help clarify scope or approach.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-lg bg-navy px-5 text-sm font-semibold text-white transition hover:bg-navy-light"
            >
              <span>Contact Us</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}

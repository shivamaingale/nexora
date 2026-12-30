import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, CheckCircle2, Tag } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { PageHero } from '../components/PageHero';
import { ArticleCard } from '../components/ArticleCard';
import { CtaBanner } from '../components/CtaBanner';
import { NotFoundPage } from './NotFoundPage';
import { ARTICLES } from '../data/articles';

export function ArticleDetailPage() {
  const { slug } = useParams();
  const article = ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return <NotFoundPage />;
  }

  const related = ARTICLES.filter((a) => a.slug !== slug).slice(0, 3);

  return (
    <>
      <PageMeta
        title={article.title}
        description={article.excerpt}
        canonicalPath={`/insights/${article.slug}`}
      />

      <PageHero
        eyebrow={`NEXORA Insights · ${article.category}`}
        title={article.title}
        description={article.excerpt}
        breadcrumbs={[
          { label: 'Insights', to: '/insights' },
          { label: article.category },
        ]}
        actions={
          <Link
            to="/insights"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-navy/20 bg-white px-4 text-sm font-semibold text-navy transition hover:border-navy"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>All Articles</span>
          </Link>
        }
      />

      <article className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Author & Meta Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-surface-border pb-6 text-sm">
            <div>
              <p className="font-heading font-bold text-navy">{article.author}</p>
              <p className="text-xs text-muted">{article.authorRole}</p>
            </div>
            <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-muted">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-accent-text" aria-hidden="true" />
                {article.date}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-accent-text" aria-hidden="true" />
                {article.readTime}
              </span>
            </div>
          </div>

          {/* Featured Cover */}
          <div className="mt-8 overflow-hidden rounded-2xl border border-surface-border bg-surface">
            <img
              src={article.image}
              alt={article.imageAlt}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>

          {/* Body Sections */}
          <div className="mt-10 space-y-10">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-heading text-2xl font-bold text-navy sm:text-[1.75rem]">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-ink/90">
                  {section.body.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}

            {/* Key Takeaways Box */}
            <aside className="rounded-xl border border-surface-border bg-surface p-7">
              <h2 className="font-heading text-xl font-bold text-navy">Key Takeaways</h2>
              <ul className="mt-4 space-y-3">
                {article.takeaways.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent-text"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </aside>

            {/* Tags */}
            <div className="flex flex-wrap items-center gap-2 border-t border-surface-border pt-6">
              <Tag className="h-4 w-4 text-muted" aria-hidden="true" />
              <span className="text-xs font-semibold text-muted uppercase tracking-wider mr-1">
                Topics:
              </span>
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-surface px-3 py-1 text-xs font-semibold text-navy"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="border-t border-surface-border bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-heading text-2xl font-extrabold text-navy sm:text-3xl">
              Continue Reading
            </h2>
            <Link
              to="/insights"
              className="text-sm font-semibold text-accent-text hover:text-navy"
            >
              View all articles
            </Link>
          </div>
          <div className="mt-8 grid gap-7 md:grid-cols-3">
            {related.map((item) => (
              <ArticleCard key={item.slug} article={item} />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Calendar } from 'lucide-react';

export function ArticleCard({ article }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-surface-border bg-white transition duration-200 hover:-translate-y-0.5 hover:border-navy/25 hover:shadow-lg hover:shadow-navy/5">
      <div className="aspect-[16/10] w-full overflow-hidden bg-surface">
        <img
          src={article.image}
          alt={article.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-semibold text-accent-text">
            {article.category}
          </span>
          <span className="inline-flex items-center gap-1 text-muted">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {article.readTime}
          </span>
        </div>
        <h3 className="mt-3 font-heading text-lg font-bold leading-snug text-navy">
          <Link to={`/insights/${article.slug}`} className="transition-colors hover:text-accent-text">
            {article.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
          {article.excerpt}
        </p>
        <div className="mt-5 flex items-center justify-between border-t border-surface-border/70 pt-4 text-xs text-muted">
          <div className="flex flex-col">
            <span className="font-semibold text-navy">{article.author}</span>
            <span className="inline-flex items-center gap-1 mt-0.5">
              <Calendar className="h-3 w-3" aria-hidden="true" />
              {article.date}
            </span>
          </div>
          <Link
            to={`/insights/${article.slug}`}
            className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-navy transition-colors hover:text-accent-text"
          >
            <span>Read More</span>
            <span className="visually-hidden">: {article.title}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

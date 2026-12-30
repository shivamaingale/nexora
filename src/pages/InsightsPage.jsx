import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { PageHero } from '../components/PageHero';
import { ArticleCard } from '../components/ArticleCard';
import { CtaBanner } from '../components/CtaBanner';
import { ARTICLES, ARTICLE_CATEGORIES } from '../data/articles';

export function InsightsPage() {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARTICLES.filter((article) => {
      const matchesCategory =
        selectedCategory === 'All' || article.category === selectedCategory;
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q) ||
        article.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [query, selectedCategory]);

  const handleClear = () => {
    setQuery('');
    setSelectedCategory('All');
  };

  return (
    <>
      <PageMeta
        title="NEXORA Insights | Blog"
        description="Read NEXORA Insights articles covering artificial intelligence, modern web development, cloud computing, mobile applications, cybersecurity, digital transformation, and UI/UX design."
        canonicalPath="/insights"
      />

      <PageHero
        eyebrow="NEXORA Insights"
        title="Perspectives on Technology, Design & Digital Growth"
        description="Practical guides and engineering commentary written for founders, business leaders, product designers, and development teams."
        breadcrumbs={[{ label: 'Insights' }]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Search & Category Controls */}
          <div className="space-y-6">
            <search>
              <form
                onSubmit={(e) => e.preventDefault()}
                className="relative max-w-xl"
                aria-label="Search insights articles"
              >
                <label htmlFor="insights-search" className="visually-hidden">
                  Search NEXORA Insights articles
                </label>
                <Search
                  className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted"
                  aria-hidden="true"
                />
                <input
                  id="insights-search"
                  name="q"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search articles by topic, keyword, or technology..."
                  autoComplete="off"
                  spellCheck="false"
                  className="min-h-[50px] w-full rounded-xl border border-surface-border bg-surface pl-12 pr-11 text-sm text-ink placeholder:text-muted transition focus:border-navy focus:bg-white"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search query"
                    className="absolute right-2.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-muted hover:bg-surface-border/60 hover:text-navy cursor-pointer"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </form>
            </search>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div
                role="group"
                aria-label="Filter articles by topic"
                className="flex flex-wrap gap-2"
              >
                {ARTICLE_CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedCategory(category)}
                      className={`min-h-[38px] rounded-full px-4 text-xs font-semibold transition sm:text-sm cursor-pointer ${
                        active
                          ? 'bg-navy text-white'
                          : 'border border-surface-border bg-white text-ink hover:border-navy/30 hover:bg-surface'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
              <p className="shrink-0 text-sm font-medium text-muted" aria-live="polite">
                {filteredArticles.length} {filteredArticles.length === 1 ? 'article' : 'articles'}
              </p>
            </div>
          </div>

          {/* Articles Grid */}
          {filteredArticles.length > 0 ? (
            <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {filteredArticles.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
          ) : (
            <div className="mt-12 rounded-2xl border border-dashed border-surface-border bg-surface p-12 text-center">
              <h2 className="font-heading text-xl font-bold text-navy">
                No matching articles found
              </h2>
              <p className="mt-2 text-sm text-muted">
                Try another keyword or reset your filters to browse all {ARTICLES.length} articles.
              </p>
              <button
                type="button"
                onClick={handleClear}
                className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-navy px-5 text-sm font-semibold text-white transition hover:bg-navy-light cursor-pointer"
              >
                Reset Search &amp; Filters
              </button>
            </div>
          )}
        </div>
      </section>

      <CtaBanner
        heading="Want to turn insights into execution?"
        description="Speak with our engineering and consulting team about modernizing your website, software, or cloud stack."
      />
    </>
  );
}

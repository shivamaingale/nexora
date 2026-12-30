import React, { useMemo, useState } from 'react';
import { PageMeta } from '../components/PageMeta';
import { PageHero } from '../components/PageHero';
import { ProjectCard } from '../components/ProjectCard';
import { CtaBanner } from '../components/CtaBanner';
import { PROJECTS, PROJECT_CATEGORIES } from '../data/projects';

export function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <>
      <PageMeta
        title="Portfolio"
        description="Explore sample portfolio projects by NEXORA Technologies spanning web development, mobile applications, custom software, and UI/UX design."
        canonicalPath="/portfolio"
      />

      <PageHero
        eyebrow="Projects & Portfolio"
        title="Sample Work Across Modern Digital Industries"
        description="Browse illustrative demonstration projects built to highlight NEXORA's architectural approach, visual craft, and cross-platform execution."
        breadcrumbs={[{ label: 'Portfolio' }]}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Disclaimer Banner */}
          <div className="mb-8 rounded-xl border border-surface-border bg-surface px-5 py-3.5 text-sm text-muted">
            <strong className="font-semibold text-navy">Portfolio Note:</strong> All case studies below are illustrative demonstration concepts representing NEXORA Technologies&apos; service capabilities and design standards.
          </div>

          {/* Category Filters */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-2"
            >
              {PROJECT_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`min-h-[42px] rounded-full px-5 text-sm font-semibold transition cursor-pointer ${
                      active
                        ? 'bg-navy text-white shadow-sm'
                        : 'border border-surface-border bg-white text-ink hover:border-navy/30 hover:bg-surface'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <p className="text-sm font-medium text-muted" aria-live="polite">
              Showing {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'}
            </p>
          </div>

          {/* Project Grid */}
          <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        heading="Have a similar product or platform in mind?"
        description="Tell us about your requirements and our team will prepare a tailored discovery plan and delivery estimate."
      />
    </>
  );
}

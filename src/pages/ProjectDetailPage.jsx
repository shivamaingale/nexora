import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { PageHero } from '../components/PageHero';
import { ProjectCard } from '../components/ProjectCard';
import { CtaBanner } from '../components/CtaBanner';
import { NotFoundPage } from './NotFoundPage';
import { PROJECTS } from '../data/projects';

export function ProjectDetailPage() {
  const { slug } = useParams();
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return <NotFoundPage />;
  }

  const related = PROJECTS.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <>
      <PageMeta
        title={project.title}
        description={project.summary}
        canonicalPath={`/portfolio/${project.slug}`}
      />

      <PageHero
        eyebrow={`${project.category} · ${project.industry}`}
        title={project.title}
        description={project.summary}
        breadcrumbs={[
          { label: 'Portfolio', to: '/portfolio' },
          { label: project.title },
        ]}
        actions={
          <Link
            to="/portfolio"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-navy/20 bg-white px-4 text-sm font-semibold text-navy transition hover:bg-white hover:border-navy"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>
        }
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Featured Showcase Image */}
          <div className="overflow-hidden rounded-2xl border border-surface-border bg-surface shadow-sm">
            <img
              src={project.image}
              alt={project.imageAlt}
              className="aspect-[16/9] w-full max-h-[540px] object-cover"
            />
          </div>

          {/* Metadata Strip */}
          <dl className="mt-8 grid gap-6 rounded-xl border border-surface-border bg-surface p-6 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="text-xs font-semibold tracking-wider text-muted uppercase">Classification</dt>
              <dd className="mt-1 font-heading text-sm font-bold text-navy">{project.client}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-wider text-muted uppercase">Industry</dt>
              <dd className="mt-1 font-heading text-sm font-bold text-navy">{project.industry}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-wider text-muted uppercase">Category</dt>
              <dd className="mt-1 font-heading text-sm font-bold text-navy">{project.category}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-wider text-muted uppercase">Concept Year</dt>
              <dd className="mt-1 font-heading text-sm font-bold text-navy">{project.year}</dd>
            </div>
          </dl>

          {/* Narrative Content */}
          <div className="mt-14 grid gap-12 lg:grid-cols-12">
            <div className="space-y-10 lg:col-span-8">
              <div>
                <h2 className="font-heading text-2xl font-bold text-navy">Project Overview</h2>
                <p className="mt-3 text-base leading-relaxed text-muted">{project.overview}</p>
              </div>
              <div>
                <h2 className="font-heading text-2xl font-bold text-navy">The Challenge</h2>
                <p className="mt-3 text-base leading-relaxed text-muted">{project.challenge}</p>
              </div>
              <div>
                <h2 className="font-heading text-2xl font-bold text-navy">Our Solution</h2>
                <p className="mt-3 text-base leading-relaxed text-muted">{project.solution}</p>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {project.outcomes.map((outcome) => (
                  <div key={outcome.label} className="rounded-xl border border-surface-border bg-surface p-5">
                    <p className="text-xs font-semibold tracking-wider text-muted uppercase">
                      {outcome.label}
                    </p>
                    <p className="mt-2 font-heading text-lg font-extrabold text-navy">
                      {outcome.value}
                    </p>
                    <p className="mt-1 text-xs text-muted">{outcome.note}</p>
                  </div>
                ))}
              </div>
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-xl border border-surface-border bg-surface p-6">
                <h3 className="font-heading text-lg font-bold text-navy">Key Deliverables</h3>
                <ul className="mt-4 space-y-2.5">
                  {project.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent-text"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-surface-border bg-white p-6">
                <h3 className="font-heading text-lg font-bold text-navy">Technologies Used</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-surface-border bg-surface px-3 py-1.5 text-xs font-semibold text-navy"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl bg-navy p-6 text-white">
                <h3 className="font-heading text-lg font-bold text-white">Build Something Similar</h3>
                <p className="mt-2 text-sm text-slate-300">
                  Planning a platform in {project.industry.toLowerCase()}? Let&apos;s explore scope, architecture, and timeline.
                </p>
                <Link
                  to={`/get-a-quote?service=${encodeURIComponent(project.category)}`}
                  className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-accent px-4 text-sm font-semibold text-navy transition hover:bg-accent-hover"
                >
                  <span>Start Your Project</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      <section className="border-t border-surface-border bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-extrabold text-navy sm:text-3xl">
            More Sample Projects
          </h2>
          <div className="mt-8 grid gap-7 md:grid-cols-2">
            {related.map((item) => (
              <ProjectCard key={item.slug} project={item} />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}

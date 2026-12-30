import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export function ProjectCard({ project }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-surface-border bg-white transition duration-200 hover:-translate-y-0.5 hover:border-navy/25 hover:shadow-lg hover:shadow-navy/5">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface">
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <span className="absolute left-3.5 top-3.5 rounded-full bg-navy/90 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
          Sample Work
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium">
          <span className="text-accent-text uppercase tracking-wider">{project.industry}</span>
          <span className="rounded bg-surface px-2 py-0.5 text-muted">{project.category}</span>
        </div>
        <h3 className="mt-3 font-heading text-xl font-bold text-navy">
          {project.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
          {project.summary}
        </p>
        <div className="mt-6 pt-4 border-t border-surface-border/70">
          <Link
            to={`/portfolio/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition-colors hover:text-accent-text"
          >
            <span>View Project</span>
            <span className="visually-hidden">: {project.title}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}

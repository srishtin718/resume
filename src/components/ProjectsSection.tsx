import { useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

export function ProjectsSection() {
  const [highlightedDetailId, setHighlightedDetailId] = useState<string | null>(null);

  const handleInspectSpecs = (detailId: string) => {
    setHighlightedDetailId(detailId);
    const el = document.getElementById(detailId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section
      id="projects"
      className="max-w-7xl mx-auto px-6 py-16 lg:py-20 border-t border-outline-variant/40"
    >
      <div className="flex flex-col gap-2 mb-10">
        <span className="font-label text-xs font-medium text-neon-cyan tracking-wide">
          Selected Engineering
        </span>
        <h2 className="font-headline text-3xl lg:text-[40px] lg:leading-[48px] font-bold text-on-surface text-balance">
          Project Showcase
        </h2>
        <p className="font-body text-lg text-on-surface-variant max-w-prose">
          Academic and collaborative engineering builds—inspect each project&apos;s
          architecture and detailed breakdown below.
        </p>
      </div>

      {/* Large Futuristic Project Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        {PROJECTS.map((project) => {
          const isCyan = project.accent === 'cyan';
          return (
            <article
              key={project.id}
              className={`h-full rounded-lg bg-surface-container/80 backdrop-blur-md border border-outline-variant ${
                isCyan ? 'hover:border-neon-cyan/70' : 'hover:border-soft-violet/70'
              } transition-colors duration-200 overflow-hidden flex flex-col justify-between shadow-lg shadow-electric-blue/15`}
            >
              <div>
                <div className="relative aspect-video overflow-hidden border-b border-outline-variant">
                  <ResilientImage
                    src={project.imageSrc}
                    alt={project.imageAlt}
                    className="w-full h-full object-cover"
                    fallbackIcon={project.fallbackIcon}
                    fallbackLabel={project.title}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/85 via-transparent to-transparent pointer-events-none" />
                  <span
                    className={`absolute bottom-3 left-4 font-label text-xs font-medium ${
                      isCyan ? 'text-neon-cyan' : 'text-tertiary'
                    }`}
                  >
                    {project.categoryLabel}
                  </span>
                </div>

                <div className="p-6 flex flex-col gap-4">
                  <h3 className="font-headline text-2xl font-semibold text-on-surface">
                    {project.title}
                  </h3>
                  <p className="font-body text-[15px] leading-relaxed text-on-surface-variant text-pretty">
                    {project.summary}
                  </p>

                  {/* Clean unboxed tech stack metadata */}
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-label text-xs text-primary pt-1">
                    {project.stack.map((tech, index) => (
                      <span key={tech} className="inline-flex items-center gap-2.5">
                        <span>{tech}</span>
                        {index < project.stack.length - 1 ? (
                          <span aria-hidden="true" className="text-outline">
                            ·
                          </span>
                        ) : null}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <footer className="px-6 pb-6 pt-3 flex flex-wrap items-center justify-between gap-4 border-t border-outline-variant/40">
                <button
                  type="button"
                  onClick={() => handleInspectSpecs(project.detailId)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-primary-container text-on-primary-container font-label text-xs font-semibold hover:bg-electric-blue/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span
                    className="material-symbols-outlined text-base"
                    aria-hidden="true"
                  >
                    layers
                  </span>
                  <span>View Detailed Specs</span>
                </button>

                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-label text-xs font-medium text-on-surface hover:text-neon-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>GitHub</span>
                  <span
                    className="material-symbols-outlined text-base"
                    aria-hidden="true"
                  >
                    open_in_new
                  </span>
                </a>
              </footer>
            </article>
          );
        })}
      </div>

      {/* Individual Detailed-View Architecture Breakdowns */}
      <div className="mt-12 grid grid-cols-1 gap-6">
        {PROJECTS.map((project) => {
          const isCyan = project.accent === 'cyan';
          const isHighlighted = highlightedDetailId === project.detailId;
          return (
            <article
              key={project.detailId}
              id={project.detailId}
              className={`rounded-lg bg-surface-container/90 backdrop-blur-md border p-6 sm:p-8 flex flex-col gap-6 transition-colors duration-200 ${
                isHighlighted
                  ? isCyan
                    ? 'border-neon-cyan shadow-lg shadow-neon-cyan/10'
                    : 'border-soft-violet shadow-lg shadow-soft-violet/15'
                  : isCyan
                    ? 'border-neon-cyan/30'
                    : 'border-soft-violet/35'
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-outline-variant/60 pb-4">
                <div>
                  <span
                    className={`font-label text-xs font-medium ${
                      isCyan ? 'text-neon-cyan' : 'text-tertiary'
                    }`}
                  >
                    Detailed View · {project.number}
                  </span>
                  <h3 className="font-headline text-2xl sm:text-3xl font-semibold text-on-surface mt-0.5">
                    {project.title} — Architecture &amp; Scope
                  </h3>
                </div>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-surface-container-high border border-outline-variant font-label text-xs font-medium text-on-surface transition-colors duration-150 self-start md:self-auto whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan ${
                    isCyan
                      ? 'hover:border-neon-cyan hover:text-neon-cyan'
                      : 'hover:border-soft-violet hover:text-tertiary'
                  }`}
                >
                  <span
                    className="material-symbols-outlined text-base"
                    aria-hidden="true"
                  >
                    code
                  </span>
                  <span>Inspect Repository</span>
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex flex-col gap-1.5">
                  <h4
                    className={`font-label text-xs font-semibold ${
                      isCyan ? 'text-neon-cyan' : 'text-tertiary'
                    }`}
                  >
                    Problem &amp; Objective
                  </h4>
                  <p className="font-body text-[15px] leading-relaxed text-on-surface-variant text-pretty">
                    {project.problem}
                  </p>
                </div>
                <div className="flex flex-col gap-1.5">
                  <h4
                    className={`font-label text-xs font-semibold ${
                      isCyan ? 'text-neon-cyan' : 'text-tertiary'
                    }`}
                  >
                    Core Implementation
                  </h4>
                  <p className="font-body text-[15px] leading-relaxed text-on-surface-variant text-pretty">
                    {project.implementation}
                  </p>
                </div>
                <div className="flex flex-col gap-1.5">
                  <h4
                    className={`font-label text-xs font-semibold ${
                      isCyan ? 'text-neon-cyan' : 'text-tertiary'
                    }`}
                  >
                    Key Takeaways
                  </h4>
                  <p className="font-body text-[15px] leading-relaxed text-on-surface-variant text-pretty">
                    {project.takeaways}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

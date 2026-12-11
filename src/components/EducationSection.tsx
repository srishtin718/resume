import { EDUCATION_TIMELINE } from '../data/portfolioData';

export function EducationSection() {
  return (
    <section
      id="education"
      className="max-w-7xl mx-auto px-6 py-16 lg:py-20 border-t border-outline-variant/40"
    >
      <div className="flex flex-col gap-2 mb-12">
        <span className="font-label text-xs font-medium text-neon-cyan tracking-wide">
          Academic Trajectory
        </span>
        <h2 className="font-headline text-3xl lg:text-[40px] lg:leading-[48px] font-bold text-on-surface">
          Education
        </h2>
      </div>

      {/* Vertical Timeline */}
      <div className="relative pl-8 md:pl-12 flex flex-col gap-10 max-w-4xl">
        <div
          className="absolute left-0 top-2 bottom-2 w-px bg-outline-variant"
          aria-hidden="true"
        />

        {EDUCATION_TIMELINE.map((item) => {
          const isCyan = item.accent === 'cyan';
          return (
            <div key={item.id} className="relative">
              <span
                aria-hidden="true"
                className={`absolute -left-[38px] md:-left-[54px] top-6 w-3 h-3 rounded-full ring-4 ${
                  isCyan
                    ? 'bg-neon-cyan ring-neon-cyan/20'
                    : 'bg-soft-violet ring-soft-violet/20'
                }`}
              />
              <article
                className={`rounded-lg bg-surface-container/90 backdrop-blur-md border ${
                  isCyan ? 'border-neon-cyan/40' : 'border-outline-variant'
                } p-6 shadow-lg shadow-electric-blue/10 flex flex-col gap-2`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`font-label text-xs font-medium tabular-nums ${
                      isCyan ? 'text-neon-cyan' : 'text-tertiary'
                    }`}
                  >
                    {item.period}
                  </span>
                  <span
                    className={`font-label text-xs font-medium ${
                      isCyan ? 'text-neon-cyan' : 'text-on-surface-variant'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
                <h3 className="font-headline text-2xl font-semibold text-on-surface">
                  {item.degree}
                </h3>
                <p className="font-title text-base font-semibold text-primary">
                  {item.institution}
                </p>
                <p className="font-body text-[15px] leading-relaxed text-on-surface-variant">
                  {item.description}
                </p>
              </article>
            </div>
          );
        })}
      </div>
    </section>
  );
}

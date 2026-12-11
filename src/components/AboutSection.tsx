import { ABOUT_HIGHLIGHTS, PORTFOLIO_IMAGES, PROFILE } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

const ACCENT_BORDER_MAP = {
  cyan: 'hover:border-neon-cyan/60',
  blue: 'hover:border-electric-blue/70',
  violet: 'hover:border-soft-violet/70',
};

const ACCENT_ICON_MAP = {
  cyan: 'text-neon-cyan',
  blue: 'text-primary',
  violet: 'text-tertiary',
};

export function AboutSection() {
  return (
    <section
      id="about"
      className="max-w-7xl mx-auto px-6 py-16 lg:py-20 border-t border-outline-variant/40"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Profile Photo Glass Frame */}
        <div className="lg:col-span-5">
          <div className="relative rounded-xl bg-surface-container/90 backdrop-blur-md border border-outline-variant p-4 shadow-lg shadow-electric-blue/15">
            <div className="relative rounded-lg overflow-hidden aspect-square border border-neon-cyan/30">
              <ResilientImage
                src={PORTFOLIO_IMAGES.profileAvatar}
                alt="Srishti Navin — Computer Science and Engineering AI & ML student"
                className="w-full h-full object-cover"
                fallbackIcon="person"
                fallbackLabel={PROFILE.name}
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-deep-navy/90 via-deep-navy/50 to-transparent p-4 flex items-center justify-between">
                <div>
                  <p className="font-headline text-base font-semibold text-on-surface">
                    {PROFILE.name}
                  </p>
                  <p className="font-label text-xs text-neon-cyan">
                    B.Tech CSE (AI &amp; ML)
                  </p>
                </div>
                <span
                  className="material-symbols-outlined text-2xl text-neon-cyan"
                  aria-hidden="true"
                >
                  verified
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bio & 4 Highlight Cards */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-label text-xs font-medium text-neon-cyan tracking-wide">
              About Me
            </span>
            <h2 className="font-headline text-3xl lg:text-[40px] lg:leading-[48px] font-bold text-on-surface text-balance">
              Engineering Intelligent Systems from First Principles
            </h2>
            <p className="font-body text-lg text-on-surface-variant text-pretty mt-1">
              {PROFILE.bio}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
            {ABOUT_HIGHLIGHTS.map((item) => (
              <article
                key={item.id}
                className={`h-full rounded-lg bg-surface-container/90 backdrop-blur-md border border-outline-variant ${ACCENT_BORDER_MAP[item.accent]} transition-colors duration-150 p-6 shadow-lg shadow-electric-blue/10 flex flex-col gap-2`}
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-headline text-base font-semibold text-on-surface">
                    {item.title}
                  </h3>
                  <span
                    className={`material-symbols-outlined text-2xl ${ACCENT_ICON_MAP[item.accent]}`}
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                </div>
                <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { PORTFOLIO_IMAGES, PROFILE } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="max-w-7xl mx-auto px-6 pt-12 pb-16 lg:pt-20 lg:pb-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Intro & CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start gap-6">
          <p className="font-label text-xs text-neon-cyan tracking-wide">
            {PROFILE.statusLine}
          </p>

          <div className="flex flex-col gap-3">
            <p className="font-label text-sm font-semibold text-primary tracking-wider">
              Hello, I&apos;m {PROFILE.name}
            </p>
            <h1 className="font-headline text-3xl leading-tight sm:text-4xl lg:text-[56px] lg:leading-[64px] lg:tracking-[-1px] font-bold text-on-surface text-balance max-w-2xl">
              {PROFILE.tagline}
            </h1>
            <p className="font-body text-lg text-on-surface-variant max-w-prose text-pretty">
              {PROFILE.roleLine}
            </p>
          </div>

          {/* CTA Row */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm bg-primary-container text-on-primary-container font-label text-sm font-semibold border border-neon-cyan/40 shadow-lg shadow-electric-blue/25 hover:bg-electric-blue/90 hover:border-neon-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span>Explore My Projects</span>
              <span
                className="material-symbols-outlined text-lg"
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-sm bg-surface-container/80 backdrop-blur-md text-on-surface font-label text-sm font-semibold border border-outline-variant hover:border-neon-cyan/70 hover:text-neon-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span
                className="material-symbols-outlined text-lg text-neon-cyan"
                aria-hidden="true"
              >
                description
              </span>
              <span>Download Resume</span>
            </button>
          </div>

          {/* Subtle Location & Focus Strip */}
          <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-outline-variant/60 w-full">
            <div className="flex items-center gap-2">
              <span
                className="material-symbols-outlined text-base text-neon-cyan"
                aria-hidden="true"
              >
                location_on
              </span>
              <span className="font-label text-xs text-on-surface-variant">
                {PROFILE.location}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span
                className="material-symbols-outlined text-base text-tertiary"
                aria-hidden="true"
              >
                school
              </span>
              <span className="font-label text-xs text-on-surface-variant">
                {PROFILE.university}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span
                className="material-symbols-outlined text-base text-primary"
                aria-hidden="true"
              >
                terminal
              </span>
              <span className="font-label text-xs text-on-surface-variant">
                {PROFILE.coreLanguages}
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: 3D Holographic AI Brain / Neural Network Sphere HUD */}
        <div className="lg:col-span-5 flex items-center justify-center">
          <div className="relative w-full max-w-md aspect-square flex items-center justify-center">
            <div
              className="absolute inset-2 rounded-full border border-dashed border-neon-cyan/30 animate-orbit-slow pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="absolute inset-8 rounded-full border border-soft-violet/35 animate-orbit-reverse pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative w-4/5 aspect-square rounded-full overflow-hidden border border-neon-cyan/50 shadow-lg shadow-electric-blue/30 bg-surface-container">
              <ResilientImage
                src={PORTFOLIO_IMAGES.heroSphere}
                alt="3D holographic AI neural network sphere surrounded by synaptic light connections"
                className="w-full h-full object-cover"
                fallbackIcon="neurology"
                fallbackLabel="AI Neural Core"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/60 via-transparent to-electric-blue/10 pointer-events-none" />
            </div>

            {/* Floating AI Interface Elements */}
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-surface-container/90 backdrop-blur-md border border-neon-cyan/50 shadow-lg absolute top-4 left-2 animate-float-soft">
              <span
                className="material-symbols-outlined text-base text-neon-cyan"
                aria-hidden="true"
              >
                neurology
              </span>
              <span className="font-label text-xs text-on-surface">
                neural_core.py
              </span>
            </div>

            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-surface-container/90 backdrop-blur-md border border-soft-violet/50 shadow-lg absolute bottom-8 left-0 animate-float-soft">
              <span
                className="material-symbols-outlined text-base text-tertiary"
                aria-hidden="true"
              >
                memory
              </span>
              <span className="font-label text-xs text-on-surface">
                {'{ model: "AI/ML" }'}
              </span>
            </div>

            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-surface-container/90 backdrop-blur-md border border-electric-blue/60 shadow-lg absolute top-14 right-0 animate-float-soft">
              <span
                className="material-symbols-outlined text-base text-primary"
                aria-hidden="true"
              >
                hub
              </span>
              <span className="font-label text-xs text-on-surface">
                synapse.pipeline
              </span>
            </div>

            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-surface-container/90 backdrop-blur-md border border-neon-cyan/40 shadow-lg absolute bottom-4 right-4 animate-float-soft">
              <span
                className="material-symbols-outlined text-base text-neon-cyan"
                aria-hidden="true"
              >
                bolt
              </span>
              <span className="font-label text-xs text-neon-cyan">
                Applied Intelligence
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

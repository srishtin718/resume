import { PROFILE } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-outline-variant/60 bg-deep-navy/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="font-headline text-lg font-semibold text-on-surface">
            {PROFILE.shortMark}
            <span className="text-neon-cyan">.</span>
          </span>
          <span className="font-body text-xs text-on-surface-variant">
            © 2026 {PROFILE.name}. Engineered for AI &amp; Software Innovation.
          </span>
        </div>

        <div className="flex items-center gap-6">
          <a
            href={`mailto:${PROFILE.email}`}
            className="font-label text-xs text-on-surface-variant hover:text-neon-cyan transition-colors duration-150"
          >
            Email
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-label text-xs text-on-surface-variant hover:text-neon-cyan transition-colors duration-150"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-label text-xs text-on-surface-variant hover:text-neon-cyan transition-colors duration-150"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}

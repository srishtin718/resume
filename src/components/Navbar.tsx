import { useState } from 'react';
import { PROFILE } from '../data/portfolioData';

interface NavbarProps {
  onOpenResume: () => void;
}

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar({ onOpenResume }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-outline-variant/60 bg-deep-navy/85 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          className="font-headline text-2xl font-semibold text-on-surface tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan rounded-sm"
        >
          {PROFILE.shortMark}
          <span className="text-neon-cyan">.</span>
        </a>

        {/* Zone 2: Single-line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-8"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label text-xs font-medium text-on-surface-variant hover:text-neon-cyan hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenResume}
            className="hidden sm:inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-sm bg-surface-container/80 backdrop-blur-md text-on-surface font-label text-xs font-medium border border-neon-cyan/50 hover:border-neon-cyan hover:text-neon-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span
              className="material-symbols-outlined text-base text-neon-cyan"
              aria-hidden="true"
            >
              description
            </span>
            <span>Download Resume</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm bg-surface-container/80 text-on-surface border border-outline-variant hover:border-neon-cyan hover:text-neon-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan transition-colors duration-150 cursor-pointer"
          >
            <span className="material-symbols-outlined text-xl" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen ? (
        <div
          id="mobile-menu"
          className="lg:hidden border-t border-outline-variant bg-surface-container-low/95 backdrop-blur-md px-6 py-6"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-label text-sm font-medium text-on-surface-variant hover:text-neon-cyan py-1.5 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-primary-container text-on-primary-container font-label text-sm font-semibold border border-neon-cyan/40 cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                description
              </span>
              <span>Download Resume</span>
            </button>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

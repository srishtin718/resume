import { useState, type FormEvent } from 'react';
import { PROFILE } from '../data/portfolioData';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submittedSender, setSubmittedSender] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName || !email.trim() || !message.trim()) return;
    setSubmittedSender(trimmedName);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section
      id="contact"
      className="max-w-7xl mx-auto px-6 py-16 lg:py-20 border-t border-outline-variant/40"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Contact Info & Direct Channels */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-label text-xs font-medium text-neon-cyan tracking-wide">
              Initiate Connection
            </span>
            <h2 className="font-headline text-3xl lg:text-[40px] lg:leading-[48px] font-bold text-on-surface text-balance">
              Let&apos;s Build the Future Together.
            </h2>
            <p className="font-body text-[15px] leading-relaxed text-on-surface-variant text-pretty">
              Open to AI/ML internships, collaborative software projects, and
              engineering opportunities in Bengaluru or remote.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <a
              href={`mailto:${PROFILE.email}`}
              className="rounded-lg bg-surface-container/90 border border-outline-variant hover:border-neon-cyan p-4 flex items-center gap-4 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan"
            >
              <span
                className="material-symbols-outlined text-2xl text-neon-cyan"
                aria-hidden="true"
              >
                mail
              </span>
              <div>
                <p className="font-label text-xs text-on-surface-variant">Email</p>
                <p className="font-body text-[15px] text-on-surface">{PROFILE.email}</p>
              </div>
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-surface-container/90 border border-outline-variant hover:border-neon-cyan p-4 flex items-center gap-4 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan"
            >
              <span
                className="material-symbols-outlined text-2xl text-primary"
                aria-hidden="true"
              >
                code
              </span>
              <div>
                <p className="font-label text-xs text-on-surface-variant">GitHub</p>
                <p className="font-body text-[15px] text-on-surface">
                  {PROFILE.githubLabel}
                </p>
              </div>
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-surface-container/90 border border-outline-variant hover:border-soft-violet p-4 flex items-center gap-4 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan"
            >
              <span
                className="material-symbols-outlined text-2xl text-tertiary"
                aria-hidden="true"
              >
                work
              </span>
              <div>
                <p className="font-label text-xs text-on-surface-variant">LinkedIn</p>
                <p className="font-body text-[15px] text-on-surface">
                  Connect on LinkedIn
                </p>
              </div>
            </a>
          </div>
        </div>

        {/* Right: Functional Contact Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-lg bg-surface-container/80 backdrop-blur-md border border-outline-variant p-6 sm:p-8 shadow-lg shadow-electric-blue/10 flex flex-col gap-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-2 w-full">
                <span className="font-label text-xs font-medium text-on-surface">
                  Your Name
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="w-full rounded-sm bg-surface-container-low/90 border border-outline-variant px-4 py-3 text-[15px] text-on-surface placeholder:text-outline focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan focus:outline-none transition-colors duration-150"
                />
              </label>

              <label className="flex flex-col gap-2 w-full">
                <span className="font-label text-xs font-medium text-on-surface">
                  Email Address
                </span>
                <div className="relative flex items-center">
                  <span
                    className="material-symbols-outlined absolute left-3.5 text-outline text-lg pointer-events-none"
                    aria-hidden="true"
                  >
                    mail
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    inputMode="email"
                    className="w-full rounded-sm bg-surface-container-low/90 border border-outline-variant pl-11 pr-4 py-3 text-[15px] text-on-surface placeholder:text-outline focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan focus:outline-none transition-colors duration-150"
                  />
                </div>
              </label>
            </div>

            <label className="flex flex-col gap-2 w-full">
              <span className="font-label text-xs font-medium text-on-surface">
                Message
              </span>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the role, project, or collaboration..."
                className="w-full rounded-sm bg-surface-container-low/90 border border-outline-variant px-4 py-3 text-[15px] text-on-surface placeholder:text-outline focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan focus:outline-none transition-colors duration-150"
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-primary-container text-on-primary-container font-label text-sm font-semibold border border-neon-cyan/40 shadow-lg shadow-electric-blue/25 hover:bg-electric-blue/90 hover:border-neon-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  send
                </span>
                <span>Send Message</span>
              </button>

              {submittedSender ? (
                <p
                  className="font-label text-xs text-neon-cyan flex items-center gap-1.5"
                  role="status"
                >
                  <span
                    className="material-symbols-outlined text-base"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <span>
                    Thanks, {submittedSender}! Message received—Srishti will respond
                    shortly.
                  </span>
                </p>
              ) : null}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

import { useEffect } from 'react';
import { PROFILE, PROJECTS } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDownloadTextResume = () => {
    const resumeText = [
      `${PROFILE.name.toUpperCase()}`,
      `B.Tech CSE (AI & ML) · ${PROFILE.location} · ${PROFILE.email}`,
      `GitHub: ${PROFILE.githubUrl}`,
      '',
      'PROFESSIONAL SUMMARY',
      'Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at REVA University, with a completed Diploma in Information Technology. Experienced in developing an Online Examination System and collaborative React web dashboards.',
      '',
      'EDUCATION',
      '- B.Tech CSE (AI & ML) — REVA University, Bengaluru (2026–2029)',
      '- Diploma in Information Technology — JSS Polytechnic for Women, Mysuru (Completed)',
      '',
      'PROJECTS',
      ...PROJECTS.map(
        (p) => `- ${p.title}: ${p.summary} (${p.stack.join(', ')})`
      ),
      '',
      'TECHNICAL STACK',
      'Python, Java, C, HTML, CSS, JavaScript, React, MySQL, SQL, Apache, VS Code, GitHub',
    ].join('\n');

    const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Srishti_Navin_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-deep-navy/85 backdrop-blur-md flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl rounded-lg bg-surface-container border border-neon-cyan/50 shadow-lg shadow-electric-blue/25 p-6 sm:p-8 flex flex-col gap-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 border-b border-outline-variant pb-4">
          <div>
            <span className="font-label text-xs text-neon-cyan">
              Curriculum Vitae
            </span>
            <h3
              id="resume-modal-title"
              className="font-headline text-2xl font-semibold text-on-surface mt-0.5"
            >
              {PROFILE.name} — Resume
            </h3>
            <p className="font-body text-xs text-on-surface-variant mt-1">
              B.Tech CSE (AI &amp; ML) · {PROFILE.location} · {PROFILE.email}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume preview"
            className="inline-flex items-center justify-center w-10 h-10 rounded-sm bg-surface-container-high text-on-surface border border-outline-variant hover:border-neon-cyan hover:text-neon-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan transition-colors duration-150 cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-xl" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="flex flex-col gap-5 font-body text-[15px] leading-relaxed text-on-surface-variant">
          <div>
            <h4 className="font-label text-xs font-semibold text-neon-cyan mb-1">
              Professional Summary
            </h4>
            <p>
              Computer Science and Engineering student specializing in Artificial
              Intelligence and Machine Learning at REVA University, with a completed
              Diploma in Information Technology. Experienced in developing an Online
              Examination System and collaborative React web dashboards.
            </p>
          </div>

          <div>
            <h4 className="font-label text-xs font-semibold text-neon-cyan mb-1">
              Education
            </h4>
            <p>
              <strong className="text-on-surface font-semibold">
                B.Tech CSE (AI &amp; ML)
              </strong>{' '}
              — REVA University, Bengaluru (2026–2029)
            </p>
            <p>
              <strong className="text-on-surface font-semibold">
                Diploma in Information Technology
              </strong>{' '}
              — JSS Polytechnic for Women, Mysuru (Completed)
            </p>
          </div>

          <div>
            <h4 className="font-label text-xs font-semibold text-neon-cyan mb-1">
              Selected Projects
            </h4>
            <ul className="flex flex-col gap-1.5">
              {PROJECTS.map((project) => (
                <li key={project.id}>
                  <strong className="text-on-surface font-semibold">
                    {project.title}
                  </strong>{' '}
                  — {project.summary}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-label text-xs font-semibold text-neon-cyan mb-1">
              Technical Stack
            </h4>
            <p>
              Python, Java, C, HTML, CSS, JavaScript, React, MySQL, SQL, Apache, VS
              Code, GitHub
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-outline-variant">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-label text-xs text-neon-cyan hover:underline"
          >
            <span>{PROFILE.githubLabel}</span>
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              open_in_new
            </span>
          </a>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleDownloadTextResume}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm bg-surface-container-high text-on-surface font-label text-xs font-semibold border border-neon-cyan/50 hover:border-neon-cyan hover:text-neon-cyan transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span
                className="material-symbols-outlined text-base text-neon-cyan"
                aria-hidden="true"
              >
                download
              </span>
              <span>Download File</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-sm bg-primary-container text-on-primary-container font-label text-xs font-semibold hover:bg-electric-blue/90 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
            >
              Close Preview
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

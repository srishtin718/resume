import { useEffect, useState } from 'react';
import { DEFAULT_CREDENTIALS, type CredentialSlot } from '../data/portfolioData';

const STORAGE_KEY = 'srishti_portfolio_credentials_v1';

const SLOT_ACCENTS = {
  cyan: {
    border: 'border-neon-cyan/50',
    text: 'text-neon-cyan',
  },
  violet: {
    border: 'border-soft-violet/50',
    text: 'text-tertiary',
  },
  blue: {
    border: 'border-electric-blue/60',
    text: 'text-primary',
  },
};

export function CredentialsSection() {
  const [slots, setSlots] = useState<CredentialSlot[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as CredentialSlot[];
        if (Array.isArray(parsed) && parsed.length === DEFAULT_CREDENTIALS.length) {
          return parsed;
        }
      }
    } catch {
      // Fallback to default slots when localStorage is unavailable
    }
    return DEFAULT_CREDENTIALS;
  });

  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<CredentialSlot | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(slots));
    } catch {
      // Ignore storage quota issues
    }
  }, [slots]);

  const startEdit = (slot: CredentialSlot) => {
    setEditingId(slot.id);
    setDraft({ ...slot });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setDraft(null);
  };

  const saveEdit = () => {
    if (!draft) return;
    setSlots((prev) => prev.map((item) => (item.id === draft.id ? draft : item)));
    setEditingId(null);
    setDraft(null);
  };

  const resetAll = () => {
    setSlots(DEFAULT_CREDENTIALS);
    setEditingId(null);
    setDraft(null);
  };

  const hasCustomizations =
    JSON.stringify(slots) !== JSON.stringify(DEFAULT_CREDENTIALS);

  return (
    <section
      id="certifications"
      className="max-w-7xl mx-auto px-6 py-16 lg:py-20 border-t border-outline-variant/40"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div className="flex flex-col gap-2">
          <span className="font-label text-xs font-medium text-neon-cyan tracking-wide">
            Credentials &amp; Milestones
          </span>
          <h2 className="font-headline text-3xl lg:text-[40px] lg:leading-[48px] font-bold text-on-surface">
            Certifications &amp; Achievements
          </h2>
          <p className="font-body text-[15px] text-on-surface-variant max-w-prose">
            Editable credential slots ready for upcoming AI/ML certifications,
            hackathons, and technical milestones.
          </p>
        </div>

        {hasCustomizations ? (
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-sm bg-surface-container border border-outline-variant hover:border-neon-cyan text-xs font-label text-on-surface-variant hover:text-neon-cyan transition-colors cursor-pointer self-start sm:self-auto whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              restart_alt
            </span>
            <span>Reset Slots</span>
          </button>
        ) : null}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {slots.map((slot) => {
          const accent = SLOT_ACCENTS[slot.accent];
          const isEditing = editingId === slot.id && draft !== null;

          if (isEditing && draft) {
            return (
              <form
                key={slot.id}
                onSubmit={(e) => {
                  e.preventDefault();
                  saveEdit();
                }}
                className={`h-full rounded-lg bg-surface-container/95 backdrop-blur-md border ${accent.border} p-6 flex flex-col justify-between gap-4`}
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className={`font-label text-xs ${accent.text}`}>
                      Editing {slot.slotLabel.split(' · ')[0]}
                    </span>
                    <button
                      type="button"
                      onClick={cancelEdit}
                      className="text-xs font-label text-on-surface-variant hover:text-on-surface cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>

                  <input
                    type="text"
                    required
                    value={draft.title}
                    onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                    aria-label="Credential title"
                    className="w-full rounded-sm bg-surface-container-low border border-outline-variant px-3 py-2 text-sm text-on-surface focus:border-neon-cyan focus:outline-none"
                  />

                  <textarea
                    rows={3}
                    required
                    value={draft.description}
                    onChange={(e) =>
                      setDraft({ ...draft, description: e.target.value })
                    }
                    aria-label="Credential description"
                    className="w-full rounded-sm bg-surface-container-low border border-outline-variant px-3 py-2 text-xs text-on-surface-variant focus:border-neon-cyan focus:outline-none"
                  />

                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      required
                      value={draft.metaValue}
                      onChange={(e) =>
                        setDraft({ ...draft, metaValue: e.target.value })
                      }
                      aria-label={draft.metaLabel}
                      placeholder={draft.metaLabel}
                      className="w-full rounded-sm bg-surface-container-low border border-outline-variant px-3 py-1.5 text-xs text-on-surface focus:border-neon-cyan focus:outline-none"
                    />
                    <input
                      type="text"
                      required
                      value={draft.year}
                      onChange={(e) => setDraft({ ...draft, year: e.target.value })}
                      aria-label="Year"
                      placeholder="Year"
                      className="w-full rounded-sm bg-surface-container-low border border-outline-variant px-3 py-1.5 text-xs text-on-surface focus:border-neon-cyan focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full px-4 py-2 rounded-sm bg-primary-container text-on-primary-container font-label text-xs font-semibold hover:bg-electric-blue/90 transition-colors cursor-pointer"
                >
                  Save Credential
                </button>
              </form>
            );
          }

          return (
            <article
              key={slot.id}
              className={`h-full rounded-lg bg-gradient-to-br from-surface-container/85 to-surface-container-high/60 backdrop-blur-md border border-dashed ${accent.border} p-6 flex flex-col justify-between gap-4`}
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`material-symbols-outlined text-2xl ${accent.text}`}
                    aria-hidden="true"
                  >
                    {slot.icon}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className={`font-label text-xs ${accent.text}`}>
                      {slot.slotLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => startEdit(slot)}
                      aria-label={`Edit ${slot.title}`}
                      className="inline-flex items-center justify-center w-8 h-8 rounded-sm bg-surface-container-low/80 border border-outline-variant hover:border-neon-cyan text-on-surface-variant hover:text-neon-cyan transition-colors cursor-pointer"
                    >
                      <span
                        className="material-symbols-outlined text-base"
                        aria-hidden="true"
                      >
                        edit
                      </span>
                    </button>
                  </div>
                </div>

                <h3 className="font-headline text-xl font-semibold text-on-surface">
                  {slot.title}
                </h3>
                <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                  {slot.description}
                </p>
              </div>

              <div className="pt-3 border-t border-outline-variant/50 flex items-center justify-between font-label text-xs text-on-surface-variant tabular-nums">
                <span>
                  {slot.metaLabel}: {slot.metaValue}
                </span>
                <span>Year: {slot.year}</span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

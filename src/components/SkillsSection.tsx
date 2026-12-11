import { useState } from 'react';
import { SKILL_GROUPS, type SkillCategory } from '../data/portfolioData';

type FilterOption = 'all' | SkillCategory;

const FILTER_TABS: { id: FilterOption; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'programming', label: 'Programming' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'database', label: 'Database' },
  { id: 'interests', label: 'Other Interests' },
];

const MODULE_ACCENT_HOVER = {
  cyan: 'hover:border-neon-cyan',
  blue: 'hover:border-electric-blue',
  violet: 'hover:border-soft-violet',
};

const MODULE_ICON_COLOR = {
  cyan: 'text-neon-cyan',
  blue: 'text-primary',
  violet: 'text-tertiary',
};

export function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');

  const visibleGroups =
    activeFilter === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.id === activeFilter);

  return (
    <section
      id="skills"
      className="max-w-7xl mx-auto px-6 py-16 lg:py-20 border-t border-outline-variant/40"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div className="flex flex-col gap-2">
          <span className="font-label text-xs font-medium text-neon-cyan tracking-wide">
            Technical Matrix
          </span>
          <h2 className="font-headline text-3xl lg:text-[40px] lg:leading-[48px] font-bold text-on-surface text-balance">
            Technical Skills &amp; Core Stack
          </h2>
        </div>

        {/* Interactive Category Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter technical skills"
        >
          {FILTER_TABS.map((tab) => {
            const isSelected = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-4 py-2 rounded-sm font-label text-xs font-medium border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan ${
                  isSelected
                    ? 'bg-primary-container text-on-primary-container border-neon-cyan/50'
                    : 'bg-surface-container text-on-surface-variant border-outline-variant hover:border-neon-cyan/60 hover:text-on-surface'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Skill Groups Grid */}
      <div
        className={`grid grid-cols-1 ${
          visibleGroups.length > 1 ? 'md:grid-cols-2' : 'md:grid-cols-1 max-w-3xl'
        } gap-6 items-stretch`}
      >
        {visibleGroups.map((group) => (
          <div
            key={group.id}
            className="h-full rounded-lg bg-surface-container/90 backdrop-blur-md border border-outline-variant p-6 flex flex-col gap-4"
          >
            <div className="flex items-center justify-between border-b border-outline-variant/60 pb-2.5">
              <h3 className="font-headline text-xl font-semibold text-on-surface">
                {group.title}
              </h3>
              <span
                className={`font-label text-xs tabular-nums ${
                  group.accent === 'violet' ? 'text-tertiary' : 'text-neon-cyan'
                }`}
              >
                {group.countLabel}
              </span>
            </div>

            <div
              className={`grid gap-4 ${
                group.modules.length === 4
                  ? 'grid-cols-2'
                  : group.modules.length === 2
                    ? 'grid-cols-1 sm:grid-cols-2'
                    : 'grid-cols-1 sm:grid-cols-3'
              }`}
            >
              {group.modules.map((mod) => (
                <div
                  key={mod.name}
                  className={`rounded-lg bg-surface-container-low/95 border border-outline-variant ${MODULE_ACCENT_HOVER[mod.accent]} hover:-translate-y-0.5 transition-all duration-150 p-4 flex items-center gap-2.5`}
                >
                  <span
                    className={`material-symbols-outlined text-2xl ${MODULE_ICON_COLOR[mod.accent]}`}
                    aria-hidden="true"
                  >
                    {mod.icon}
                  </span>
                  <span className="font-title text-sm sm:text-base font-semibold text-on-surface">
                    {mod.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

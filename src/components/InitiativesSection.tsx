import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Play, X } from 'lucide-react';
import { INITIATIVES_LIST } from '../data/interactupData';
import type { InitiativeItem } from '../types/interactup';

const FILTER_TABS = [
  { id: 'all', label: 'All Initiatives (13)' },
  { id: 'soft-skills', label: 'Soft Skills & Stage' },
  { id: 'hard-skills', label: 'Hard Skills & Careers' },
  { id: 'execution', label: 'Execution & Startups' },
  { id: 'wellness', label: 'Wellness & Global' },
] as const;

const BENTO_FEATURED_IDS = [
  'core-community',
  'fluency-sessions',
  'mind-nutrients',
  'live-projects',
  'startup-group',
  'interactup-international',
];

export function InitiativesSection() {
  const [filter, setFilter] = useState<(typeof FILTER_TABS)[number]['id']>('all');
  const [selected, setSelected] = useState<InitiativeItem | null>(null);

  const visible =
    filter === 'all'
      ? INITIATIVES_LIST
      : INITIATIVES_LIST.filter((item) => item.filterGroup === filter);

  const bentoItems =
    filter === 'all'
      ? BENTO_FEATURED_IDS.map((id) => INITIATIVES_LIST.find((x) => x.id === id)!).filter(Boolean)
      : visible;

  const directoryItems =
    filter === 'all'
      ? INITIATIVES_LIST.filter((item) => !BENTO_FEATURED_IDS.includes(item.id))
      : [];

  return (
    <section id="initiatives" className="py-20 lg:py-28 border-t border-[var(--border-light)]">
      <div className="max-w-[1080px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Cofounder-Style Editorial Heading */}
        <div className="text-center max-w-[680px] mx-auto mb-10">
          <p className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[var(--brand-violet)] mb-2">
            13+ Specialized Ecosystems
          </p>
          <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[40px] font-normal tracking-[-0.02em] leading-[1.15] text-[var(--ink)] text-balance mb-3">
            EVERYTHING UNDER ONE ROOF
            <br />
            <span className="text-[var(--ink-faint)]">built for holistic growth.</span>
          </h2>
          <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed">
            From conquering stage fear and financial valuation to live industry projects and global
            exchanges—every initiative is built for holistic growth.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {FILTER_TABS.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-[var(--ink)] text-[var(--surface)] shadow-sm'
                    : 'bg-[var(--surface-raised)] text-[var(--ink-muted)] border border-[var(--border-light)] hover:text-[var(--ink)]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Cofounder-Style 2+1, 1+2, 2+1 Asymmetrical Bento Showcases */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-12">
          {bentoItems.map((item, idx) => {
            // Alternating 2+1, 1+2, 2+1 pattern when showing all 6 featured initiatives
            const isWide = filter === 'all' && (idx === 0 || idx === 3 || idx === 4);
            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35 }}
                onClick={() => setSelected(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelected(item);
                  }
                }}
                className={`editorial-card editorial-card-interactive p-6 flex flex-col justify-between cursor-pointer group ${
                  isWide ? 'lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-[var(--surface-pure)] border border-[var(--border-light)] text-[var(--ink-muted)]">
                      {item.subtitle}
                    </span>
                    <span className="font-mono-tabular text-[11px] text-[var(--brand-emerald)] font-semibold">
                      {item.cost}
                    </span>
                  </div>

                  <h3 className="font-display text-[20px] sm:text-[22px] font-medium leading-[1.2] text-[var(--ink)] mb-2 group-hover:text-[var(--brand-violet)] transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed mb-5">
                    {item.desc}
                  </p>
                </div>

                {/* Scenic Framed Preview */}
                <div className="relative rounded-[14px] overflow-hidden p-3 sm:p-4 border border-[var(--border-light)] bg-[var(--surface)]">
                  <div className="relative rounded-xl overflow-hidden bg-black/5 aspect-[16/9] lg:h-[210px] lg:aspect-auto w-full">
                    <img
                      src={item.posterSrc}
                      alt={item.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                    <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-medium bg-black/55 backdrop-blur-sm px-2.5 py-1 rounded-full">
                        <Play className="w-3 h-3 fill-current" />
                        {item.duration}
                      </span>
                      <span className="text-[11px] font-semibold inline-flex items-center gap-1">
                        Inspect <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Structured Directory for Remaining Initiatives */}
        {directoryItems.length > 0 && (
          <div className="editorial-card p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--border-light)] mb-5">
              <div>
                <h3 className="font-display text-lg font-semibold text-[var(--ink)]">
                  More Specialized Initiatives
                </h3>
                <p className="text-xs text-[var(--ink-muted)]">
                  Click any initiative to preview its video, format, and direct application link.
                </p>
              </div>
              <span className="font-mono-tabular text-xs text-[var(--ink-faint)]">
                {directoryItems.length} Ecosystems
              </span>
            </div>

            <div className="divide-y divide-[var(--border-light)]">
              {directoryItems.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelected(item)}
                  className="w-full py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left hover:bg-[var(--surface)]/70 px-2 rounded-xl transition cursor-pointer group"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="font-mono-tabular text-xs font-bold text-[var(--ink-faint)] mt-1">
                      0{idx + 7}
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="font-display text-base font-semibold text-[var(--ink)] group-hover:text-[var(--brand-violet)] transition-colors">
                          {item.name}
                        </h4>
                        <span className="text-[11px] px-2 py-0.5 rounded-full bg-[var(--surface)] border border-[var(--border-light)] text-[var(--ink-muted)]">
                          {item.subtitle}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-[var(--ink-muted)] mt-1 max-w-2xl">
                        {item.desc}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 pl-7 sm:pl-0">
                    <span className="font-mono-tabular text-xs font-semibold text-[var(--brand-emerald)]">
                      {item.cost}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[var(--ink-faint)] group-hover:text-[var(--ink)]" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Initiative Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selected.name}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="editorial-card max-w-2xl w-full p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[var(--brand-violet-soft)] text-[var(--brand-violet)] mb-2">
                    {selected.subtitle} • {selected.cost}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[var(--ink)]">
                    {selected.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close Initiative Details"
                  className="p-2 rounded-xl bg-[var(--surface)] border border-[var(--border-light)] text-[var(--ink)] hover:bg-[var(--surface-hover)] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="rounded-xl overflow-hidden bg-black mb-5 aspect-video">
                <video
                  src={selected.videoSrc}
                  poster={selected.posterSrc}
                  controls
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="text-sm sm:text-base text-[var(--ink)] leading-relaxed mb-4">
                {selected.details}
              </p>

              <div className="rounded-xl bg-[var(--surface)] border border-[var(--border-light)] p-4 mb-6">
                <p className="font-mono-tabular text-xs font-semibold uppercase text-[var(--ink-faint)] mb-1">
                  Key Outcomes &amp; Benefits
                </p>
                <p className="text-sm text-[var(--ink-muted)]">{selected.benefits}</p>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="cta-light px-4 py-2.5 rounded-xl text-sm font-semibold cursor-pointer"
                >
                  Close
                </button>
                <a
                  href={selected.applyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-dark inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold"
                >
                  <span>Join / Apply Now</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

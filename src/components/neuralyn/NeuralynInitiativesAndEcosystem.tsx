import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, ExternalLink, Play, X } from 'lucide-react';
import {
  CAMPUS_BENEFITS,
  DEMO_COMMITTEE_MEMBERS,
  EXTERNAL_LINKS,
  INITIATIVES_LIST,
  PUBLIC_SPEAKING_FAQS,
} from '../../data/interactupData';
import type { InitiativeItem } from '../../types/interactup';

const FILTER_TABS = [
  { id: 'all', label: 'All Initiatives (13)' },
  { id: 'soft-skills', label: 'Soft Skills & Stage' },
  { id: 'hard-skills', label: 'Hard Skills & Careers' },
  { id: 'execution', label: 'Execution & Startups' },
  { id: 'wellness', label: 'Wellness & Global' },
] as const;

export function NeuralynInitiativesAndEcosystem() {
  const [filter, setFilter] = useState<(typeof FILTER_TABS)[number]['id']>('all');
  const [selected, setSelected] = useState<InitiativeItem | null>(null);
  const [activeBenefit, setActiveBenefit] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const visibleInitiatives =
    filter === 'all'
      ? INITIATIVES_LIST
      : INITIATIVES_LIST.filter((item) => item.filterGroup === filter);

  const currentBenefit = CAMPUS_BENEFITS[activeBenefit];

  return (
    <>
      {/* SECTION 5 — INITIATIVES */}
      <section
        id="initiatives"
        className="py-24 lg:py-32 px-6 md:px-12 bg-black border-t border-white/10"
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.2em] text-[hsl(0_0%_65%)] mb-4">
                13+ Specialized Ecosystems
              </p>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-white">
                Everything under{' '}
                <span className="font-serif-accent italic font-normal">one roof.</span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {FILTER_TABS.map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`px-3.5 py-2 rounded-full text-xs font-medium transition cursor-pointer ${
                      active
                        ? 'bg-white text-black'
                        : 'bg-[#0d0d0d] text-[hsl(0_0%_65%)] border border-white/15 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Editorial Dark Charcoal Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleInitiatives.map((item, idx) => {
              const isWide = filter === 'all' && (idx === 0 || idx === 4 || idx === 9);
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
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
                  className={`rounded-2xl bg-[#0d0d0d] border border-white/15 hover:border-white/35 p-5 flex flex-col justify-between transition-colors cursor-pointer group ${
                    isWide ? 'lg:col-span-2' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[11px] font-medium text-[hsl(0_0%_65%)]">
                        {item.subtitle}
                      </span>
                      <span className="text-[11px] font-semibold text-white/80 px-2 py-0.5 rounded bg-white/5 border border-white/10">
                        {item.cost}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2">{item.name}</h3>
                    <p className="text-sm text-[hsl(0_0%_65%)] leading-relaxed mb-5">{item.desc}</p>
                  </div>

                  <div className="relative rounded-xl overflow-hidden border border-white/10 aspect-[16/9] lg:h-48 lg:aspect-auto bg-black">
                    <img
                      src={item.posterSrc}
                      alt={item.name}
                      loading="lazy"
                      className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white">
                      <span className="inline-flex items-center gap-1.5 bg-black/60 backdrop-blur-xs px-2.5 py-1 rounded-full border border-white/15">
                        <Play className="w-3 h-3 fill-current" />
                        {item.duration}
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium">
                        Explore <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6 — COMMUNITY AND CAMPUS ECOSYSTEM */}
      <section className="py-24 lg:py-32 px-6 md:px-12 bg-black border-t border-white/10">
        <div className="max-w-6xl mx-auto space-y-24">
          {/* Campus Chapters */}
          <div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-12">
              <div className="lg:col-span-7">
                <p className="text-xs uppercase tracking-[0.2em] text-[hsl(0_0%_65%)] mb-4">
                  Campus Ecosystem
                </p>
                <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-white">
                  Launch an official{' '}
                  <span className="font-serif-accent italic font-normal">college chapter.</span>
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-sm sm:text-base text-[hsl(0_0%_65%)] leading-relaxed">
                  Partner with our National Committees to bring verified campus visibility,
                  student-support R&amp;D, live industry projects, curated internships, and
                  international delegation pathways to your campus.
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-[#0a0a0a] border border-white/15 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-5 flex flex-col gap-2">
                {CAMPUS_BENEFITS.map((b, idx) => (
                  <button
                    key={b.number}
                    type="button"
                    onClick={() => setActiveBenefit(idx)}
                    className={`text-left px-4 py-3 rounded-xl text-xs sm:text-sm font-medium transition flex items-center gap-3 cursor-pointer ${
                      idx === activeBenefit
                        ? 'bg-white text-black font-semibold'
                        : 'bg-[#0d0d0d] text-[hsl(0_0%_65%)] border border-white/10 hover:text-white'
                    }`}
                  >
                    <span className="opacity-60 font-mono">{b.number}</span>
                    <span>{b.title}</span>
                  </button>
                ))}
              </div>

              <div className="lg:col-span-7 rounded-xl bg-[#0d0d0d] border border-white/10 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-mono text-[hsl(0_0%_65%)]">
                    Benefit {currentBenefit.number} / 07
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white mt-2 mb-4">
                    {currentBenefit.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[hsl(0_0%_65%)] leading-relaxed">
                    {currentBenefit.desc}
                  </p>
                </div>

                <div className="pt-6 mt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <a
                    href="/immersion.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-white/80 hover:text-white"
                  >
                    <span>University Immersion (New Delhi)</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={`${EXTERNAL_LINKS.whatsappDirect}?text=${encodeURIComponent(
                      'Hi! We would like to request InteractUp Partner Chapter details.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-white text-black rounded-full px-5 py-2.5 text-xs font-semibold hover:opacity-90 transition"
                  >
                    <span>Request Chapter Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* National Core Committee */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[hsl(0_0%_65%)] mb-3">
                  Leadership &amp; Governance
                </p>
                <h3 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
                  National Core Committee{' '}
                  <span className="font-serif-accent italic font-normal">Tenure 2026–2027</span>
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {DEMO_COMMITTEE_MEMBERS.slice(0, 10).map((m) => (
                <div
                  key={m.id}
                  className="rounded-xl bg-[#0d0d0d] border border-white/15 p-3.5 hover:border-white/30 transition"
                >
                  <div className="aspect-square rounded-lg overflow-hidden bg-black mb-3">
                    <img
                      src={m.image}
                      alt={m.name}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-sm font-semibold text-white truncate">{m.name}</p>
                  <p className="text-[11px] text-[hsl(0_0%_65%)] truncate">{m.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Public Speaking FAQ */}
          <div className="max-w-3xl mx-auto">
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white text-center mb-8">
              Frequently Asked Questions
            </h3>
            <div className="space-y-3">
              {PUBLIC_SPEAKING_FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className="rounded-xl bg-[#0d0d0d] border border-white/15 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 p-5 text-left cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-semibold text-white">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[hsl(0_0%_65%)] shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 pt-0 text-sm text-[hsl(0_0%_65%)] leading-relaxed border-t border-white/10">
                        <p className="pt-4">{item.a}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Initiative Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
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
              className="rounded-2xl bg-[#0d0d0d] border border-white/20 max-w-2xl w-full p-6 sm:p-8 max-h-[90vh] overflow-y-auto text-white"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <span className="text-xs font-medium text-[hsl(0_0%_65%)]">
                    {selected.subtitle} &bull; {selected.cost}
                  </span>
                  <h3 className="text-2xl font-bold mt-1">{selected.name}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close Initiative Details"
                  className="p-2 rounded-lg border border-white/15 hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="rounded-xl overflow-hidden bg-black mb-5 aspect-video border border-white/10">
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

              <p className="text-sm sm:text-base text-white/90 leading-relaxed mb-4">
                {selected.details}
              </p>

              <div className="rounded-xl bg-black border border-white/10 p-4 mb-6">
                <p className="text-xs uppercase tracking-wider text-[hsl(0_0%_65%)] mb-1">
                  Key Outcomes
                </p>
                <p className="text-sm text-white/80">{selected.benefits}</p>
              </div>

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="px-4 py-2 rounded-full border border-white/20 text-xs font-semibold hover:bg-white/5 cursor-pointer"
                >
                  Close
                </button>
                <a
                  href={selected.applyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-white text-black text-xs font-semibold hover:opacity-90"
                >
                  <span>Join / Apply</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

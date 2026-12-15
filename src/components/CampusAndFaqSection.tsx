import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Building2, ChevronDown, ExternalLink, GraduationCap } from 'lucide-react';
import { CAMPUS_BENEFITS, EXTERNAL_LINKS, PUBLIC_SPEAKING_FAQS } from '../data/interactupData';
import ThemeSpecularButton from './ThemeSpecularButton';

interface CampusAndFaqSectionProps {
  onOpenPartnerModal: (defaultTab?: 'college' | 'audit' | 'brand') => void;
}

export function CampusAndFaqSection({ onOpenPartnerModal }: CampusAndFaqSectionProps) {
  const [activeBenefit, setActiveBenefit] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const currentBenefit = CAMPUS_BENEFITS[activeBenefit];

  return (
    <>
      {/* SECTION 08 — COLLEGE AND UNIVERSITY PARTNERSHIPS */}
      <section id="campus-chapters" className="py-16 lg:py-24 border-t border-[var(--border-light)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[var(--brand-emerald)] mb-3">
                <GraduationCap className="w-4 h-4" />
                College &amp; University Partnerships
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)] mb-4">
                Launch an Official InteractUp College Chapter on Your Campus
              </h2>
              <p className="text-base sm:text-lg text-[var(--ink-muted)] leading-relaxed mb-6">
                Partner with our National Committees to bring verified campus visibility,
                student-support R&amp;D, live industry projects, curated internships, and
                international delegation pathways directly to students across every academic stream
                on your campus.
              </p>

              <div className="flex flex-wrap gap-3">
                <ThemeSpecularButton
                  type="button"
                  variant="primary"
                  size="sm"
                  radius={12}
                  onClick={() => onOpenPartnerModal('college')}
                  className="!px-5 !py-2.5 text-sm font-semibold"
                >
                  <span>Open a College Collab</span>
                  <ArrowRight className="w-4 h-4" />
                </ThemeSpecularButton>
                <ThemeSpecularButton
                  type="button"
                  variant="secondary"
                  size="sm"
                  radius={12}
                  onClick={() => onOpenPartnerModal('brand')}
                  className="!px-5 !py-2.5 text-sm font-semibold"
                >
                  <span>Brand &amp; Audit Partnerships</span>
                </ThemeSpecularButton>
              </div>
            </div>

            <div className="lg:col-span-5 editorial-card p-6">
              <p className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[var(--ink-faint)] mb-2">
                Partner Chapter Highlights
              </p>
              <h3 className="font-display text-xl font-bold text-[var(--ink)] mb-2">
                Benefits That You Cannot Ignore
              </h3>
              <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                What partner colleges unlock for students across every discipline, plus ongoing
                opportunities disclosed directly to official chapters.
              </p>
            </div>
          </div>

          {/* Interactive 7-Step Benefit Showcase */}
          <div className="editorial-card p-5 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* 7-Step Selector List */}
              <div className="lg:col-span-5 flex flex-col gap-2">
                {CAMPUS_BENEFITS.map((b, idx) => {
                  const active = idx === activeBenefit;
                  return (
                    <button
                      key={b.number}
                      type="button"
                      onClick={() => setActiveBenefit(idx)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all cursor-pointer ${
                        active
                          ? 'bg-[var(--ink)] text-[var(--surface)] shadow-sm'
                          : 'bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)] border border-[var(--border-light)]'
                      }`}
                    >
                      <span className="font-mono-tabular text-xs font-bold opacity-75">
                        {b.number}
                      </span>
                      <span className="text-sm font-semibold">{b.title}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active Benefit Detail Panel */}
              <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl bg-[var(--surface)] border border-[var(--border-light)] p-6 sm:p-8 min-h-[280px]">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 rounded-full text-xs font-mono-tabular font-bold bg-[var(--brand-violet-soft)] text-[var(--brand-violet)]">
                      Benefit {currentBenefit.number} / 07
                    </span>
                    <Building2 className="w-5 h-5 text-[var(--ink-faint)]" />
                  </div>
                  <h4 className="font-display text-2xl sm:text-3xl font-bold text-[var(--ink)] mb-3">
                    {currentBenefit.title}
                  </h4>
                  <p className="text-base text-[var(--ink-muted)] leading-relaxed">
                    {currentBenefit.desc}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-[var(--border-light)] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5">
                    {CAMPUS_BENEFITS.map((b, idx) => (
                      <button
                        key={b.number}
                        type="button"
                        aria-label={`Select benefit ${idx + 1}`}
                        onClick={() => setActiveBenefit(idx)}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          idx === activeBenefit
                            ? 'w-6 bg-[var(--brand-violet)]'
                            : 'w-2 bg-[var(--border-light)]'
                        }`}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenPartnerModal('college')}
                    className="cta-dark inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer"
                  >
                    <span>Request Partner Chapter Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 09 — PUBLIC SPEAKING GUIDE AND FAQ */}
      <section id="faq" className="py-16 lg:py-24 border-t border-[var(--border-light)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5">
              <p className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[var(--brand-violet)] mb-2">
                PUBLIC SPEAKING GUIDE &amp; FAQ
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)] mb-4">
                LEARN &amp; PRACTICE PUBLIC SPEAKING GLOBALLY
              </h2>
              <p className="text-base text-[var(--ink-muted)] leading-relaxed">
                Everything you need to start conquering stage fear, building fluency, and speaking
                confidently on any global stage.
              </p>
            </div>

            <div className="lg:col-span-7 space-y-3">
              {PUBLIC_SPEAKING_FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="editorial-card overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer"
                    >
                      <span className="font-display text-base sm:text-lg font-bold text-[var(--ink)]">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[var(--ink-faint)] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0 text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed border-t border-[var(--border-light)]/60">
                            <p className="pt-4">{item.a}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10 — COMMUNITY CONNECTION AND UNIVERSITY IMMERSION */}
      <section id="immersion" className="py-16 lg:py-20 border-t border-[var(--border-light)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="editorial-card p-6 sm:p-10 lg:p-12 overflow-hidden relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[var(--brand-amber-soft)] text-[var(--brand-amber)] mb-3">
                  Connect With InteractUp
                </span>
                <p className="text-sm font-medium text-[var(--ink-muted)] mb-3">
                  Official community updates, live project announcements &amp; campus highlights.
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[var(--ink)] mb-3">
                  University Immersion Program New Delhi Edition
                </h2>
                <p className="text-base text-[var(--ink-muted)] mb-6">
                  Institutional Experiential Learning • Pedagogy, Market Sprints, Mind Games &amp;
                  Cultural Immersion
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="/immersion.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cta-dark inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold"
                  >
                    <span>Open Full Page</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <a
                    href={EXTERNAL_LINKS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cta-light inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold"
                  >
                    <span>LinkedIn Updates</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-4 rounded-2xl bg-[var(--surface)] border border-[var(--border-light)] p-5">
                <p className="font-mono-tabular text-xs uppercase tracking-wider text-[var(--ink-faint)] mb-3">
                  Immersion Tracks
                </p>
                <ul className="space-y-2.5 text-sm font-medium text-[var(--ink)]">
                  <li className="flex items-center justify-between">
                    <span>Pedagogy &amp; Workshops</span>
                    <span className="font-mono-tabular text-xs text-[var(--brand-violet)]">01</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span>Market Sprints &amp; Simulations</span>
                    <span className="font-mono-tabular text-xs text-[var(--brand-violet)]">02</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span>Mind Games &amp; Delhi Exposure</span>
                    <span className="font-mono-tabular text-xs text-[var(--brand-violet)]">03</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span>Cultural Immersion Cohort</span>
                    <span className="font-mono-tabular text-xs text-[var(--brand-violet)]">04</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

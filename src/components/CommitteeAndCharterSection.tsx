import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Award, ChevronLeft, ChevronRight, Eye, Orbit, ShieldCheck } from 'lucide-react';
import { PRIVILEGE_CHARTER_BENEFITS } from '../data/interactupData';
import type { CommitteeMember } from '../types/interactup';

interface CommitteeAndCharterSectionProps {
  members: CommitteeMember[];
  tenures: string[];
}

export function CommitteeAndCharterSection({
  members,
  tenures,
}: CommitteeAndCharterSectionProps) {
  const [viewMode, setViewMode] = useState<'orbital' | 'directory' | 'benefits'>('orbital');
  const [selectedTenure, setSelectedTenure] = useState(tenures[0] || 'Tenure 2026 - 2027');
  const [activeIndex, setActiveIndex] = useState(0);

  const filteredMembers = members.filter(
    (m) => !selectedTenure || m.tenure === selectedTenure
  );
  const displayMembers = filteredMembers.length > 0 ? filteredMembers : members;
  const safeIndex = activeIndex % Math.max(1, displayMembers.length);

  const prevMember = () => {
    setActiveIndex((prev) => (prev - 1 + displayMembers.length) % displayMembers.length);
  };
  const nextMember = () => {
    setActiveIndex((prev) => (prev + 1) % displayMembers.length);
  };

  return (
    <>
      {/* SECTION 17 & 18 — NATIONAL CORE COMMITTEE & MEET THE TEAM */}
      <section id="committee" className="py-16 lg:py-24 border-t border-[var(--border-light)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[var(--brand-amber)] mb-2">
                {viewMode === 'directory' ? 'MEET THE TEAM' : 'LEADERSHIP & GOVERNANCE'}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)] mb-3">
                NATIONAL CORE COMMITTEE MEMBERS
              </h2>
              <p className="text-base text-[var(--ink-muted)] leading-relaxed">
                {viewMode === 'directory'
                  ? 'Meet the people who make it happen — members united by a shared purpose of empowering individuals, nurturing talent, and creating opportunities for growth.'
                  : 'Recognizing our dedicated student and alumni leadership who steered InteractUp across diverse operational tenures.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  setViewMode(viewMode === 'benefits' ? 'orbital' : 'benefits')
                }
                className="cta-dark inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer"
              >
                <Award className="w-4 h-4" />
                <span>Benefits of National Core Committee Member</span>
              </button>

              {viewMode === 'orbital' ? (
                <button
                  type="button"
                  onClick={() => setViewMode('directory')}
                  className="cta-light inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer"
                >
                  <Eye className="w-4 h-4" />
                  <span>See All</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setViewMode('orbital')}
                  className="cta-light inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer"
                >
                  <Orbit className="w-4 h-4" />
                  <span>Return to 3D Orbital Animation</span>
                </button>
              )}
            </div>
          </div>

          {/* Directory Subheader + Tenure Filter */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[var(--border-light)] mb-8">
            <div>
              <h3 className="font-display text-lg font-bold text-[var(--ink)]">
                National Core Committee Directory
              </h3>
              <p className="text-xs sm:text-sm text-[var(--ink-muted)]">
                Recognizing dedicated student leadership and alumni who steered InteractUp across
                diverse operational tenures.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono-tabular text-xs font-semibold text-[var(--brand-violet)] px-3 py-1 rounded-full bg-[var(--brand-violet-soft)]">
                @INTERACTUP
              </span>
              {tenures.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => {
                    setSelectedTenure(t);
                    setActiveIndex(0);
                  }}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                    selectedTenure === t
                      ? 'bg-[var(--ink)] text-[var(--surface)]'
                      : 'bg-[var(--surface-raised)] text-[var(--ink-muted)] border border-[var(--border-light)]'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Content Area */}
          {displayMembers.length === 0 ? (
            <div className="editorial-card p-10 text-center">
              <p className="font-display text-lg font-semibold text-[var(--ink)]">
                Tenure Rosters &amp; Profiles Under Curation
              </p>
              <p className="text-sm text-[var(--ink-muted)] mt-1">
                Select Tenure 2026 - 2027 to view active leadership profiles.
              </p>
            </div>
          ) : viewMode === 'orbital' ? (
            /* 3D Orbital Showcase */
            <div className="editorial-card p-6 sm:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 flex flex-col items-center">
                  <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full border border-dashed border-[var(--border-light)] flex items-center justify-center p-4">
                    <motion.div
                      key={displayMembers[safeIndex].id}
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3 }}
                      className="w-48 h-48 sm:w-56 sm:h-56 rounded-full overflow-hidden ring-4 ring-[var(--brand-amber)]/30 shadow-xl bg-[var(--surface)]"
                    >
                      <img
                        src={displayMembers[safeIndex].image || '/assets/images/logo.png'}
                        alt={displayMembers[safeIndex].name}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                  </div>

                  <div className="flex items-center gap-3 mt-6">
                    <button
                      type="button"
                      onClick={prevMember}
                      aria-label="Previous Committee Member"
                      className="p-2.5 rounded-xl bg-[var(--surface)] border border-[var(--border-light)] hover:bg-[var(--surface-hover)] cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="font-mono-tabular text-xs font-semibold text-[var(--ink-muted)]">
                      {safeIndex + 1} / {displayMembers.length}
                    </span>
                    <button
                      type="button"
                      onClick={nextMember}
                      aria-label="Next Committee Member"
                      className="p-2.5 rounded-xl bg-[var(--surface)] border border-[var(--border-light)] hover:bg-[var(--surface-hover)] cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[var(--brand-amber-soft)] text-[var(--brand-amber)] mb-3">
                    {displayMembers[safeIndex].tenure} • {displayMembers[safeIndex].desc}
                  </span>
                  <h3 className="font-display text-3xl sm:text-4xl font-bold text-[var(--ink)] mb-3">
                    {displayMembers[safeIndex].name}
                  </h3>
                  <p className="text-base text-[var(--ink-muted)] leading-relaxed mb-6">
                    {displayMembers[safeIndex].trait}
                  </p>

                  {/* Quick Avatar Strip */}
                  <div className="flex flex-wrap gap-2">
                    {displayMembers.map((m, idx) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        title={m.name}
                        className={`w-10 h-10 rounded-full overflow-hidden border-2 transition cursor-pointer ${
                          idx === safeIndex
                            ? 'border-[var(--brand-amber)] scale-110'
                            : 'border-[var(--border-light)] opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={m.image || '/assets/images/logo.png'}
                          alt={m.name}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : viewMode === 'directory' ? (
            /* Full Meet The Team Directory */
            <div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
                {displayMembers.map((m) => (
                  <div key={m.id} className="editorial-card editorial-card-interactive p-5">
                    <div className="aspect-square rounded-2xl overflow-hidden bg-[var(--surface)] border border-[var(--border-light)] mb-4">
                      <img
                        src={m.image || '/assets/images/logo.png'}
                        alt={m.name}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="inline-block text-[11px] font-semibold text-[var(--brand-amber)] mb-1">
                      {m.desc}
                    </span>
                    <h4 className="font-display text-lg font-bold text-[var(--ink)]">{m.name}</h4>
                    <p className="text-xs text-[var(--ink-muted)] mt-1 leading-relaxed">{m.trait}</p>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setViewMode('orbital')}
                className="cta-light inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to National Core Committee Directory</span>
              </button>
            </div>
          ) : (
            <div className="editorial-card p-6 text-sm text-[var(--ink-muted)] flex items-center justify-between">
              <span>Viewing Executive &amp; Volunteer Privilege Charter below.</span>
              <button
                type="button"
                onClick={() => setViewMode('orbital')}
                className="text-xs font-semibold text-[var(--brand-violet)] hover:underline cursor-pointer"
              >
                Return to 3D Orbital Animation
              </button>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 19 — EXECUTIVE AND VOLUNTEER PRIVILEGE CHARTER */}
      <section
        id="privilege-charter"
        className="py-16 lg:py-24 border-t border-[var(--border-light)]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[var(--brand-violet)] mb-2">
              EXECUTIVE &amp; VOLUNTEER PRIVILEGE CHARTER
            </p>
            <p className="font-mono-tabular text-xs font-medium uppercase tracking-wider text-[var(--ink-faint)] mb-3">
              CAREER VAULT &amp; ANNUAL COMMUNITY ENDOWMENT
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)] mb-4">
              Benefits of National Core Committee Member
            </h2>
            <p className="text-base sm:text-lg text-[var(--ink-muted)] leading-relaxed">
              If you are a member of National Core Committee and are volunteering for the NGO, you
              will get following benefits.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PRIVILEGE_CHARTER_BENEFITS.map((item, idx) => (
              <div
                key={item.id}
                className={`editorial-card p-6 flex flex-col justify-between ${
                  idx === PRIVILEGE_CHARTER_BENEFITS.length - 1 ? 'md:col-span-2 lg:col-span-3' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[var(--brand-violet-soft)] text-[var(--brand-violet)]">
                      {item.tag}
                    </span>
                    <span className="font-mono-tabular text-xs font-bold text-[var(--ink-faint)]">
                      {item.num}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[var(--ink)] mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--ink-muted)] leading-relaxed mb-5">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-[var(--border-light)] flex items-center gap-2 text-xs font-semibold text-[var(--brand-emerald)]">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>{item.footer}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

import { motion } from 'framer-motion';
import { ArrowRight, Briefcase, GraduationCap, HeartHandshake, Rocket, Sparkles, Trophy } from 'lucide-react';
import { WORK_PROMISE_CARDS } from '../data/interactupData';
import type { CompetitionItem } from '../types/interactup';
import { GlassBox } from './GlassBox';
import ThemeSpecularButton from './ThemeSpecularButton';

interface CommunityAndPromiseProps {
  competitions: CompetitionItem[];
  onOpenImpact: () => void;
  onOpenAllCompetitions: () => void;
}

export function CommunityAndPromise({
  competitions,
  onOpenImpact,
  onOpenAllCompetitions,
}: CommunityAndPromiseProps) {
  const featuredComp = competitions[0];

  return (
    <>
      {/* SECTION 03 — COMMUNITY CONNECTION & ACTIVE COMPETITIONS */}
      <section className="py-16 lg:py-24 border-t border-[var(--border-light)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            {/* Left Visual Community Preview (GlassSurface) */}
            <div className="lg:col-span-6">
              <GlassBox borderRadius={20} backgroundOpacity={0.08} innerClassName="p-5 sm:p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--brand-emerald)] bg-[var(--brand-emerald-soft)] px-3 py-1 rounded-full">
                    <HeartHandshake className="w-3.5 h-3.5" />
                    Connect Circle Preview
                  </span>
                  <span className="font-mono-tabular text-xs text-[var(--ink-faint)]">
                    Zero-Ego Fellowship
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--ink)]">
                  Do you want to make friends?
                </h3>
                <p className="text-sm sm:text-base text-[var(--ink-muted)] mt-2 mb-5">
                  Connect with genuine, supportive student builders.
                </p>

                {/* Non-fabricated representative community cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                  <div className="rounded-xl bg-[var(--surface)] border border-[var(--border-light)] p-3.5">
                    <div className="flex items-center gap-2.5 mb-2">
                      <div className="w-8 h-8 rounded-full bg-[var(--brand-violet-soft)] text-[var(--brand-violet)] flex items-center justify-center font-mono-tabular text-xs font-bold">
                        CC
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-[var(--ink)]">Weekend Peer Pod</p>
                        <p className="text-[11px] text-[var(--ink-faint)]">10–12 Builders / Batch</p>
                      </div>
                    </div>
                    <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
                      Safe, judgment-free circles across Engineering, Law, Medical, Management &amp; Arts.
                    </p>
                  </div>

                  <div className="rounded-xl bg-[var(--surface)] border border-[var(--border-light)] p-3.5">
                    <div className="flex items-center gap-2.5 mb-2">
                      <div className="w-8 h-8 rounded-full bg-[var(--brand-emerald-soft)] text-[var(--brand-emerald)] flex items-center justify-center font-mono-tabular text-xs font-bold">
                        AC
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-[var(--ink)]">Active Competitions</p>
                        <p className="text-[11px] text-[var(--ink-faint)]">Impromptu &amp; Case Leagues</p>
                      </div>
                    </div>
                    <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
                      Weekly JAM rounds, Turncoat debates, and national showcases with verified badges.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[var(--border-light)]">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span className="text-xs font-semibold text-[var(--ink)]">
                      6,000+ Community Members
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenAllCompetitions}
                    className="text-xs font-semibold text-[var(--brand-violet)] hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Trophy className="w-3.5 h-3.5" />
                    <span>Active Competitions ({competitions.length})</span>
                  </button>
                </div>
              </GlassBox>
            </div>

            {/* Right Editorial Callout: DON'T JUST WATCH. JUMP IN! */}
            <div className="lg:col-span-6 lg:pl-6">
              <span className="inline-flex items-center gap-1.5 font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[var(--brand-violet)] mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                Live Showcases &amp; Community Action
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)] mb-4">
                DON&apos;T JUST WATCH. JUMP IN!
              </h2>

              {featuredComp && (
                <div className="editorial-card p-5 mb-6">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[var(--brand-amber-soft)] text-[var(--brand-amber)]">
                      {featuredComp.badge}
                    </span>
                    <span className="text-[11px] font-mono-tabular text-[var(--ink-faint)]">
                      Open Registration
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[var(--ink)] mb-1.5">
                    {featuredComp.title}
                  </h3>
                  <p className="text-sm text-[var(--ink-muted)] leading-relaxed mb-4">
                    {featuredComp.desc}
                  </p>
                  <a
                    href={featuredComp.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--brand-violet)] hover:underline"
                  >
                    <span>Apply Now &amp; Register</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3">
                <ThemeSpecularButton
                  type="button"
                  variant="primary"
                  size="sm"
                  radius={12}
                  onClick={onOpenImpact}
                  className="!px-5 !py-2.5 text-sm font-semibold"
                >
                  <span>Our Impact</span>
                  <ArrowRight className="w-4 h-4" />
                </ThemeSpecularButton>
                <ThemeSpecularButton
                  type="button"
                  variant="secondary"
                  size="sm"
                  radius={12}
                  onClick={onOpenAllCompetitions}
                  className="!px-5 !py-2.5 text-sm font-semibold"
                >
                  <span>View All List</span>
                </ThemeSpecularButton>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 04 — OUR WORK PROMISE: DEVELOPMENT & HAPPINESS */}
      <section id="work-promise" className="py-16 lg:py-24 border-t border-[var(--border-light)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[var(--ink-faint)] mb-2">
              OUR WORK PROMISE
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)] mb-4">
              DEVELOPMENT &amp; HAPPINESS
            </h2>
            <p className="text-base sm:text-lg text-[var(--ink-muted)] leading-relaxed">
              Dedicated pathways built to accelerate career readiness, real-world execution, and
              authentic growth for every member.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WORK_PROMISE_CARDS.map((card, index) => {
              const Icon =
                card.id === 'students'
                  ? GraduationCap
                  : card.id === 'professionals'
                  ? Briefcase
                  : Rocket;
              const badgeClass =
                card.accent === 'violet'
                  ? 'bg-[var(--brand-violet-soft)] text-[var(--brand-violet)]'
                  : card.accent === 'emerald'
                  ? 'bg-[var(--brand-emerald-soft)] text-[var(--brand-emerald)]'
                  : 'bg-[var(--brand-amber-soft)] text-[var(--brand-amber)]';

              return (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                >
                  <GlassBox borderRadius={18} backgroundOpacity={0.07} innerClassName="p-6 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase ${badgeClass}`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        {card.badge}
                      </span>
                      <span className="font-mono-tabular text-xs text-[var(--ink-faint)]">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-[var(--ink)] mb-3 leading-snug">
                      {card.title}
                    </h3>
                    <p className="text-sm text-[var(--ink-muted)] leading-relaxed mb-6">
                      {card.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[var(--border-light)]">
                    {card.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-[var(--surface)] border border-[var(--border-light)] text-[var(--ink-muted)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  </GlassBox>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

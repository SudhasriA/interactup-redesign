import { ArrowUpRight, Brain, CheckCircle2, Clock, Rocket, Users } from 'lucide-react';
import { EXTERNAL_LINKS, PORTAL_CARDS } from '../data/interactupData';
import { GlassBox } from './GlassBox';

export function StartupNutrientsPortal() {
  return (
    <>
      {/* SECTION 20 — STARTUP LAUNCHPAD */}
      <section
        id="startup-launchpad"
        className="py-16 lg:py-24 border-t border-[var(--border-light)]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[var(--brand-amber)] mb-2">
                BUILDERS LAUNCHPAD
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)] mb-4">
                STARTUP LAUNCHPAD
              </h2>
              <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed mb-6">
                Turn theories into real execution. Co-create early-stage products and track
                operational checklists.
              </p>

              <div className="editorial-card p-5 mb-4">
                <h3 className="font-display text-base font-bold text-[var(--ink)] mb-1.5">
                  Startup Check-in Guidelines
                </h3>
                <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                  Our weekly peer checking session focuses on getting early feedback, resolving
                  launch roadblocks, and building minimum viable products. Zero transactional
                  card-swapping. Just peer ownership.
                </p>
              </div>

              <div className="space-y-2.5 text-xs sm:text-sm text-[var(--ink-muted)]">
                <p>
                  <strong className="text-[var(--ink)]">MVP Testing:</strong> Launch a functional,
                  simple mockup of your business to the community.
                </p>
                <p>
                  <strong className="text-[var(--ink)]">Co-Founder Matchmaking:</strong>{' '}
                  Interconnect with peers across engineering, medicine, law, design, and business
                  who complement your operating qualities.
                </p>
                <p>
                  <strong className="text-[var(--ink)]">Venture Pitching:</strong> Share outlines
                  and pitch files inside safe weekend showcases.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="editorial-card overflow-hidden">
                <div className="px-5 py-3.5 border-b border-[var(--border-light)] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Rocket className="w-4 h-4 text-[var(--brand-amber)]" />
                    <span className="text-xs font-semibold text-[var(--ink)]">
                      Co-Founder Matching Portal
                    </span>
                  </div>
                  <span className="font-mono-tabular text-[11px] text-[var(--brand-emerald)] font-semibold">
                    Weekly Check-Ins
                  </span>
                </div>

                <div className="p-5 sm:p-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="glass-box p-3.5">
                      <p className="text-[11px] font-mono-tabular uppercase text-[var(--ink-faint)] mb-1">
                        Startup Idea &amp; Business Model
                      </p>
                      <p className="text-xs font-semibold text-[var(--ink)]">
                        Early-Stage MVP Validation &amp; Unit Economics
                      </p>
                    </div>
                    <div className="glass-box p-3.5">
                      <p className="text-[11px] font-mono-tabular uppercase text-[var(--ink-faint)] mb-1">
                        Required Skills
                      </p>
                      <div className="flex flex-wrap gap-1.5 mt-1">
                        {['Engineering', 'Law', 'Design', 'Business'].map((s) => (
                          <span
                            key={s}
                            className="px-2 py-0.5 rounded-md bg-[var(--surface-pure)] border border-[var(--border-light)] text-[10px] font-medium"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <p className="text-xs text-[var(--ink-muted)] max-w-sm">
                      Submit your startup idea outline and list what operational skills you are
                      seeking. Our system matches you directly with compatible builder profiles.
                    </p>
                    <a
                      href={EXTERNAL_LINKS.blueprintForm}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cta-dark inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold"
                    >
                      <span>Submit Pitch Deck</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 21 — MIND NUTRIENTS */}
      <section id="mind-nutrients" className="py-16 lg:py-24 border-t border-[var(--border-light)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <div className="editorial-card overflow-hidden">
                <div className="px-5 py-3.5 border-b border-[var(--border-light)] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Brain className="w-4 h-4 text-[var(--brand-violet)]" />
                    <span className="text-xs font-semibold text-[var(--ink)]">
                      Mind Nutrients — Peer Learning Workspace
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono-tabular text-[11px] font-semibold text-[var(--brand-violet)]">
                    <Clock className="w-3.5 h-3.5" /> 10-Min Teach Timer
                  </span>
                </div>

                <div className="p-5 sm:p-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="glass-box p-3.5">
                      <p className="text-[11px] font-mono-tabular uppercase text-[var(--ink-faint)] mb-1">
                        Weekly Topic Domains
                      </p>
                      <p className="text-xs font-semibold text-[var(--ink)]">
                        AI Workflows, Policy &amp; Law, Healthcare/Tech, Valuation
                      </p>
                    </div>
                    <div className="glass-box p-3.5">
                      <p className="text-[11px] font-mono-tabular uppercase text-[var(--ink-faint)] mb-1">
                        Study Group Format
                      </p>
                      <p className="text-xs font-semibold text-[var(--ink)] inline-flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-[var(--brand-emerald)]" />
                        6–7 Builders / Invite-Only Pod
                      </p>
                    </div>
                  </div>

                  <div className="glass-box p-4">
                    <ul className="space-y-2 text-xs text-[var(--ink)]">
                      {[
                        'Refines rapid thought structuring under strict timers.',
                        'Accelerates upskilling by teaching others what you learn.',
                        'Builds lasting, zero-jealousy professional networks.',
                      ].map((b) => (
                        <li key={b} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[var(--brand-emerald)] shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <p className="text-xs text-[var(--ink-muted)] max-w-sm">
                      To preserve high-quality sharing Batches are strictly invite-only.
                    </p>
                    <a
                      href={EXTERNAL_LINKS.mindNutrientsForm}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cta-dark inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold"
                    >
                      <span>Apply for Invite Allocation</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2">
              <p className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[var(--brand-violet)] mb-2">
                PEER INTELLECTUAL HUB
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)] mb-4">
                MIND NUTRIENTS
              </h2>
              <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed mb-5">
                Weekly peer-learning batches where members across every discipline take turns
                teaching practical modern frameworks.
              </p>
              <div className="editorial-card p-5">
                <h3 className="font-display text-base font-bold text-[var(--ink)] mb-1.5">
                  How Mind Nutrients Operates
                </h3>
                <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                  Every week, groups of 6-7 student builders pick complex modern topics (AI
                  workflows, policy &amp; law, healthcare/tech systems, strategy, valuation) to
                  study independently and then teach in 10 minutes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 22 — CENTRALIZED APPLICATION PORTAL */}
      <section id="portal" className="py-16 lg:py-24 border-t border-[var(--border-light)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)] mb-4">
              CENTRALIZED APPLICATION PORTAL
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed">
              Access open registration forms and contact community admins directly. All student
              matches are completely free.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PORTAL_CARDS.map((card) => (
              <GlassBox
                key={card.name}
                borderRadius={18}
                backgroundOpacity={0.07}
                innerClassName="p-5 flex flex-col justify-between h-full"
              >
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--surface-pure)] border border-[var(--border-light)] text-[var(--ink-faint)] mb-3">
                    {card.category}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[var(--ink)] mb-1.5">
                    {card.name}
                  </h3>
                  <p className="text-sm text-[var(--ink-muted)] leading-relaxed mb-5">
                    {card.desc}
                  </p>
                </div>

                <a
                  href={card.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-light inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold"
                >
                  <span>Apply / Open Form</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </GlassBox>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

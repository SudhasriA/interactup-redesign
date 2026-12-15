import { ArrowRight, ArrowUpRight, Brain, CheckCircle2, Clock, MessageCircle, Rocket, Users } from 'lucide-react';
import { EXTERNAL_LINKS, PORTAL_CARDS } from '../data/interactupData';
import { PixelDissolve } from './PixelDissolve';

export function LaunchpadNutrientsPortalFooter() {
  return (
    <>
      {/* SECTION 20 — STARTUP LAUNCHPAD (GRAPHIC 14 WORKSPACE) */}
      <section id="startup-launchpad" className="py-20 lg:py-24 border-t border-[var(--border-light)]">
        <div className="max-w-[1080px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[var(--brand-amber)] mb-2">
                BUILDERS LAUNCHPAD
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[var(--ink)] mb-4">
                STARTUP LAUNCHPAD
              </h2>
              <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed mb-6">
                Turn theories into real execution. Co-create early-stage products and track
                operational checklists.
              </p>

              <div className="editorial-card p-5 mb-4">
                <h3 className="font-display text-base font-semibold text-[var(--ink)] mb-1.5">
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

            {/* Founder Workspace Visual */}
            <div className="lg:col-span-7">
              <div className="editorial-card overflow-hidden bg-[var(--surface-pure)]">
                <div className="px-5 py-3.5 border-b border-[var(--border-light)] bg-[var(--surface-raised)] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Rocket className="w-4 h-4 text-[var(--brand-amber)]" />
                    <span className="text-xs font-semibold text-[var(--ink)]">
                      Startup Launchpad — Co-Founder Matching Portal
                    </span>
                  </div>
                  <span className="font-mono-tabular text-[11px] text-[var(--brand-emerald)] font-semibold">
                    Weekly Check-Ins
                  </span>
                </div>

                <div className="p-5 sm:p-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-xl bg-[var(--surface)] border border-[var(--border-light)]">
                      <p className="text-[11px] font-mono-tabular uppercase text-[var(--ink-faint)] mb-1">
                        Startup Idea &amp; Business Model
                      </p>
                      <p className="text-xs font-semibold text-[var(--ink)]">
                        Early-Stage MVP Validation &amp; Unit Economics
                      </p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[var(--surface)] border border-[var(--border-light)]">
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

                  <div className="p-4 rounded-xl bg-[var(--surface)] border border-[var(--border-light)]">
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="font-semibold text-[var(--ink)]">
                        Project Progress Pipeline
                      </span>
                      <span className="font-mono-tabular text-[11px] text-[var(--ink-faint)]">
                        Ideation → MVP → Pitch Deck
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-[var(--surface-pure)] overflow-hidden border border-[var(--border-light)]">
                      <div className="h-full w-3/4 bg-[var(--brand-amber)] rounded-full" />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <p className="text-xs text-[var(--ink-muted)] max-w-sm">
                      Submit your startup idea outline and list what operational skills you are
                      seeking.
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

      {/* SECTION 21 — MIND NUTRIENTS (GRAPHIC 15 WORKSPACE) */}
      <section id="mind-nutrients" className="py-20 lg:py-24 border-t border-[var(--border-light)]">
        <div className="max-w-[1080px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Learning Workspace Visual */}
            <div className="lg:col-span-7 order-2 lg:order-1">
              <div className="editorial-card overflow-hidden bg-[var(--surface-pure)]">
                <div className="px-5 py-3.5 border-b border-[var(--border-light)] bg-[var(--surface-raised)] flex items-center justify-between">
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
                    <div className="p-3.5 rounded-xl bg-[var(--surface)] border border-[var(--border-light)]">
                      <p className="text-[11px] font-mono-tabular uppercase text-[var(--ink-faint)] mb-1">
                        Weekly Topic Domains
                      </p>
                      <p className="text-xs font-semibold text-[var(--ink)]">
                        AI Workflows, Policy &amp; Law, Healthcare/Tech, Valuation
                      </p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[var(--surface)] border border-[var(--border-light)]">
                      <p className="text-[11px] font-mono-tabular uppercase text-[var(--ink-faint)] mb-1">
                        Study Group Format
                      </p>
                      <p className="text-xs font-semibold text-[var(--ink)] inline-flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-[var(--brand-emerald)]" />
                        6–7 Builders / Invite-Only Pod
                      </p>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-[var(--surface)] border border-[var(--border-light)]">
                    <p className="text-[11px] font-mono-tabular uppercase text-[var(--ink-faint)] mb-2">
                      Session Progress &amp; Learning Notes
                    </p>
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
              <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[var(--ink)] mb-4">
                MIND NUTRIENTS
              </h2>
              <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed mb-5">
                Weekly peer-learning batches where members across every discipline take turns
                teaching practical modern frameworks.
              </p>
              <div className="editorial-card p-5">
                <h3 className="font-display text-base font-semibold text-[var(--ink)] mb-1.5">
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
      <section id="portal" className="py-20 lg:py-24 border-t border-[var(--border-light)]">
        <div className="max-w-[1080px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-[640px] mx-auto mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[var(--ink)] mb-3">
              CENTRALIZED APPLICATION PORTAL
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed">
              Access open registration forms and contact community admins directly. All student
              matches are completely free.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PORTAL_CARDS.map((card) => (
              <div
                key={card.name}
                className="editorial-card editorial-card-interactive p-5 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--surface)] border border-[var(--border-light)] text-[var(--ink-faint)] mb-3">
                    {card.category}
                  </span>
                  <h3 className="font-display text-base font-semibold text-[var(--ink)] mb-1.5">
                    {card.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed mb-5">
                    {card.desc}
                  </p>
                </div>

                <a
                  href={card.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-light inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold"
                >
                  <span>Apply / Open Form</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GRAPHIC 16 — FINAL COMMUNITY CTA (COFOUNDER CLOSING COMPOSITION) */}
      <section className="pt-20 pb-16 lg:pt-28 lg:pb-20 border-t border-[var(--border-light)]">
        <div className="max-w-[680px] mx-auto px-4 text-center">
          <img
            src="/assets/images/logo.png"
            alt="InteractUp"
            className="w-11 h-11 rounded-xl object-contain bg-white p-1 shadow-sm mx-auto mb-6 ring-1 ring-black/5"
          />
          <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-normal tracking-[-0.02em] leading-[1.15] text-[var(--ink)] text-balance mb-4">
            Your next chapter starts
            <br />
            <span className="text-[var(--ink-faint)]">with one conversation.</span>
          </h2>
          <p className="text-sm sm:text-base text-[var(--ink-muted)] max-w-md mx-auto mb-8">
            Find your community, discover your strengths, and start building something meaningful
            with InteractUp.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="#circle-finder"
              className="cta-dark inline-flex items-center gap-2 px-6 h-[42px] rounded-lg text-sm font-semibold"
            >
              <span>Find Your Circle</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={EXTERNAL_LINKS.whatsappMain}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-light inline-flex items-center gap-2 px-6 h-[42px] rounded-lg text-sm font-semibold"
            >
              <MessageCircle className="w-4 h-4 text-[var(--brand-emerald)]" />
              <span>Join Official WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 23 — SCENIC PIXEL-MOSAIC FOOTER (COFOUNDER BOOKEND) */}
      <footer className="relative w-full min-h-[480px] sm:min-h-[540px] flex flex-col justify-between overflow-hidden">
        <img
          src="/assets/scenes/footer-meadow.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover select-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/45"
        />

        {/* Top Stepped Pixel-Mosaic Dissolve from #f5f5f2 */}
        <div className="relative z-10 w-full">
          <PixelDissolve direction="from-surface" />
        </div>

        {/* Giant Pixel-Art Wordmark Across the Sky */}
        <div className="relative z-10 max-w-[1200px] w-full mx-auto px-4 sm:px-6 lg:px-8 my-auto text-center select-none pointer-events-none">
          <p
            className="font-serif-wordmark text-[64px] sm:text-[116px] lg:text-[164px] leading-none tracking-tight text-white/40"
            style={{
              WebkitMaskImage:
                'repeating-linear-gradient(0deg, #000 0 6px, transparent 6px 8px), repeating-linear-gradient(90deg, #000 0 6px, transparent 6px 8px)',
              maskImage:
                'repeating-linear-gradient(0deg, #000 0 6px, transparent 6px 8px), repeating-linear-gradient(90deg, #000 0 6px, transparent 6px 8px)',
            }}
          >
            InteractUp
          </p>
        </div>

        {/* Bottom Overlaid Bar (Cofounder Footer Layout) */}
        <div className="relative z-10 max-w-[1200px] w-full mx-auto px-4 sm:px-6 lg:px-8 pb-8 pt-6 flex flex-col md:flex-row items-start md:items-end justify-between gap-6 text-white">
          <div className="space-y-2.5 max-w-md">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/35 backdrop-blur-md border border-white/20 text-[11px] font-medium">
              <img
                src="/assets/images/logo.png"
                alt="InteractUp"
                className="w-4 h-4 rounded-xs object-contain bg-white"
              />
              <span>INTERACT UP • 100% Free Global Community</span>
            </div>
            <p className="text-xs text-white/85 leading-relaxed">
              A global community of student builders and creative minds, upskilling, networking, and
              growing beyond limits.
            </p>
            <p className="text-[11px] text-white/75">
              © 2026 InteractUp Community. All rights reserved. Created for students and builders.
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-4">
            <div className="flex items-center gap-2">
              <a
                href={EXTERNAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-white text-[#171717] text-xs font-semibold shadow-sm hover:bg-white/90 transition"
              >
                LinkedIn
              </a>
              <a
                href={EXTERNAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-white text-[#171717] text-xs font-semibold shadow-sm hover:bg-white/90 transition"
              >
                Instagram
              </a>
              <a
                href={EXTERNAL_LINKS.whatsappDirect}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-white text-[#171717] text-xs font-semibold shadow-sm hover:bg-white/90 transition"
              >
                Chat on WhatsApp
              </a>
            </div>

            <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-white/90">
              <a href="#work-promise" className="hover:text-white transition">
                About
              </a>
              <a href="#initiatives" className="hover:text-white transition">
                Initiatives
              </a>
              <a href="#streak-ladder" className="hover:text-white transition">
                Streak Ladder
              </a>
              <a href="#circle-finder" className="hover:text-white transition">
                Find Your Circle
              </a>
              <a href="#committee" className="hover:text-white transition">
                Core Committee
              </a>
              <a href="/admin.html" className="hover:text-white transition">
                Admin
              </a>
            </nav>
          </div>
        </div>
      </footer>
    </>
  );
}

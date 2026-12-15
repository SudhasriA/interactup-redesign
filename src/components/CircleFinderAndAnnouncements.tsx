import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Bell, RotateCcw, Users } from 'lucide-react';
import {
  ANNOUNCEMENTS_LIST,
  CIRCLE_QUIZ_QUESTIONS,
  EXTERNAL_LINKS,
  INITIATIVES_LIST,
} from '../data/interactupData';

export function CircleFinderAndAnnouncements() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const isCompleted = step >= CIRCLE_QUIZ_QUESTIONS.length;

  const selectOption = (qId: string, optId: string) => {
    setAnswers((prev) => ({ ...prev, [qId]: optId }));
    setStep((prev) => prev + 1);
  };

  const resetQuiz = () => {
    setAnswers({});
    setStep(0);
  };

  const getRecommendedInitiatives = () => {
    const ids = new Set<string>();
    const priority = answers.priority;
    const profile = answers.profile;

    if (priority === 'speaking') {
      ids.add('fluency-sessions');
      ids.add('core-community');
      ids.add('theatre-group');
    } else if (priority === 'branding') {
      ids.add('linkedin-branding');
      ids.add('professionals');
      ids.add('inspire-talk');
    } else if (priority === 'wellness') {
      ids.add('connect-circle');
      ids.add('interactup-social');
      ids.add('interactup-international');
    } else if (priority === 'casing') {
      ids.add('mind-nutrients');
      ids.add('live-projects');
      ids.add('core-community');
    } else if (priority === 'startup') {
      ids.add('startup-group');
      ids.add('blueprint-syndicate');
      ids.add('inspire-talk');
    }

    if (profile === 'pro') ids.add('professionals');
    if (profile === 'creative') ids.add('theatre-group');
    if (profile === 'founder') ids.add('startup-group');

    return INITIATIVES_LIST.filter((item) => ids.has(item.id)).slice(0, 3);
  };

  const matchedInitiatives = isCompleted ? getRecommendedInitiatives() : [];

  return (
    <>
      {/* SECTION 15 — FIND YOUR PERFECT CIRCLE */}
      <section id="circle-finder" className="py-16 lg:py-24 border-t border-[var(--border-light)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)] mb-4">
              FIND YOUR PERFECT CIRCLE
            </h2>
            <p className="text-base sm:text-lg text-[var(--ink-muted)] leading-relaxed">
              Answer 3 brief questions to determine which InteractUp initiatives suit your
              immediate goals.
            </p>
          </div>

          <div className="editorial-card p-6 sm:p-8 lg:p-10">
            {!isCompleted ? (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[var(--brand-violet)]">
                    Question {step + 1} of {CIRCLE_QUIZ_QUESTIONS.length}
                  </span>
                  <div className="flex gap-1.5">
                    {CIRCLE_QUIZ_QUESTIONS.map((q, idx) => (
                      <span
                        key={q.id}
                        className={`h-1.5 w-8 rounded-full ${
                          idx <= step ? 'bg-[var(--brand-violet)]' : 'bg-[var(--border-light)]'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--ink)] mb-6">
                  {CIRCLE_QUIZ_QUESTIONS[step].question}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {CIRCLE_QUIZ_QUESTIONS[step].options.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => selectOption(CIRCLE_QUIZ_QUESTIONS[step].id, opt.id)}
                      className="text-left p-4 rounded-xl bg-[var(--surface)] border border-[var(--border-light)] hover:border-[var(--brand-violet)] hover:bg-[var(--surface-hover)] transition-all flex items-center justify-between gap-3 cursor-pointer"
                    >
                      <span className="text-sm font-semibold text-[var(--ink)]">{opt.label}</span>
                      <ArrowRight className="w-4 h-4 text-[var(--ink-faint)] shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[var(--border-light)] mb-6">
                  <div>
                    <p className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[var(--brand-emerald)] mb-1">
                      Curated Recommendations
                    </p>
                    <h3 className="font-display text-2xl font-bold text-[var(--ink)]">
                      Your Curated Initiatives Match
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={resetQuiz}
                    className="cta-light inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Restart Quiz</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                  {matchedInitiatives.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-2xl bg-[var(--surface)] border border-[var(--border-light)] p-5 flex flex-col justify-between"
                    >
                      <div>
                        <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--brand-violet-soft)] text-[var(--brand-violet)] mb-2">
                          {item.subtitle}
                        </span>
                        <h4 className="font-display text-lg font-bold text-[var(--ink)] mb-2">
                          {item.name}
                        </h4>
                        <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed mb-4">
                          {item.desc}
                        </p>
                      </div>
                      <a
                        href={item.applyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cta-dark inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold"
                      >
                        <span>Quick Register</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  ))}
                </div>

                {/* Active Peers Online Section (fixed without fabricating real people) */}
                <div className="rounded-2xl bg-[var(--surface)] border border-[var(--border-light)] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-[var(--brand-emerald)]" />
                      <p className="font-mono-tabular text-xs font-bold uppercase tracking-wider text-[var(--ink)]">
                        ACTIVE PEERS ONLINE NOW MATCHING YOUR PROFILE
                      </p>
                    </div>
                    <a
                      href={EXTERNAL_LINKS.whatsappMain}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-[var(--brand-violet)] hover:underline"
                    >
                      Join Official WhatsApp Table →
                    </a>
                  </div>
                  <p className="text-sm text-[var(--ink-muted)]">
                    Connect casually with these modern student builders on WhatsApp to discuss
                    upskilling or attend a weekend table together.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 16 — ANNOUNCEMENTS AND NEWSLETTERS */}
      <section id="announcements" className="py-16 lg:py-24 border-t border-[var(--border-light)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[var(--brand-violet)] mb-2">
              LIVE HUB CONSOLE
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)] mb-4">
              ANNOUNCEMENTS &amp; NEWSLETTERS
            </h2>
            <p className="text-base sm:text-lg text-[var(--ink-muted)] leading-relaxed">
              Stay updated with live community milestones, debate schedules, and open workshop
              slots.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ANNOUNCEMENTS_LIST.map((item) => (
              <div
                key={item.id}
                className="editorial-card editorial-card-interactive p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-[var(--brand-emerald-soft)] text-[var(--brand-emerald)]">
                      <Bell className="w-3 h-3" />
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[var(--ink)] mb-2.5 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--ink-muted)] leading-relaxed mb-6">
                    {item.body}
                  </p>
                </div>

                {item.ctaLabel && item.ctaUrl && (
                  <a
                    href={item.ctaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cta-light inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold"
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

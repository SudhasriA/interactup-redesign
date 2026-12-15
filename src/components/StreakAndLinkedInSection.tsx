import { useState } from 'react';
import { Award, Check, Copy, PauseCircle, PlayCircle, RotateCcw, ShieldCheck, Sparkles, Trophy } from 'lucide-react';
import { STREAK_LADDER } from '../data/interactupData';

const MILESTONE_OPTIONS = [
  'Conquered Impromptu Debate Stage Fear',
  'Completed 30-Second Speaker Booth Diagnostic',
  'Reached Silver / Gold Tier in Certificate Streak Ladder',
  'Executed Pan-India Live Industry Audit / Research Project',
  'Facilitated Mind Nutrients Peer-Learning Session',
];

export function StreakAndLinkedInSection() {
  // Streak Simulator State (clearly a demo simulator; never issues real verification IDs)
  const [winStreak, setWinStreak] = useState(0);
  const [maxLevelIdx, setMaxLevelIdx] = useState(0);
  const [feed, setFeed] = useState<string[]>([
    'Welcome to the InteractUp Streak Simulator! Win or lose matches to view our locked progress system in action.',
  ]);

  // LinkedIn Builder State
  const [milestone, setMilestone] = useState(MILESTONE_OPTIONS[0]);
  const [winSentence, setWinSentence] = useState('');
  const [generatedPost, setGeneratedPost] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleWin = () => {
    const nextStreak = winStreak + 1;
    let nextLevelIdx = maxLevelIdx;
    STREAK_LADDER.forEach((tier, idx) => {
      if (nextStreak >= tier.minStreak && idx > nextLevelIdx) {
        nextLevelIdx = idx;
      }
    });
    setWinStreak(nextStreak);
    setMaxLevelIdx(nextLevelIdx);
    const tierName = STREAK_LADDER[nextLevelIdx].level;
    setFeed((prev) => [
      `Victory! Win Streak: ${nextStreak} • Current Rank: ${tierName}`,
      ...prev.slice(0, 4),
    ]);
  };

  const handleLose = () => {
    const savedRank = STREAK_LADDER[maxLevelIdx].level;
    setFeed((prev) => [
      `Match Lost — Streak paused at ${winStreak}, but your ${savedRank} rank is safely locked!`,
      ...prev.slice(0, 4),
    ]);
  };

  const handleReset = () => {
    setWinStreak(0);
    setMaxLevelIdx(0);
    setFeed([
      'Welcome to the InteractUp Streak Simulator! Win or lose matches to view our locked progress system in action.',
    ]);
  };

  const generatePost = () => {
    const trimmed = winSentence.trim();
    if (trimmed.length < 10) {
      setFormError('Please describe your win in at least 10 characters so we can craft a strong post.');
      return;
    }
    setFormError(null);
    const post = `🚀 Milestone Unlocked: ${milestone}

"${trimmed}"

Grateful to be part of @InteractUp — a 100% free global public speaking, debate, and leadership ecosystem of 6,000+ builders across 45+ campuses.

Instead of transactional networking, we practice real-world execution:
🎙️ Impromptu speaking & Turncoat debates
📊 Live industry projects & business casing
🤍 Supportive Connect Circles that turn strangers into peers

If you're looking to conquer stage fear and build real confidence, jump into a weekend showcase!

#InteractUp #PublicSpeaking #Leadership #StudentBuilders #PersonalGrowth #CommunicationSkills`;
    setGeneratedPost(post);
    setCopied(false);
  };

  const copyPost = async () => {
    if (!generatedPost) return;
    try {
      await navigator.clipboard.writeText(generatedPost);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setFormError('Unable to copy automatically. Please select and copy the text manually.');
    }
  };

  const currentLevel = STREAK_LADDER[maxLevelIdx].level;

  return (
    <>
      {/* SECTION 13 — CERTIFICATE STREAK SYSTEM */}
      <section id="streak-ladder" className="py-16 lg:py-24 border-t border-[var(--border-light)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[var(--brand-amber)] mb-2">
                STREAK REWARDS LADDER
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)] mb-4">
                CERTIFICATE STREAK SYSTEM
              </h2>
              <p className="text-base text-[var(--ink-muted)] leading-relaxed mb-8">
                Consistent winning requires extreme discipline. Win soft-skill competitions,
                fluency debates, and active showcases to move up the ladder and claim secure,
                verified achievement certificates.
              </p>

              <div className="space-y-4">
                <div className="editorial-card p-4 flex items-start gap-3.5">
                  <PauseCircle className="w-5 h-5 text-[var(--brand-amber)] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display text-base font-bold text-[var(--ink)]">
                      Pauses on Loss
                    </h3>
                    <p className="text-sm text-[var(--ink-muted)]">
                      Losing does NOT reset your rank! Your level is saved.
                    </p>
                  </div>
                </div>

                <div className="editorial-card p-4 flex items-start gap-3.5">
                  <PlayCircle className="w-5 h-5 text-[var(--brand-emerald)] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display text-base font-bold text-[var(--ink)]">
                      Resume Journey
                    </h3>
                    <p className="text-sm text-[var(--ink-muted)]">
                      Your next victory picks up exactly where your streak paused.
                    </p>
                  </div>
                </div>

                <div className="editorial-card p-4 flex items-start gap-3.5">
                  <ShieldCheck className="w-5 h-5 text-[var(--brand-violet)] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display text-base font-bold text-[var(--ink)]">
                      LinkedIn Verification
                    </h3>
                    <p className="text-sm text-[var(--ink-muted)]">
                      Every certificate includes a secure database verification ID for resumes and
                      job applications.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Streak Simulator */}
            <div className="lg:col-span-7">
              <div className="editorial-card p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border-light)] mb-6">
                  <div>
                    <h3 className="font-display text-xl font-bold text-[var(--ink)]">
                      Streak Simulator
                    </h3>
                    <p className="text-xs text-[var(--ink-faint)]">
                      Interactive progression preview (demo simulation only)
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handleWin}
                      className="cta-dark px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer"
                    >
                      Win Match
                    </button>
                    <button
                      type="button"
                      onClick={handleLose}
                      className="cta-light px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer"
                    >
                      Lose Match
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="cta-light inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-semibold cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Reset
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="rounded-xl bg-[var(--surface)] border border-[var(--border-light)] p-4">
                    <p className="text-xs text-[var(--ink-faint)]">Current Level:</p>
                    <p className="font-display text-2xl font-bold text-[var(--brand-violet)] mt-1">
                      {currentLevel}
                    </p>
                  </div>
                  <div className="rounded-xl bg-[var(--surface)] border border-[var(--border-light)] p-4">
                    <p className="text-xs text-[var(--ink-faint)]">Win Streak:</p>
                    <p className="font-mono-tabular text-2xl font-bold text-[var(--ink)] mt-1">
                      {winStreak}
                    </p>
                  </div>
                </div>

                {/* Visual Ladder Steps */}
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 mb-6">
                  {STREAK_LADDER.map((tier, idx) => {
                    const unlocked = idx <= maxLevelIdx;
                    return (
                      <div
                        key={tier.level}
                        className={`p-2.5 rounded-xl border text-center transition-all ${
                          unlocked
                            ? 'bg-[var(--brand-violet-soft)] border-[var(--brand-violet)]/30 text-[var(--ink)]'
                            : 'bg-[var(--surface)] border-[var(--border-light)] text-[var(--ink-faint)]'
                        }`}
                      >
                        <Trophy
                          className={`w-4 h-4 mx-auto mb-1 ${
                            unlocked ? 'text-[var(--brand-violet)]' : 'opacity-40'
                          }`}
                        />
                        <p className="text-[11px] font-bold leading-tight">{tier.level}</p>
                      </div>
                    );
                  })}
                </div>

                <div className="rounded-xl bg-[var(--surface)] border border-[var(--border-light)] p-4">
                  <p className="font-mono-tabular text-[11px] uppercase tracking-wider text-[var(--ink-faint)] mb-2">
                    Simulation Feed
                  </p>
                  <ul className="space-y-1.5">
                    {feed.map((entry, idx) => (
                      <li key={idx} className="text-xs sm:text-sm text-[var(--ink-muted)]">
                        {entry}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 14 — VIRAL LINKEDIN PORTFOLIO BUILDER */}
      <section className="py-16 lg:py-24 border-t border-[var(--border-light)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)] mb-4">
              VIRAL LINKEDIN PORTFOLIO BUILDER
            </h2>
            <p className="text-base sm:text-lg text-[var(--ink-muted)] leading-relaxed">
              Convert your upskilling streaks and weekly casing wins into highly engaging personal
              branding content instantly.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Form */}
            <div className="lg:col-span-6 editorial-card p-6 sm:p-8 space-y-5">
              <div>
                <label
                  htmlFor="milestone-select"
                  className="block text-xs font-semibold uppercase tracking-wider text-[var(--ink-faint)] mb-2"
                >
                  Select Your Accomplishment
                </label>
                <select
                  id="milestone-select"
                  value={milestone}
                  onChange={(e) => setMilestone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--surface)] border border-[var(--border-light)] text-sm text-[var(--ink)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-violet)]"
                >
                  {MILESTONE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="win-sentence-input"
                  className="block text-xs font-semibold uppercase tracking-wider text-[var(--ink-faint)] mb-2"
                >
                  Describe Your Win in 1 Sentence
                </label>
                <textarea
                  id="win-sentence-input"
                  rows={3}
                  value={winSentence}
                  onChange={(e) => setWinSentence(e.target.value)}
                  placeholder="e.g. I finally conquered my stage fear and spoke for 2 minutes straight without hesitating!"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--surface)] border border-[var(--border-light)] text-sm text-[var(--ink)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-violet)]"
                />
              </div>

              {formError && <p className="text-xs text-[var(--brand-rose)] font-medium">{formError}</p>}

              <button
                type="button"
                onClick={generatePost}
                className="cta-dark inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Generate Copywriter Post</span>
              </button>
            </div>

            {/* LinkedIn Post Preview */}
            <div className="lg:col-span-6 editorial-card p-6 sm:p-8">
              <div className="flex items-center gap-3 pb-4 border-b border-[var(--border-light)] mb-4">
                <div className="w-11 h-11 rounded-full bg-[var(--brand-violet)] text-white flex items-center justify-center font-display font-bold text-sm">
                  IB
                </div>
                <div>
                  <p className="font-display font-bold text-sm text-[var(--ink)]">
                    InteractUp Student Builder
                  </p>
                  <p className="text-xs text-[var(--ink-faint)]">
                    Upskilling in Soft Skills &amp; Impromptu Debating
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-[var(--surface)] border border-[var(--border-light)] p-4 min-h-[180px] mb-4 whitespace-pre-wrap text-sm text-[var(--ink)] leading-relaxed">
                {generatedPost || (
                  <span className="text-[var(--ink-faint)]">
                    Click &quot;Generate&quot; to format your custom personal branding post...
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={copyPost}
                disabled={!generatedPost}
                className="cta-light inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold disabled:opacity-50 cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Copied to Clipboard!' : 'Copy Post Content'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

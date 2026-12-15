import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  Briefcase,
  Compass,
  FolderKanban,
  Home,
  Layers,
  MessageSquare,
  Trophy,
  Users,
} from 'lucide-react';

const SIDEBAR_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'community', label: 'Community', icon: Users },
  { id: 'competitions', label: 'Competitions', icon: Trophy },
  { id: 'projects', label: 'Live Projects', icon: FolderKanban },
  { id: 'initiatives', label: 'Initiatives', icon: Layers },
  { id: 'members', label: 'Members', icon: Users },
  { id: 'messages', label: 'Messages', icon: MessageSquare },
  { id: 'opportunities', label: 'Opportunities', icon: Briefcase },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
];

const PARTICIPATION_BARS = [
  { label: 'Public Speaking', pct: 88, color: '#5b21b6' },
  { label: 'Debates', pct: 76, color: '#065f46' },
  { label: 'Live Projects', pct: 64, color: '#ea580c' },
  { label: 'Workshops', pct: 82, color: '#1a6fd1' },
];

const ACTIVITY_TIMELINE = [
  { time: 'Illustrative', text: 'New community member joined Connect Circle' },
  { time: 'Illustrative', text: 'New initiative session announced — Fluency Batch' },
  { time: 'Illustrative', text: 'Campus project updated — Pan-India Mystery Audit' },
  { time: 'Illustrative', text: 'Community competition published — Impromptu Debate' },
];

export function CommunityDashboardVisual() {
  const [activeNav, setActiveNav] = useState('home');

  return (
    <section id="community-dashboard" className="py-20 lg:py-28">
      <div className="max-w-[1080px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cofounder-Style Centered Two-Tone Editorial Heading */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-[680px] mx-auto mb-12 lg:mb-16"
        >
          <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[40px] font-normal tracking-[-0.02em] leading-[1.15] text-[var(--ink)] text-balance mb-4">
            InteractUp builds your voice,
            <br />
            <span className="text-[var(--ink-faint)]">
              execution skills and global network.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed max-w-[580px] mx-auto">
            Step into a 100% free ecosystem where students across every discipline, working
            professionals, and founders practice speaking, execute live projects, and grow together.
          </p>
        </motion.div>

        {/* macOS-Style Complete Community Workspace */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55 }}
          className="editorial-card overflow-hidden bg-[var(--surface-pure)]"
        >
          {/* Window Chrome */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border-light)] bg-[var(--surface-raised)]">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
            </div>
            <span className="font-mono-tabular text-[11px] font-medium text-[var(--ink-faint)]">
              InteractUp Workspace — Illustrative Product Preview
            </span>
            <span className="text-[11px] font-mono-tabular text-[var(--brand-emerald)] font-semibold">
              45+ Campuses
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[520px]">
            {/* Left Sidebar */}
            <aside className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-[var(--border-light)] bg-[var(--surface-raised)] p-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 px-2.5 py-2 mb-4">
                  <img
                    src="/assets/images/logo.png"
                    alt="InteractUp"
                    className="w-6 h-6 rounded-md object-contain bg-white p-0.5"
                  />
                  <span className="font-serif-wordmark text-xl text-[var(--ink)]">
                    InteractUp
                  </span>
                </div>

                <nav className="grid grid-cols-3 lg:grid-cols-1 gap-1">
                  {SIDEBAR_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const active = activeNav === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveNav(item.id)}
                        className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-medium transition text-left cursor-pointer ${
                          active
                            ? 'bg-[var(--surface-pure)] text-[var(--ink)] shadow-xs border border-[var(--border-light)]'
                            : 'text-[var(--ink-muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--ink)]'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{item.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              <div className="hidden lg:block mt-6 p-3 rounded-xl bg-[var(--surface)] border border-[var(--border-light)]">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[var(--ink)]">
                  <Compass className="w-3.5 h-3.5 text-[var(--brand-violet)]" />
                  <span>100% Free Access</span>
                </div>
                <p className="text-[11px] text-[var(--ink-faint)] mt-1">
                  Open to all academic streams &amp; professionals.
                </p>
              </div>
            </aside>

            {/* Main Workspace Area */}
            <div className="lg:col-span-9 p-5 sm:p-7 bg-[var(--surface-pure)]">
              {/* Greeting */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[var(--ink)]">
                    Good morning, InteractUp.
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--ink-muted)] mt-0.5">
                    Your community is growing. Here is what is happening across your ecosystem.
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[11px] font-mono-tabular bg-[var(--surface)] border border-[var(--border-light)] text-[var(--ink-faint)]">
                  Illustrative Demo View
                </span>
              </div>

              {/* 4-Metric Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                {[
                  { val: '6,000+', label: 'Community Members' },
                  { val: '45+', label: 'Campus Reach' },
                  { val: '13+', label: 'Initiatives' },
                  { val: 'Global', label: 'Community Network' },
                ].map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl bg-[var(--surface-raised)] border border-[var(--border-light)] p-3.5"
                  >
                    <p className="font-mono-tabular text-xl font-bold text-[var(--ink)]">
                      {m.val}
                    </p>
                    <p className="text-[11px] text-[var(--ink-muted)] mt-0.5">{m.label}</p>
                  </div>
                ))}
              </div>

              {/* Charts Row */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-6">
                {/* Main Visualization: Community Growth Line Chart */}
                <div className="md:col-span-7 rounded-xl bg-[var(--surface-raised)] border border-[var(--border-light)] p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="text-xs font-semibold text-[var(--ink)]">Community Growth</p>
                      <p className="text-[11px] text-[var(--ink-faint)]">
                        Illustrative ecosystem trajectory
                      </p>
                    </div>
                    <span className="font-mono-tabular text-xs font-semibold text-[var(--brand-emerald)]">
                      6,000+ Builders
                    </span>
                  </div>

                  <svg viewBox="0 0 360 120" className="w-full h-32 overflow-visible">
                    {/* Horizontal Grid */}
                    {[20, 50, 80, 105].map((y) => (
                      <line
                        key={y}
                        x1="28"
                        y1={y}
                        x2="352"
                        y2={y}
                        stroke="var(--border-light)"
                        strokeDasharray="3 3"
                      />
                    ))}
                    {/* Y Axis Labels */}
                    <text x="0" y="24" fontSize="9" fill="var(--ink-faint)">
                      6k
                    </text>
                    <text x="0" y="54" fontSize="9" fill="var(--ink-faint)">
                      4k
                    </text>
                    <text x="0" y="84" fontSize="9" fill="var(--ink-faint)">
                      2k
                    </text>
                    <text x="0" y="108" fontSize="9" fill="var(--ink-faint)">
                      0
                    </text>

                    <defs>
                      <linearGradient id="dashArea" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#5b21b6" stopOpacity="0.18" />
                        <stop offset="100%" stopColor="#5b21b6" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M32 98 C75 94, 115 84, 160 72 C205 60, 245 45, 295 30 C320 23, 338 18, 352 15 L352 105 L32 105 Z"
                      fill="url(#dashArea)"
                    />
                    <path
                      d="M32 98 C75 94, 115 84, 160 72 C205 60, 245 45, 295 30 C320 23, 338 18, 352 15"
                      fill="none"
                      stroke="#5b21b6"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    {[
                      [32, 98],
                      [160, 72],
                      [295, 30],
                      [352, 15],
                    ].map(([cx, cy], idx) => (
                      <circle key={idx} cx={cx} cy={cy} r="3.5" fill="#5b21b6" />
                    ))}
                  </svg>
                </div>

                {/* Secondary Visualization: Participation Overview */}
                <div className="md:col-span-5 rounded-xl bg-[var(--surface-raised)] border border-[var(--border-light)] p-4">
                  <p className="text-xs font-semibold text-[var(--ink)] mb-1">
                    Participation Overview
                  </p>
                  <p className="text-[11px] text-[var(--ink-faint)] mb-3">
                    Illustrative track distribution
                  </p>
                  <div className="space-y-3">
                    {PARTICIPATION_BARS.map((bar) => (
                      <div key={bar.label}>
                        <div className="flex justify-between text-[11px] mb-1">
                          <span className="font-medium text-[var(--ink)]">{bar.label}</span>
                          <span className="font-mono-tabular text-[var(--ink-faint)]">
                            Active
                          </span>
                        </div>
                        <div className="h-2 rounded-full bg-[var(--surface)] overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{ width: `${bar.pct}%`, backgroundColor: bar.color }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Activity Timeline & Upcoming Activity */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                <div className="md:col-span-7 rounded-xl bg-[var(--surface-raised)] border border-[var(--border-light)] p-4">
                  <p className="text-xs font-semibold text-[var(--ink)] mb-3">
                    Activity Timeline
                  </p>
                  <div className="space-y-2.5">
                    {ACTIVITY_TIMELINE.map((ev) => (
                      <div key={ev.text} className="flex items-center justify-between gap-2 text-xs">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                          <span className="text-[var(--ink)] truncate">{ev.text}</span>
                        </div>
                        <span className="font-mono-tabular text-[10px] text-[var(--ink-faint)] shrink-0">
                          {ev.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-5 rounded-xl bg-[var(--surface-raised)] border border-[var(--border-light)] p-4">
                  <p className="text-xs font-semibold text-[var(--ink)] mb-2">
                    Upcoming Activity
                  </p>
                  <div className="space-y-2 text-xs text-[var(--ink-muted)]">
                    <div className="p-2.5 rounded-lg bg-[var(--surface-pure)] border border-[var(--border-light)]">
                      <p className="font-semibold text-[var(--ink)]">Fluency Batches</p>
                      <p className="text-[11px] text-[var(--ink-faint)]">Mon / Wed / Fri Pods</p>
                    </div>
                    <div className="p-2.5 rounded-lg bg-[var(--surface-pure)] border border-[var(--border-light)]">
                      <p className="font-semibold text-[var(--ink)]">Weekend Debates &amp; JAM</p>
                      <p className="text-[11px] text-[var(--ink-faint)]">Open Global Showcase</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Cofounder-Style 3-Column Feature Strip Underneath */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          <div>
            <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
              <strong className="font-semibold text-[var(--ink)]">100% Free Global Access —</strong>{' '}
              Every student across Engineering, Medical, Law, Management, Commerce &amp; Arts joins
              speaking clubs, debates, and peer circles at zero cost.
            </p>
          </div>
          <div>
            <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
              <strong className="font-semibold text-[var(--ink)]">Pan-India Execution —</strong>{' '}
              Move beyond textbooks with Mystery Audits, Fixed Asset Audits, Stock Audits, and
              Youth Research across 45+ cities.
            </p>
          </div>
          <div>
            <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
              <strong className="font-semibold text-[var(--ink)]">Zero-Ego Fellowship —</strong>{' '}
              Replace transactional card-swapping with authentic Connect Circles, mentor talks, and
              international monthly meets.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

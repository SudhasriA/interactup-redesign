import { motion } from 'framer-motion';
import { Award, Building2, Compass, Layers, Trophy, UserCheck } from 'lucide-react';

export function IdentityWorkspace() {
  return (
    <section className="py-20 lg:py-24">
      <div className="max-w-[1080px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-[680px] mx-auto mb-12 lg:mb-14"
        >
          <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[40px] font-normal tracking-[-0.02em] leading-[1.15] text-[var(--ink)] text-balance mb-4">
            A community identity
            <br />
            <span className="text-[var(--ink-faint)]">that connects every opportunity.</span>
          </h2>
          <p className="text-sm sm:text-base text-[var(--ink-muted)] max-w-[580px] mx-auto">
            Your InteractUp profile links campus chapters, speaking cohorts, live industry
            projects, and verified achievements in one cohesive ecosystem.
          </p>
        </motion.div>

        {/* Cofounder 2 + 1 Bento Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Wide 2-Col Card: InteractUp Identity Profile + Connected Ecosystem */}
          <div className="lg:col-span-2 editorial-card p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-[22px] font-medium leading-[1.2] text-[var(--ink)] mb-2">
                INTERACTUP COMMUNITY
                <br />
                <span className="text-[var(--ink-faint)]">unified member identity.</span>
              </h3>
              <p className="text-sm text-[var(--ink-muted)] max-w-lg mb-4">
                One identity connecting your campus chapter, active initiatives, competition
                showcases, and verifiable achievement records.
              </p>

              <div className="flex flex-wrap gap-1.5 mb-5">
                {[
                  { label: 'Community profile', icon: UserCheck },
                  { label: 'Campus chapter', icon: Building2 },
                  { label: 'Initiative membership', icon: Layers },
                  { label: 'Competition participation', icon: Trophy },
                  { label: 'Achievement records', icon: Award },
                ].map((pill) => {
                  const Icon = pill.icon;
                  return (
                    <span
                      key={pill.label}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[var(--surface-pure)] border border-[var(--border-light)] text-[11px] font-medium text-[var(--ink)]"
                    >
                      <Icon className="w-3 h-3 text-[var(--brand-violet)]" />
                      {pill.label}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Scenic Framed UI Composition */}
            <div className="relative rounded-[14px] overflow-hidden p-4 sm:p-6 border border-[var(--border-light)]">
              <img
                src="/assets/scenes/footer-meadow.jpg"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover opacity-85"
              />
              <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                {/* Main Identity Card */}
                <div className="md:col-span-7 rounded-xl bg-white/95 backdrop-blur-md p-4 shadow-md border border-white/60 text-[#171717]">
                  <div className="flex items-center justify-between pb-3 border-b border-[#e8e7e6] mb-3">
                    <div className="flex items-center gap-2.5">
                      <img
                        src="/assets/images/logo.png"
                        alt="InteractUp"
                        className="w-7 h-7 rounded-lg object-contain bg-[#f5f5f2] p-0.5"
                      />
                      <div>
                        <p className="text-xs font-bold">INTERACTUP COMMUNITY</p>
                        <p className="text-[11px] text-[#262323]/60">Member Identity Profile</p>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      Active
                    </span>
                  </div>

                  <div className="space-y-2 text-xs">
                    {[
                      ['Member identity', 'Student / Professional / Founder'],
                      ['Campus', '45+ Partner Chapters Pan-India'],
                      ['Community interests', 'Public Speaking, Debates, Strategy'],
                      ['Active initiatives', 'Connect Circle, Fluency, Live Projects'],
                      ['Participation status', 'Open & 100% Free'],
                    ].map(([k, v]) => (
                      <div
                        key={k}
                        className="flex items-center justify-between gap-2 py-1 border-b border-[#f0efec] last:border-b-0"
                      >
                        <span className="text-[#262323]/60">{k}</span>
                        <span className="font-medium text-right">{v}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Connected Nodes with Subtle SVG Connector Lines */}
                <div className="md:col-span-5 flex flex-col gap-2 text-[#171717]">
                  {[
                    'Community profile',
                    'Campus chapter',
                    'Initiative membership',
                    'Competition participation',
                    'Achievement records',
                  ].map((node, i) => (
                    <div key={node} className="flex items-center gap-2">
                      <svg width="18" height="12" viewBox="0 0 18 12" className="hidden md:block shrink-0">
                        <path
                          d="M0 6 H18"
                          stroke="rgba(255,255,255,0.85)"
                          strokeWidth="1.5"
                          strokeDasharray="2 2"
                        />
                        <circle cx="15" cy="6" r="2.5" fill="#ffffff" />
                      </svg>
                      <div className="flex-1 rounded-lg bg-white/90 backdrop-blur-md px-3 py-1.5 text-[11px] font-semibold shadow-xs border border-white/60 flex items-center justify-between">
                        <span>{node}</span>
                        <span className="font-mono-tabular text-[10px] text-[#5b21b6]">0{i + 1}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 1-Col Companion Card: Ecosystem Reach */}
          <div className="editorial-card p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-[22px] font-medium leading-[1.2] text-[var(--ink)] mb-2">
                Pan-India &amp; Global.
                <br />
                <span className="text-[var(--ink-faint)]">Built for every stream.</span>
              </h3>
              <p className="text-sm text-[var(--ink-muted)] mb-5">
                Engineering, Medical, Law, Management, Commerce &amp; Arts builders growing side by
                side.
              </p>
            </div>

            <div className="relative rounded-[14px] overflow-hidden p-4 border border-[var(--border-light)] flex-1 flex flex-col justify-end min-h-[240px]">
              <img
                src="/assets/scenes/hero-community.jpg"
                alt="InteractUp Builders"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="relative z-10 rounded-xl bg-white/92 backdrop-blur-md p-3.5 text-[#171717]">
                <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                  <span className="inline-flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5 text-[#065f46]" />
                    Ecosystem Snapshot
                  </span>
                  <span className="font-mono-tabular text-[#065f46]">Free</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div className="p-2 rounded-lg bg-[#f5f5f2]">
                    <p className="font-mono-tabular font-bold text-sm">6,000+</p>
                    <p className="text-[#262323]/65">Members</p>
                  </div>
                  <div className="p-2 rounded-lg bg-[#f5f5f2]">
                    <p className="font-mono-tabular font-bold text-sm">45+</p>
                    <p className="text-[#262323]/65">Campuses</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

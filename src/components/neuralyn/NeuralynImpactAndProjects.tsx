import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, MapPin } from 'lucide-react';
import { EXTERNAL_LINKS, LIVE_PROJECT_TRACKS, WORK_PROMISE_CARDS } from '../../data/interactupData';

export function NeuralynImpactAndProjects() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activeTrack = LIVE_PROJECT_TRACKS[selectedIdx];

  return (
    <>
      {/* SECTION 3 — IMPACT AND COMMUNITY */}
      <section className="py-24 lg:py-32 px-6 md:px-12 bg-black border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end mb-16">
            <div className="lg:col-span-7">
              <p className="text-xs uppercase tracking-[0.2em] text-[hsl(0_0%_65%)] mb-4">
                Impact &amp; Community
              </p>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-white">
                Built across campuses.{' '}
                <span className="font-serif-accent italic font-normal">
                  Driven by execution.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-base text-[hsl(0_0%_65%)] leading-relaxed">
                Dedicated pathways built to accelerate career readiness, real-world execution, and
                authentic growth for students across every discipline, working professionals, and
                founders.
              </p>
            </div>
          </div>

          {/* Asymmetric Editorial Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12">
            {/* Verified Statistics Column */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              {[
                { num: '6,000+', label: 'Community Members Pan-India' },
                { num: '45+', label: 'Campus Chapters & Reach' },
                { num: '13+', label: 'Specialized Ecosystems' },
                { num: '100% Free', label: 'Public Speaking & Debates' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-[#0d0d0d] border border-white/15 p-6 flex flex-col justify-between"
                >
                  <div className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                    {stat.num}
                  </div>
                  <div className="text-xs text-[hsl(0_0%_65%)] mt-4 leading-snug">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Authentic Photography Feature */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-7 rounded-2xl bg-[#0d0d0d] border border-white/15 overflow-hidden relative min-h-[280px]"
            >
              <img
                src="/assets/gallery/orators_arena.png"
                alt="InteractUp Orator's Arena"
                loading="lazy"
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-xs uppercase tracking-widest text-white/70 mb-1">
                  Pan-India &amp; Global Fellowship
                </p>
                <p className="text-lg sm:text-xl font-semibold text-white">
                  Zero-ego speaking arenas, case leagues &amp; Connect Circles.
                </p>
              </div>
            </motion.div>
          </div>

          {/* 3 Audience Pathways */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WORK_PROMISE_CARDS.map((card) => (
              <div
                key={card.id}
                className="rounded-2xl bg-[#0a0a0a] border border-white/15 p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-semibold tracking-widest uppercase text-[hsl(0_0%_65%)]">
                    {card.badge}
                  </span>
                  <h3 className="text-xl font-semibold text-white mt-2 mb-3">{card.title}</h3>
                  <p className="text-sm text-[hsl(0_0%_65%)] leading-relaxed">{card.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 — PROJECTS */}
      <section id="projects" className="py-24 lg:py-32 px-6 md:px-12 bg-black border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl mb-14">
            <p className="text-xs uppercase tracking-[0.2em] text-[hsl(0_0%_65%)] mb-4">
              Live Projects &amp; Execution
            </p>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-white mb-4">
              Hands-on execution{' '}
              <span className="font-serif-accent italic font-normal">beyond textbooks.</span>
            </h2>
            <p className="text-sm sm:text-base text-[hsl(0_0%_65%)] leading-relaxed">
              Vetted pan-India cohorts of multidisciplinary student leaders across all branches
              execute structured on-ground assignments across Indian cities.
            </p>
          </div>

          {/* Image-Led Featured Project Composition */}
          <motion.div
            key={activeTrack.id}
            initial={{ opacity: 0.75, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="rounded-2xl bg-[#0a0a0a] border border-white/15 overflow-hidden mb-8"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-6 relative min-h-[280px] bg-black overflow-hidden">
                <img
                  src="/assets/initiatives/live-projects.jpg"
                  alt={activeTrack.title}
                  loading="lazy"
                  className="w-full h-full object-cover opacity-80 hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/25 to-transparent" />
                <div className="absolute top-5 left-5">
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-black/70 border border-white/20 text-white">
                    {activeTrack.badge}
                  </span>
                </div>
                <div className="absolute bottom-5 left-5 right-5 flex flex-wrap gap-2">
                  {activeTrack.locations.map((city) => (
                    <span
                      key={city}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-black/75 border border-white/15 text-[11px] text-white"
                    >
                      <MapPin className="w-3 h-3 text-white/70" />
                      {city}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-white/10">
                <div>
                  <p className="text-xs uppercase tracking-widest text-[hsl(0_0%_65%)] mb-2">
                    {activeTrack.cohort}
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                    {activeTrack.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[hsl(0_0%_65%)] leading-relaxed mb-6">
                    {activeTrack.fullDesc}
                  </p>

                  <div className="space-y-2.5 mb-8">
                    {activeTrack.deliverables.map((d) => (
                      <div key={d} className="flex items-start gap-2.5 text-sm text-white/90">
                        <CheckCircle2 className="w-4 h-4 text-white/70 shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <a
                    href={`${EXTERNAL_LINKS.whatsappDirect}?text=${encodeURIComponent(
                      `Hi! I want to explore the ${activeTrack.title} project track with InteractUp.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-white text-black rounded-full px-6 py-3 text-xs sm:text-sm font-semibold hover:opacity-90 transition-opacity"
                  >
                    <span>Explore Project</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* 6 Project Track Switcher */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {LIVE_PROJECT_TRACKS.map((track, idx) => {
              const active = idx === selectedIdx;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`text-left p-5 rounded-xl border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#141414] border-white/40 text-white'
                      : 'bg-[#080808] border-white/15 text-[hsl(0_0%_65%)] hover:border-white/25 hover:text-white'
                  }`}
                >
                  <div className="text-xs font-mono mb-1.5 opacity-60">0{idx + 1}</div>
                  <div className="text-base font-semibold text-white mb-1">{track.title}</div>
                  <div className="text-xs leading-relaxed opacity-80">{track.shortDesc}</div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

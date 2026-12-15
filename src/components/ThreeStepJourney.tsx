import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Globe, Mic, Timer } from 'lucide-react';

const JOURNEY_STAGES = [
  {
    id: 'discover',
    num: '01',
    pill: '01 Discover',
    title: 'Find Your Voice',
    desc: 'Build confidence through speaking, debates and peer learning.',
    image: '/assets/gallery/speaking_battle.png',
    prompt: 'Ask InteractUp how to conquer stage fear...',
  },
  {
    id: 'develop',
    num: '02',
    pill: '02 Develop',
    title: 'Build Real Skills',
    desc: 'Develop practical skills through structured initiatives and live projects.',
    image: '/assets/gallery/hustle_market.png',
    prompt: 'Explore Pan-India live project tracks...',
  },
  {
    id: 'connect',
    num: '03',
    pill: '03 Connect',
    title: 'Connect Globally',
    desc: 'Build friendships, professional networks and international connections.',
    image: '/assets/gallery/meetup_bangalore.png',
    prompt: 'Find your Connect Circle or global meet...',
  },
];

export function ThreeStepJourney() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section className="py-16 lg:py-24">
      <div className="max-w-[1080px] mx-auto px-4 sm:px-6 lg:px-8 text-center mb-10 lg:mb-14">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[40px] font-normal tracking-[-0.02em] leading-[1.15] text-[var(--ink)] text-balance mb-3">
            From finding your voice
            <br />
            <span className="text-[var(--ink-faint)]">to building your future.</span>
          </h2>
          <p className="text-sm sm:text-base text-[var(--ink-muted)] max-w-[560px] mx-auto">
            Three progressive stages designed to take you from hesitant speaker to confident
            global leader.
          </p>
        </motion.div>
      </div>

      {/* Edge-to-Edge 3-Panel Horizontal Expanding Accordion */}
      <div className="max-w-[1380px] mx-auto px-3 sm:px-5">
        <div className="flex flex-col lg:flex-row gap-2.5 lg:h-[580px]">
          {JOURNEY_STAGES.map((stage, idx) => {
            const isActive = idx === activeIdx;
            return (
              <div
                key={stage.id}
                onClick={() => setActiveIdx(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIdx(idx);
                  }
                }}
                style={{
                  flexGrow: isActive ? 4 : 1,
                  transition: 'flex-grow 0.75s cubic-bezier(0.65, 0, 0.25, 1)',
                }}
                className={`relative rounded-[12px] overflow-hidden cursor-pointer min-h-[260px] lg:min-h-0 lg:basis-0 flex flex-col justify-between p-5 sm:p-7 ${
                  isActive ? 'min-h-[420px]' : ''
                }`}
              >
                {/* Photographic Scene Backdrop */}
                <img
                  src={stage.image}
                  alt={stage.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700"
                />
                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isActive
                      ? 'bg-gradient-to-t from-black/85 via-black/45 to-black/45'
                      : 'bg-black/55 hover:bg-black/45'
                  }`}
                />

                {/* Top Pill Badge */}
                <div className="relative z-10 flex items-center justify-between">
                  <span
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                      isActive
                        ? 'bg-white text-[#171717] shadow-sm'
                        : 'frosted-dark text-white'
                    }`}
                  >
                    {stage.pill}
                  </span>
                </div>

                {/* Center / Expanded Supporting Product Visual */}
                {isActive && (
                  <div className="relative z-10 my-auto py-4 max-w-md">
                    <h3 className="font-display text-2xl sm:text-3xl font-medium text-white mb-2">
                      {stage.title}
                    </h3>
                    <p className="text-sm text-white/88 leading-relaxed mb-4">{stage.desc}</p>

                    {/* Stage-specific Supporting UI Overlay */}
                    {stage.id === 'discover' && (
                      <div className="frosted-glass rounded-xl p-3.5 text-[#171717] max-w-xs">
                        <div className="flex items-center justify-between text-[11px] font-semibold mb-1.5">
                          <span className="inline-flex items-center gap-1 text-[#5b21b6]">
                            <Mic className="w-3.5 h-3.5" /> Speaker Challenge
                          </span>
                          <span className="font-mono-tabular inline-flex items-center gap-1">
                            <Timer className="w-3 h-3" /> 00:30
                          </span>
                        </div>
                        <p className="text-xs text-[#262323]/80">
                          Prompt: &quot;Why soft skills are the ultimate modern hard skill&quot;
                        </p>
                      </div>
                    )}

                    {stage.id === 'develop' && (
                      <div className="frosted-glass rounded-xl p-3.5 text-[#171717] max-w-sm">
                        <p className="text-[11px] font-semibold text-[#065f46] mb-2">
                          Project Progress Pipeline
                        </p>
                        <div className="flex items-center gap-2 text-xs font-semibold">
                          <span className="px-2 py-1 rounded-md bg-white">Research</span>
                          <ArrowRight className="w-3 h-3 text-[#262323]/50" />
                          <span className="px-2 py-1 rounded-md bg-white">Execution</span>
                          <ArrowRight className="w-3 h-3 text-[#262323]/50" />
                          <span className="px-2 py-1 rounded-md bg-white">Review</span>
                        </div>
                      </div>
                    )}

                    {stage.id === 'connect' && (
                      <div className="frosted-glass rounded-xl p-3.5 text-[#171717] max-w-sm">
                        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#1a6fd1] mb-2">
                          <Globe className="w-3.5 h-3.5" /> Active Community Locations
                        </div>
                        <div className="flex flex-wrap gap-1.5 text-[11px] font-medium">
                          {['Delhi NCR', 'Mumbai', 'Bengaluru', 'Pune', 'Global Meets'].map(
                            (loc) => (
                              <span key={loc} className="px-2 py-0.5 rounded-full bg-white">
                                {loc}
                              </span>
                            )
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Bottom Prompt Bar (on active panel) */}
                {isActive && (
                  <div className="relative z-10 pt-2">
                    <a
                      href={
                        stage.id === 'discover'
                          ? '#speaker-booth'
                          : stage.id === 'develop'
                          ? '#live-projects'
                          : '#circle-finder'
                      }
                      onClick={(e) => e.stopPropagation()}
                      className="frosted-glass rounded-full px-4 py-2.5 flex items-center justify-between gap-3 max-w-md text-[#171717] hover:bg-white transition"
                    >
                      <span className="text-xs font-medium text-[#262323]/75 truncate">
                        {stage.prompt}
                      </span>
                      <span className="w-7 h-7 rounded-full bg-[#202020] text-white flex items-center justify-center shrink-0">
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </a>
                    <div className="mt-3 h-0.5 w-full bg-white/25 rounded-full overflow-hidden">
                      <div className="h-full w-2/3 bg-white rounded-full" />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

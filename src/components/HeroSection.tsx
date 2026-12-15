import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Globe, Mic, Users } from 'lucide-react';
import { EXTERNAL_LINKS } from '../data/interactupData';
import { PixelDissolve } from './PixelDissolve';

const HERO_NOTIFICATIONS = [
  {
    id: 'members',
    title: '6,000+ Members Active',
    meta: '45+ Campuses',
    desc: 'Students across Engineering, Law, Medical & Commerce.',
  },
  {
    id: 'projects',
    title: 'Pan-India Live Projects',
    meta: '6 Tracks',
    desc: 'Mystery Audits, Research & Corporate Collaborations.',
  },
  {
    id: 'meets',
    title: 'Global Meets & Debates',
    meta: '100% Free',
    desc: 'Weekly Fluency Batches & International Summits.',
  },
];

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative w-full min-h-[820px] lg:min-h-[900px] flex flex-col justify-between overflow-hidden"
    >
      {/* Full-Bleed Daylight Editorial Community Scene */}
      <img
        src="/assets/scenes/hero-community.jpg"
        alt="InteractUp global student leadership community collaborating outdoors"
        className="absolute inset-0 w-full h-full object-cover object-center select-none"
      />

      {/* Restrained left-side scrim for crisp white editorial legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(100deg, rgba(11, 22, 36, 0.56) 0%, rgba(11, 22, 36, 0.28) 46%, rgba(11, 22, 36, 0.08) 100%)',
        }}
      />

      {/* Main Content Container */}
      <div className="relative z-10 max-w-[1200px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 lg:pt-36 pb-10 flex-1 flex flex-col justify-between">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end my-auto">
          {/* Left Typography Composition (Cofounder Hero proportions) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
            className="lg:col-span-7 max-w-[600px]"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/16 backdrop-blur-md border border-white/25 text-white text-[11px] font-mono-tabular tracking-wide uppercase mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>GLOBAL &amp; PAN-INDIA ECOSYSTEM • 6,000+ MEMBERS • 45+ CAMPUSES</span>
            </div>

            <h1
              className="font-display text-[32px] sm:text-[40px] lg:text-[46px] font-medium tracking-[-0.02em] leading-[1.08] text-white text-balance mb-5"
              style={{ textShadow: '0 1px 10px rgba(12, 34, 58, 0.28)' }}
            >
              YOU DON&apos;T HAVE TO BE GREAT TO START, BUT YOU HAVE TO START TO BE GREAT.
            </h1>

            <p
              className="text-sm sm:text-base leading-[1.55] text-white/92 max-w-[540px] mb-7"
              style={{ textShadow: '0 1px 6px rgba(12, 34, 58, 0.25)' }}
            >
              A 100% free global public speaking &amp; leadership community built for students across
              every discipline (Engineering, Medical, Law, Management, Commerce, Arts &amp;
              Sciences), working professionals, and founders to conquer stage fear, master impromptu
              speaking and debates, execute live industry projects, and connect worldwide.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-2.5 mb-7">
              <a
                href="#circle-finder"
                className="inline-flex items-center gap-2 px-5 h-[41px] rounded-lg bg-white text-[#171717] text-sm font-semibold shadow-sm hover:bg-white/92 transition"
              >
                <span>Find Your Circle</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={EXTERNAL_LINKS.whatsappMain}
                target="_blank"
                rel="noopener noreferrer"
                className="frosted-dark inline-flex items-center gap-2 px-5 h-[41px] rounded-lg text-white text-sm font-semibold hover:bg-black/65 transition"
              >
                <span>Join Official WhatsApp</span>
              </a>
              <a
                href={EXTERNAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 h-[41px] rounded-lg bg-white/18 backdrop-blur-md border border-white/25 text-white text-sm font-semibold hover:bg-white/26 transition"
              >
                <span>Follow on LinkedIn</span>
              </a>
            </div>

            {/* Supporting Labels */}
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-white/90">
              <span className="inline-flex items-center gap-1.5">
                <Mic className="w-3.5 h-3.5 text-emerald-300" />
                For Students — Free Clubs &amp; Debates
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-emerald-300" />
                For Colleges — Campus Chapters
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-emerald-300" />
                Live Projects — Pan-India Execution
              </span>
            </div>
          </motion.div>

          {/* Bottom-Right Supporting Activity Cards + Compact Sparkline (Cofounder Hero Visual) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
            className="lg:col-span-5 flex flex-col items-stretch lg:items-end gap-2.5"
          >
            {HERO_NOTIFICATIONS.map((item) => (
              <div
                key={item.id}
                className="frosted-glass w-full max-w-[350px] rounded-[14px] px-3.5 py-2.5 flex items-center gap-3 text-[#171717]"
              >
                <img
                  src="/assets/images/logo.png"
                  alt=""
                  className="w-8 h-8 rounded-lg object-contain bg-white p-0.5 shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[13px] font-semibold truncate">{item.title}</p>
                    <span className="font-mono-tabular text-[11px] text-[#065f46] font-semibold shrink-0">
                      {item.meta}
                    </span>
                  </div>
                  <p className="text-[12px] text-[#262323]/75 truncate">{item.desc}</p>
                </div>
              </div>
            ))}

            {/* Compact Activity Sparkline Card */}
            <div className="frosted-glass w-full max-w-[350px] rounded-[14px] px-3.5 py-2.5 text-[#171717]">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[11px] font-semibold text-[#262323]/80">
                  Community Activity (Illustrative)
                </span>
                <span className="font-mono-tabular text-[11px] font-bold text-[#065f46]">
                  45+ Campuses
                </span>
              </div>
              <svg viewBox="0 0 280 34" className="w-full h-8 overflow-visible">
                <defs>
                  <linearGradient id="heroSpark" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#065f46" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#065f46" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 28 C35 26, 55 20, 90 21 C125 22, 150 13, 185 12 C215 11, 245 5, 280 3 L280 34 L0 34 Z"
                  fill="url(#heroSpark)"
                />
                <path
                  d="M0 28 C35 26, 55 20, 90 21 C125 22, 150 13, 185 12 C215 11, 245 5, 280 3"
                  fill="none"
                  stroke="#065f46"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx="280" cy="3" r="3" fill="#065f46" />
              </svg>
            </div>
          </motion.div>
        </div>

        {/* Bottom-Center Anchor Pill */}
        <div className="flex justify-center pt-8">
          <a
            href="#community-dashboard"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/95 text-[#171717] text-xs font-semibold shadow-md hover:bg-white transition"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Explore the 13+ InteractUp Ecosystems</span>
            <ArrowDown className="w-3.5 h-3.5 text-[#262323]/60" />
          </a>
        </div>
      </div>

      {/* Stepped Pixel-Mosaic Dissolve into #f5f5f2 */}
      <div className="relative z-10 w-full">
        <PixelDissolve direction="to-surface" />
      </div>
    </section>
  );
}

import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Compass, Globe, Layers, Mic } from 'lucide-react';
import { EXTERNAL_LINKS } from '../../data/interactupData';
import GlassSurface from '../GlassSurface.jsx';
import { GlassBox } from '../GlassBox';
import ThemeSpecularButton from '../ThemeSpecularButton';

const SHOWCASE_PILLARS = [
  {
    id: 'speaking',
    label: 'Public Speaking & Debates',
    icon: Mic,
    title: 'Weekly Fluency Batches & Impromptu Arenas',
    desc: 'Conquer stage fear in 4-person coaching pods, Turncoat debates, and national speaking showcases—100% free.',
    image: '/assets/gallery/speaking_battle.png',
    tag: 'Soft Skills & Stage',
  },
  {
    id: 'projects',
    label: 'Pan-India Live Projects',
    icon: Layers,
    title: 'Mystery Audits, Market Research & Case Leagues',
    desc: 'Multidisciplinary student cohorts executing real-world corporate and field assignments across Indian cities.',
    image: '/assets/gallery/hustle_market.png',
    tag: 'Real-World Execution',
  },
  {
    id: 'campus',
    label: 'Campus & Global Network',
    icon: Globe,
    title: '45+ Campus Chapters & International Meets',
    desc: 'Connecting students across Engineering, Medical, Law, Management, Commerce & Arts with working professionals.',
    image: '/assets/gallery/meetup_bangalore.png',
    tag: 'Global Community',
  },
];

export function NeuralynHero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const [activePillar, setActivePillar] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : -80]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.65], [1, shouldReduceMotion ? 1 : 0]);
  const showcaseY = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : -32]);

  const current = SHOWCASE_PILLARS[activePillar];

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative min-h-screen overflow-hidden pt-28 pb-24"
    >
      {/* Subtle Top Luminosity Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[420px] rounded-full opacity-25 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(167,139,250,0.22) 0%, transparent 70%)',
        }}
      />

      {/* Centered Hero Content */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 mt-10 md:mt-14 px-4 max-w-4xl mx-auto text-center"
      >
        {/* React Bits GlassSurface Tag Pill */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45 }}
          className="inline-flex justify-center mb-8"
        >
          <GlassSurface
            width="auto"
            height="auto"
            borderRadius={14}
            distortionScale={-160}
            displace={0.45}
            backgroundOpacity={0.08}
            className="glass-surface--card px-3 py-1.5"
          >
            <div className="inline-flex items-center gap-2.5 text-sm font-medium">
              <span className="cta-dark text-[11px] font-semibold tracking-wide px-2 py-0.5 rounded">
                STUDENT-LED ECOSYSTEM
              </span>
              <span className="text-[var(--ink)] pr-1">Ideas meet opportunities</span>
            </div>
          </GlassSurface>
        </motion.div>

        {/* Headline with Instrument Serif Italic Accent */}
        <motion.h1
          initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.08] text-[var(--ink)] mb-6"
        >
          YOU DON&apos;T HAVE TO BE GREAT TO START, BUT YOU HAVE TO{' '}
          <span className="font-serif-accent italic font-normal text-[var(--ink)]">
            START TO BE GREAT.
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16 }}
          className="text-sm sm:text-base md:text-lg leading-relaxed max-w-3xl mx-auto mb-9 text-[var(--ink-muted)]"
        >
          A 100% free global public speaking &amp; leadership community built for students across
          every discipline (Engineering, Medical, Law, Management, Commerce, Arts &amp; Sciences),
          working professionals, and founders to conquer stage fear, master impromptu speaking and
          debates, execute live industry projects, and connect worldwide.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.24 }}
          className="flex flex-wrap items-center justify-center gap-3.5 mb-8"
        >
          <ThemeSpecularButton
            href="#circle-finder"
            variant="primary"
            size="md"
            radius={999}
            className="text-sm font-semibold"
          >
            <span>Find Your Circle</span>
            <ArrowRight className="w-4 h-4" />
          </ThemeSpecularButton>

          <ThemeSpecularButton
            href={EXTERNAL_LINKS.whatsappMain}
            external
            variant="secondary"
            size="md"
            radius={999}
            className="text-sm font-semibold"
          >
            <span>Join Official WhatsApp</span>
          </ThemeSpecularButton>

          <ThemeSpecularButton
            href={EXTERNAL_LINKS.linkedin}
            external
            variant="secondary"
            size="md"
            radius={999}
            className="text-sm font-semibold"
          >
            <span>Follow on LinkedIn</span>
          </ThemeSpecularButton>
        </motion.div>

        {/* Supporting Labels */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm"
        >
          {[
            { icon: '🎙️', title: 'For Students', sub: 'Free Clubs & Debates' },
            { icon: '🏛️', title: 'For Colleges', sub: 'Campus Chapters' },
            { icon: '💼', title: 'Live Projects', sub: 'Pan-India Execution' },
          ].map((pill) => (
            <GlassSurface
              key={pill.title}
              width="auto"
              height="auto"
              borderRadius={999}
              distortionScale={-120}
              displace={0.35}
              backgroundOpacity={0.06}
              className="glass-surface--card px-4 py-1.5"
            >
              <span className="inline-flex items-center gap-2">
                <span aria-hidden="true">{pill.icon}</span>
                <strong className="font-semibold text-[var(--ink)]">{pill.title}</strong>
                <span className="text-[var(--ink-muted)]">{pill.sub}</span>
              </span>
            </GlassSurface>
          ))}
        </motion.div>
      </motion.div>

      {/* GlassSurface InteractUp Ecosystem Showcase */}
      <motion.div
        style={{ y: showcaseY }}
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="relative z-10 max-w-6xl mx-auto px-4 md:px-8 mt-14 md:mt-16"
      >
        <GlassBox borderRadius={20} backgroundOpacity={0.08} className="overflow-hidden">
          {/* Top Ecosystem Bar */}
          <div className="px-5 py-3.5 border-b border-[var(--glass-border)] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-[var(--ink-muted)]" />
              <span className="text-xs font-medium text-[var(--ink-muted)]">
                InteractUp Ecosystem Showcase
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {SHOWCASE_PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                const active = idx === activePillar;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActivePillar(idx)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer ${
                      active
                        ? 'cta-dark'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-hover)]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{pillar.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Showcase Visual Body */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 relative aspect-[16/10] bg-black overflow-hidden">
              <img
                src={current.image}
                alt={current.title}
                className="w-full h-full object-cover opacity-90 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <span className="inline-block px-2.5 py-1 rounded text-[11px] font-medium bg-white/15 backdrop-blur-md text-white border border-white/20 mb-2">
                  {current.tag}
                </span>
                <h2 className="text-xl sm:text-2xl font-semibold text-white">{current.title}</h2>
              </div>
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[var(--glass-border)]">
              <div>
                <p className="text-xs uppercase tracking-widest text-[var(--ink-faint)] mb-3">
                  Global &amp; Pan-India Network
                </p>
                <p className="text-sm sm:text-base text-[var(--ink)] leading-relaxed mb-6">
                  {current.desc}
                </p>

                <div className="space-y-3 border-t border-[var(--glass-border)] pt-5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[var(--ink-muted)]">Verified Community Scale</span>
                    <span className="font-semibold text-[var(--ink)]">6,000+ Members</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[var(--ink-muted)]">University Presence</span>
                    <span className="font-semibold text-[var(--ink)]">45+ Campuses</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[var(--ink-muted)]">Access Model</span>
                    <span className="font-semibold text-[var(--brand-emerald)]">100% Free</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-[var(--glass-border)] flex items-center justify-between">
                <span className="text-xs text-[var(--ink-muted)]">
                  Students &bull; Professionals &bull; Founders
                </span>
                <a
                  href="#live-projects"
                  className="text-xs font-semibold text-[var(--ink)] hover:underline inline-flex items-center gap-1"
                >
                  View Live Projects <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </GlassBox>
      </motion.div>
    </section>
  );
}

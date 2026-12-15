import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, MapPin, Users } from 'lucide-react';
import { LIVE_PROJECT_TRACKS } from '../data/interactupData';

interface LiveProjectsSectionProps {
  onOpenPartnerModal: (defaultTab?: 'college' | 'audit' | 'brand') => void;
}

const INDIA_HUB_COORDS: Record<
  string,
  { x: number; y: number; label: string; dx?: number; dy?: number; anchor?: 'start' | 'middle' | 'end' }
> = {
  'Delhi NCR': { x: 98, y: 98, label: 'Delhi NCR', dx: 8, dy: 3, anchor: 'start' },
  Mumbai: { x: 56, y: 208, label: 'Mumbai', dx: -8, dy: 3, anchor: 'end' },
  Pune: { x: 66, y: 218, label: 'Pune', dx: 8, dy: 7, anchor: 'start' },
  Bengaluru: { x: 98, y: 276, label: 'Bengaluru', dx: -8, dy: 4, anchor: 'end' },
  Kolkata: { x: 204, y: 174, label: 'Kolkata', dx: 8, dy: 3, anchor: 'start' },
  'Tier-2/3 Hubs': { x: 142, y: 154, label: 'Tier-2/3 Hubs', dx: 0, dy: -9, anchor: 'middle' },
  Hyderabad: { x: 111, y: 232, label: 'Hyderabad', dx: 8, dy: 3, anchor: 'start' },
  Chennai: { x: 126, y: 276, label: 'Chennai', dx: 8, dy: 4, anchor: 'start' },
};

const INDIA_OUTLINE_PATH =
  'M77.7 17.5 L80.3 18.6 L83.8 17.5 L87.6 23.2 L95.2 27.4 L96.0 30.5 L101.3 32.8 L102.1 35.1 L105.1 35.1 L110.5 31.2 L115.8 30.5 L117.0 28.9 L121.6 30.9 L123.9 30.5 L126.9 33.5 L124.6 43.5 L120.8 46.5 L120.8 48.8 L118.9 51.1 L115.5 51.5 L117.0 54.1 L115.8 57.2 L120.4 58.3 L119.7 60.6 L121.9 64.8 L116.6 69.0 L113.5 67.1 L113.5 65.6 L110.9 67.1 L113.9 71.7 L114.7 79.3 L117.0 77.4 L120.0 82.0 L124.6 83.2 L128.0 87.4 L131.5 88.1 L134.5 91.6 L129.2 96.5 L126.5 106.1 L129.6 108.0 L130.7 106.8 L143.3 115.6 L144.8 114.8 L148.3 117.5 L150.6 116.7 L152.1 119.0 L156.7 120.6 L157.4 119.0 L162.4 120.2 L164.7 118.7 L166.2 120.2 L169.3 120.2 L170.0 123.2 L174.6 125.9 L179.2 124.8 L180.3 127.4 L186.1 127.4 L188.4 129.0 L192.2 127.4 L193.3 129.3 L199.4 128.2 L201.3 129.0 L202.1 124.0 L200.2 121.7 L200.2 117.5 L201.7 112.2 L205.9 110.3 L208.6 111.8 L208.6 117.9 L209.7 119.0 L208.6 120.6 L212.0 124.0 L214.3 123.2 L219.3 124.4 L222.7 122.1 L227.3 123.2 L238.8 121.3 L238.4 116.7 L234.6 116.0 L233.4 112.9 L234.9 111.4 L237.6 112.2 L243.0 110.6 L243.3 108.0 L247.5 105.7 L249.8 101.5 L254.8 100.3 L256.7 96.9 L260.9 93.5 L268.1 95.8 L273.9 90.8 L277.7 93.1 L276.9 94.6 L280.0 97.7 L278.5 101.9 L280.4 100.7 L288.0 103.0 L288.0 106.8 L284.2 109.9 L286.9 114.1 L286.1 115.6 L281.9 112.9 L277.7 114.5 L270.8 121.3 L268.5 122.1 L268.9 129.0 L264.7 135.5 L266.2 140.0 L262.0 151.1 L254.4 151.5 L255.2 160.3 L252.9 162.2 L254.0 169.0 L251.7 171.7 L249.4 171.0 L248.3 172.9 L243.7 156.1 L241.0 155.7 L239.9 161.8 L238.0 163.3 L234.6 161.4 L234.9 159.9 L232.6 156.4 L233.8 151.5 L239.5 148.8 L242.2 145.4 L241.8 141.9 L243.7 141.2 L241.0 140.0 L221.2 140.4 L218.5 139.3 L217.4 130.9 L215.1 133.2 L211.3 130.5 L207.5 131.6 L207.5 129.3 L205.5 129.3 L202.9 134.7 L207.1 138.1 L209.7 137.7 L211.7 141.2 L207.1 141.9 L202.9 147.3 L204.0 148.8 L209.7 150.7 L210.5 153.8 L208.6 157.2 L210.5 159.1 L210.5 161.0 L212.8 161.8 L212.0 167.1 L214.3 172.1 L215.1 178.2 L208.2 180.1 L207.5 179.0 L204.0 179.4 L203.3 177.4 L194.9 181.6 L193.3 183.2 L194.9 189.3 L191.8 194.2 L177.7 202.3 L167.0 215.6 L163.6 217.1 L159.4 222.5 L151.0 227.8 L151.0 232.0 L149.4 234.3 L140.3 236.6 L136.1 243.1 L133.8 241.2 L130.7 242.3 L128.0 249.2 L129.6 254.9 L129.6 265.2 L131.1 266.4 L130.7 271.4 L125.4 284.0 L127.3 299.2 L120.8 299.6 L117.0 306.5 L117.7 308.4 L120.4 308.4 L121.9 311.1 L111.3 311.8 L108.6 318.3 L102.5 322.5 L99.4 322.5 L96.4 320.2 L89.5 309.9 L89.5 304.6 L84.5 290.1 L75.0 274.8 L70.0 255.7 L65.4 249.2 L63.5 242.7 L60.5 238.1 L56.7 217.5 L57.4 215.6 L55.5 211.0 L56.7 208.4 L55.1 206.5 L54.8 196.1 L56.7 190.4 L54.0 185.1 L54.4 174.4 L52.5 174.0 L51.3 182.8 L48.6 185.8 L42.9 188.9 L36.0 190.0 L31.5 187.4 L18.9 172.9 L19.6 170.6 L21.5 170.6 L22.7 172.1 L31.1 169.8 L33.4 166.8 L30.7 166.4 L26.9 168.3 L22.3 167.5 L16.2 162.9 L14.7 158.7 L13.1 159.1 L12.0 157.6 L14.3 154.5 L17.3 154.5 L18.9 151.1 L26.5 151.5 L29.2 153.0 L34.9 150.3 L37.2 152.6 L39.9 151.1 L40.2 146.9 L36.8 140.8 L37.2 138.1 L34.9 138.5 L32.2 136.2 L31.5 134.3 L32.6 129.0 L26.5 126.3 L27.3 121.7 L35.7 112.5 L38.3 113.3 L39.9 116.4 L49.4 114.1 L54.0 106.1 L60.5 101.5 L63.9 93.5 L67.4 91.9 L70.0 87.0 L75.4 82.0 L75.4 73.2 L82.2 69.8 L80.7 67.9 L76.5 67.5 L75.4 64.1 L68.1 61.4 L66.6 59.5 L66.6 51.1 L65.1 45.4 L71.6 38.9 L68.5 37.0 L68.1 33.9 L63.9 32.4 L63.5 30.5 L58.6 29.7 L59.3 25.5 L64.3 20.5 L69.6 20.5 L70.8 19.0 L73.1 19.4 L77.7 17.5 Z';

const PIPELINE_STEPS = ['Research', 'Field Execution', 'Observation', 'Reporting'];

export function LiveProjectsSection({ onOpenPartnerModal }: LiveProjectsSectionProps) {
  const [selectedTrackId, setSelectedTrackId] = useState(LIVE_PROJECT_TRACKS[0].id);
  const activeTrack =
    LIVE_PROJECT_TRACKS.find((t) => t.id === selectedTrackId) || LIVE_PROJECT_TRACKS[0];

  return (
    <section id="live-projects" className="py-20 lg:py-28 border-t border-[var(--border-light)]">
      <div className="max-w-[1080px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial Header */}
        <div className="text-center max-w-[700px] mx-auto mb-12">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 mb-4">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[var(--brand-violet-soft)] text-[var(--brand-violet)]">
              💼 LIVE PROJECTS &amp; REAL-WORLD EXECUTION
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[var(--surface-raised)] border border-[var(--border-light)] text-[var(--ink-muted)]">
              🇮🇳 Pan-India Reach (45+ Cities)
            </span>
          </div>

          <h2 className="font-display text-[28px] sm:text-[34px] lg:text-[40px] font-normal tracking-[-0.02em] leading-[1.15] text-[var(--ink)] text-balance mb-3">
            From classrooms to real-world execution.
            <br />
            <span className="text-[var(--ink-faint)]">Hands-On Live Projects Beyond Textbooks</span>
          </h2>
          <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed">
            Bridging academics and the real corporate world—our vetted pan-India cohorts of
            multidisciplinary student leaders across all branches execute structured on-ground
            assignments across Indian cities.
          </p>
        </div>

        {/* 3-Column Featured Project Workspace: Overview | India Map | Activity Panel */}
        <motion.div
          key={activeTrack.id}
          initial={{ opacity: 0.75, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="editorial-card p-5 sm:p-7 mb-6"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* LEFT: Project Overview */}
            <div className="lg:col-span-4 flex flex-col justify-between">
              <div>
                <span className="inline-block px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[var(--brand-emerald-soft)] text-[var(--brand-emerald)] mb-3">
                  {activeTrack.badge}
                </span>
                <p className="text-[11px] font-mono-tabular uppercase text-[var(--ink-faint)] mb-1">
                  {activeTrack.cohort}
                </p>
                <h3 className="font-display text-2xl font-bold text-[var(--ink)] mb-2.5">
                  {activeTrack.title}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed mb-5">
                  {activeTrack.fullDesc}
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => onOpenPartnerModal('audit')}
                  className="cta-dark inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold cursor-pointer"
                >
                  <span>Explore Live Project Collaborations</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <a
                  href="#committee"
                  className="cta-light inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold"
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>Meet National Committees</span>
                </a>
              </div>
            </div>

            {/* CENTER: Accurate SVG India Map with Location Markers */}
            <div className="lg:col-span-4 rounded-2xl bg-[var(--surface)] border border-[var(--border-light)] p-4 flex flex-col items-center justify-center relative">
              <div className="w-full flex items-center justify-between text-[11px] font-mono-tabular text-[var(--ink-faint)] mb-1">
                <span>PAN-INDIA FOOTPRINT</span>
                <span className="text-[var(--brand-emerald)] font-semibold">45+ Cities</span>
              </div>

              <svg
                viewBox="0 0 300 340"
                className="w-full max-w-[270px] h-auto"
                role="img"
                aria-label="Pan-India Live Project Execution Map"
              >
                {/* Accurate India outline */}
                <path
                  d={INDIA_OUTLINE_PATH}
                  fill="var(--surface-pure)"
                  stroke="var(--border-outline)"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                {/* Lakshadweep & Andaman/Nicobar accents */}
                <g fill="var(--surface-pure)" stroke="var(--border-outline)" strokeWidth="1">
                  <circle cx="48" cy="292" r="1.4" />
                  <circle cx="54" cy="298" r="1.2" />
                  <circle cx="50" cy="306" r="1.3" />
                  <ellipse cx="256" cy="264" rx="1.8" ry="4.5" />
                  <ellipse cx="257" cy="276" rx="2" ry="5.5" />
                  <ellipse cx="256" cy="288" rx="1.6" ry="3.5" />
                  <ellipse cx="264" cy="312" rx="1.8" ry="4" />
                </g>

                {/* Active Location Markers */}
                {activeTrack.locations.map((loc) => {
                  const pt = INDIA_HUB_COORDS[loc];
                  if (!pt) return null;
                  return (
                    <g key={loc}>
                      <circle cx={pt.x} cy={pt.y} r="7" fill="rgba(91,33,182,0.16)" />
                      <circle cx={pt.x} cy={pt.y} r="3.5" fill="#5b21b6" />
                      <text
                        x={pt.x + (pt.dx ?? 7)}
                        y={pt.y + (pt.dy ?? 3)}
                        textAnchor={pt.anchor ?? 'start'}
                        fontSize="8.5"
                        fontWeight="600"
                        fill="var(--ink)"
                      >
                        {pt.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* RIGHT: Project Activity & Deliverables Panel */}
            <div className="lg:col-span-4 rounded-2xl bg-[var(--surface)] border border-[var(--border-light)] p-4 flex flex-col justify-between">
              <div>
                <p className="font-mono-tabular text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-faint)] mb-3">
                  Execution Deliverables
                </p>
                <div className="space-y-2.5 mb-5">
                  {activeTrack.deliverables.map((item) => (
                    <div key={item} className="flex items-start gap-2 text-xs text-[var(--ink)]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[var(--brand-emerald)] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-mono-tabular text-[10px] uppercase tracking-wider text-[var(--ink-faint)] mb-2">
                  Active Locations
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {activeTrack.locations.map((city) => (
                    <span
                      key={city}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[var(--surface-pure)] border border-[var(--border-light)] text-[11px] font-medium text-[var(--ink)]"
                    >
                      <MapPin className="w-3 h-3 text-[var(--brand-violet)]" />
                      {city}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Compact Project Progress Timeline */}
          <div className="mt-6 pt-5 border-t border-[var(--border-light)] flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono-tabular text-[11px] uppercase tracking-wider text-[var(--ink-faint)]">
              Execution Workflow
            </span>
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[var(--ink)]">
              {PIPELINE_STEPS.map((step, i) => (
                <div key={step} className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-[var(--surface)] border border-[var(--border-light)]">
                    {step}
                  </span>
                  {i < PIPELINE_STEPS.length - 1 && (
                    <ArrowRight className="w-3.5 h-3.5 text-[var(--ink-faint)]" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* 6 Project Tracks Navigation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {LIVE_PROJECT_TRACKS.map((track, idx) => {
            const isSelected = track.id === activeTrack.id;
            return (
              <button
                key={track.id}
                type="button"
                onClick={() => setSelectedTrackId(track.id)}
                className={`text-left p-4 rounded-xl transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[var(--surface-pure)] ring-2 ring-[var(--brand-violet)] shadow-sm'
                    : 'editorial-card editorial-card-interactive'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-mono-tabular text-[11px] font-bold text-[var(--brand-violet)]">
                    0{idx + 1}
                  </span>
                  <span className="text-[10px] font-medium text-[var(--ink-faint)]">
                    {isSelected ? 'Active' : 'Select'}
                  </span>
                </div>
                <h4 className="font-display text-sm font-bold text-[var(--ink)] mb-1">
                  {track.title}
                </h4>
                <p className="text-xs text-[var(--ink-muted)] leading-relaxed">{track.shortDesc}</p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

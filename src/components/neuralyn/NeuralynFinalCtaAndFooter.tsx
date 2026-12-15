import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { EXTERNAL_LINKS } from '../../data/interactupData';
import { GlassBox } from '../GlassBox';
import ThemeSpecularButton from '../ThemeSpecularButton';

interface NeuralynFinalCtaAndFooterProps {
  onOpenTeamLogin: () => void;
}

export function NeuralynFinalCtaAndFooter({
  onOpenTeamLogin,
}: NeuralynFinalCtaAndFooterProps) {
  return (
    <>
      {/* FINAL CTA */}
      <section className="relative py-28 lg:py-36 px-6 border-t border-[var(--glass-border)] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] h-[320px] rounded-full opacity-20 blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(167,139,250,0.28) 0%, transparent 70%)',
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="relative z-10 max-w-3xl mx-auto text-center"
        >
          <GlassBox borderRadius={24} backgroundOpacity={0.09} innerClassName="p-10 sm:p-14">
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.08] text-[var(--ink)] mb-5">
              Your next big idea{' '}
              <span className="font-serif-accent italic font-normal">starts here.</span>
            </h2>
            <p className="text-base sm:text-lg text-[var(--ink-muted)] max-w-xl mx-auto mb-9">
              Find your people. Discover opportunities. Build something meaningful.
            </p>
            <ThemeSpecularButton
              href={EXTERNAL_LINKS.whatsappMain}
              external
              variant="primary"
              size="md"
              radius={999}
              className="text-sm font-semibold"
            >
              <span>Join InteractUp</span>
              <ArrowRight className="w-4 h-4" />
            </ThemeSpecularButton>
          </GlassBox>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer
        id="contact"
        className="border-t border-[var(--glass-border)] py-16 px-6 sm:px-10 lg:px-24 backdrop-blur-xl"
        style={{ backgroundColor: 'var(--glass-bg)' }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[var(--glass-border)]">
            <div className="md:col-span-5">
              <div className="flex items-center gap-2.5 mb-4">
                <img
                  src="/assets/images/logo.png"
                  alt="InteractUp"
                  className="w-7 h-7 rounded-md object-contain bg-white p-0.5 ring-1 ring-black/10"
                />
                <span className="text-xl font-bold tracking-tight text-[var(--ink)]">
                  INTERACT UP
                </span>
              </div>
              <p className="text-sm text-[var(--ink-muted)] leading-relaxed max-w-sm">
                A global community of student builders and creative minds, upskilling, networking,
                and growing beyond limits.
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-[var(--ink-faint)] mb-4">
                Quick Navigation
              </p>
              <ul className="space-y-2.5 text-sm text-[var(--ink-muted)]">
                <li>
                  <a href="#about" className="hover:text-[var(--ink)] transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#initiatives" className="hover:text-[var(--ink)] transition-colors">
                    Initiatives
                  </a>
                </li>
                <li>
                  <a href="#streak-ladder" className="hover:text-[var(--ink)] transition-colors">
                    Streak Ladder
                  </a>
                </li>
                <li>
                  <a href="#circle-finder" className="hover:text-[var(--ink)] transition-colors">
                    Find Your Circle
                  </a>
                </li>
                <li>
                  <a href="#committee" className="hover:text-[var(--ink)] transition-colors">
                    Core Committee
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-widest text-[var(--ink-faint)] mb-4">
                Join Ecosystem
              </p>
              <ul className="space-y-2.5 text-sm text-[var(--ink-muted)]">
                <li>
                  <a
                    href={EXTERNAL_LINKS.whatsappMain}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[var(--ink)] transition-colors"
                  >
                    Official WhatsApp Community
                  </a>
                </li>
                <li>
                  <a
                    href={EXTERNAL_LINKS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[var(--ink)] transition-colors"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={EXTERNAL_LINKS.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[var(--ink)] transition-colors"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href={EXTERNAL_LINKS.whatsappDirect}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[var(--ink)] transition-colors"
                  >
                    Chat on WhatsApp
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--ink-faint)]">
            <p>
              &copy; 2026 InteractUp Community. All rights reserved. Created for students and
              builders.
            </p>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={onOpenTeamLogin}
                className="hover:text-[var(--ink)] transition-colors cursor-pointer"
              >
                Team Portal
              </button>
              <a href="/admin.html" className="hover:text-[var(--ink)] transition-colors">
                Admin
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

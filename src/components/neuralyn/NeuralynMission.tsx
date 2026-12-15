import { useRef } from 'react';
import { motion, type MotionValue, useReducedMotion, useScroll, useTransform } from 'framer-motion';

const STATEMENT =
  'InteractUp creates a space where ambitious students discover opportunities, collaborate on meaningful work, and transform their potential into real-world impact.';

const WORDS = STATEMENT.split(' ');

function RevealWord({
  word,
  index,
  total,
  progress,
  isAccent,
  reduced,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  isAccent: boolean;
  reduced: boolean | null;
}) {
  const start = index / total;
  const end = Math.min(1, start + 1 / total);
  const opacity = useTransform(progress, [start, end], [reduced ? 1 : 0.28, 1]);

  return (
    <motion.span
      style={{ opacity }}
      className={`inline-block mr-[0.28em] ${
        isAccent ? 'font-serif-accent italic font-normal' : ''
      }`}
    >
      {word}
    </motion.span>
  );
}

export function NeuralynMission() {
  const containerRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.78', 'end 0.45'],
  });

  return (
    <section
      ref={containerRef}
      id="about"
      className="min-h-[70vh] flex items-center justify-center py-24 px-6 border-t border-[var(--glass-border)]"
    >
      <div className="max-w-[900px] mx-auto">
        <p className="text-xs uppercase tracking-[0.2em] text-[var(--ink-muted)] mb-6">
          Our Mission
        </p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.2] tracking-tight text-[var(--ink)]">
          {WORDS.map((word, i) => {
            const isAccent = i >= WORDS.length - 2;
            return (
              <RevealWord
                key={`${word}-${i}`}
                word={word}
                index={i}
                total={WORDS.length}
                progress={scrollYProgress}
                isAccent={isAccent}
                reduced={shouldReduceMotion}
              />
            );
          })}
        </h2>
      </div>
    </section>
  );
}

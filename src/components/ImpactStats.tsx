import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { IMPACT_STATS } from '../data/interactupData';
import { GlassBox } from './GlassBox';

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const totalFrames = 32;
    const step = () => {
      frame += 1;
      const progress = Math.min(1, frame / totalFrames);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(target * eased));
      if (frame < totalFrames) {
        requestAnimationFrame(step);
      }
    };
    requestAnimationFrame(step);
  }, [inView, target]);

  return (
    <span ref={ref} className="font-mono-tabular">
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export function ImpactStats() {
  return (
    <section className="py-16 lg:py-20 border-t border-[var(--border-light)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
          {IMPACT_STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
            >
              <GlassBox borderRadius={18} backgroundOpacity={0.07} innerClassName="p-5 sm:p-6 flex flex-col justify-between">
                <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--ink)] mb-2">
                  {stat.numeric !== null ? (
                    <AnimatedCounter target={stat.numeric} suffix={stat.suffix} />
                  ) : (
                    <span>{stat.value}</span>
                  )}
                </div>
                <p className="text-xs sm:text-sm font-medium text-[var(--ink-muted)] leading-snug">
                  {stat.label}
                </p>
              </GlassBox>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

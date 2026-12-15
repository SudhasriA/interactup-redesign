import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface IntroSplashProps {
  theme: 'night' | 'day';
}

export function IntroSplash({ theme }: IntroSplashProps) {
  const shouldReduceMotion = useReducedMotion();
  const [phase, setPhase] = useState<'enter' | 'forward' | 'dissolve' | 'done'>('enter');

  useEffect(() => {
    if (shouldReduceMotion) {
      const quickTimer = window.setTimeout(() => setPhase('done'), 180);
      return () => window.clearTimeout(quickTimer);
    }

    const forwardTimer = window.setTimeout(() => setPhase('forward'), 420);
    const dissolveTimer = window.setTimeout(() => setPhase('dissolve'), 1180);
    const doneTimer = window.setTimeout(() => setPhase('done'), 1950);

    return () => {
      window.clearTimeout(forwardTimer);
      window.clearTimeout(dissolveTimer);
      window.clearTimeout(doneTimer);
    };
  }, [shouldReduceMotion]);

  const isNight = theme === 'night';

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          key="intro-splash"
          aria-hidden="true"
          initial={{ opacity: 1 }}
          animate={{ opacity: phase === 'dissolve' ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className={`fixed inset-0 z-[100] flex items-center justify-center ${
            phase === 'dissolve' ? 'pointer-events-none' : ''
          }`}
          style={{
            background: isNight
              ? 'radial-gradient(circle at 50% 45%, rgba(15, 38, 86, 0.72) 0%, rgba(2, 5, 13, 0.94) 75%)'
              : 'radial-gradient(circle at 50% 45%, rgba(255, 255, 255, 0.88) 0%, rgba(236, 242, 251, 0.96) 75%)',
            backdropFilter: 'blur(26px) saturate(140%)',
            WebkitBackdropFilter: 'blur(26px) saturate(140%)',
          }}
        >
          {/* Frosted Glass Pedestal + Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.84, y: 12, filter: 'blur(8px)' }}
            animate={
              phase === 'enter'
                ? { opacity: 1, scale: 0.96, y: 0, filter: 'blur(0px)' }
                : phase === 'forward'
                  ? { opacity: 1, scale: 1.16, y: -4, filter: 'blur(0px)' }
                  : { opacity: 0, scale: 1.42, y: -8, filter: 'blur(20px)' }
            }
            transition={{
              duration: phase === 'dissolve' ? 0.72 : 0.65,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative flex flex-col items-center justify-center px-10 py-9 rounded-3xl"
            style={{
              background: isNight ? 'rgba(13, 30, 66, 0.56)' : 'rgba(255, 255, 255, 0.72)',
              border: isNight
                ? '1px solid rgba(147, 197, 253, 0.32)'
                : '1px solid rgba(255, 255, 255, 0.95)',
              boxShadow: isNight
                ? 'inset 0 1px 0 rgba(255, 255, 255, 0.25), 0 28px 70px rgba(0, 0, 0, 0.75), 0 0 50px rgba(59, 130, 246, 0.25)'
                : 'inset 0 1px 0 rgba(255, 255, 255, 1), 0 24px 60px rgba(30, 58, 138, 0.14)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
            }}
          >
            <img
              src="/assets/images/logo.png"
              alt="InteractUp"
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-contain bg-white p-2 shadow-lg ring-1 ring-black/10"
            />
            <span
              className="mt-4 text-lg sm:text-xl font-bold tracking-tight"
              style={{ color: isNight ? '#f1f5f9' : '#0f172a' }}
            >
              InteractUp
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Moon, Shield, Sparkles, Sun, User } from 'lucide-react';
import { EXTERNAL_LINKS } from '../../data/interactupData';
import ThemeSpecularButton from '../ThemeSpecularButton';
import PillNav, { type PillNavItem } from '../PillNav';

interface NeuralynNavbarProps {
  theme: 'night' | 'day';
  onToggleTheme: () => void;
  onOpenLogin: () => void;
  onOpenMemberPortal: () => void;
  onOpenAdminConsole: () => void;
  onOpenImpact: () => void;
  isAuthenticated: boolean;
  isAdmin: boolean;
  memberName?: string;
}

const ALL_TABS = [
  { label: 'Home Lounge', href: '#top' },
  { label: 'Live Projects', href: '#live-projects' },
  { label: 'Initiatives', href: '#initiatives' },
  { label: 'Campus Chapters', href: '#campus-chapters' },
  { label: 'Immersion', href: '#immersion' },
  { label: 'Speak Booth', href: '#speaker-booth' },
  { label: 'Event Gallery', href: '#gallery' },
  { label: 'Streak Arena', href: '#streak-ladder' },
  { label: 'Circle Matches', href: '#circle-finder' },
  { label: 'Announcements', href: '#announcements' },
  { label: 'Core Committee', href: '#committee' },
  { label: 'Startup Launch', href: '#startup-launchpad' },
  { label: 'Mind Nutrients', href: '#mind-nutrients' },
  { label: 'Portal', href: '#portal' },
];

export function NeuralynNavbar({
  theme,
  onToggleTheme,
  onOpenLogin,
  onOpenMemberPortal,
  onOpenAdminConsole,
  onOpenImpact,
  isAuthenticated,
  isAdmin,
  memberName,
}: NeuralynNavbarProps) {
  const [activeHref, setActiveHref] = useState<string>('#top');

  const pillItems: PillNavItem[] = [
    ...ALL_TABS,
    {
      label: 'Our Impact',
      icon: <Sparkles className="w-3.5 h-3.5" />,
      ariaLabel: 'Open Our Impact',
    },
  ];

  const isNight = theme === 'night';

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl border-b border-[var(--glass-border)]"
      style={{ backgroundColor: 'var(--glass-bg-strong)' }}
    >
      {/* Top Action Row */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-2">
        <a href="#top" className="flex items-center gap-2 shrink-0">
          <img
            src="/assets/images/logo.png"
            alt="InteractUp Official Logo"
            className="w-6 h-6 sm:w-7 sm:h-7 rounded-md object-contain bg-white p-0.5 ring-1 ring-black/10"
          />
          <span className="text-base sm:text-xl font-bold tracking-tight text-[var(--ink)]">
            InteractUp
          </span>
        </a>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Day / Night Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'night' ? 'Switch to Day Mode' : 'Switch to Night Mode'}
            className="cta-light inline-flex items-center gap-1 px-2 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold cursor-pointer"
          >
            {theme === 'night' ? (
              <>
                <Sun className="w-3.5 h-3.5 text-sky-400" />
                <span>Day</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-blue-700" />
                <span>Night</span>
              </>
            )}
          </button>

          {isAuthenticated ? (
            <>
              <ThemeSpecularButton
                type="button"
                variant="secondary"
                size="sm"
                radius={10}
                onClick={onOpenMemberPortal}
                className="!px-3 !py-1.5 text-xs font-semibold"
              >
                <User className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{memberName || 'Portal'}</span>
              </ThemeSpecularButton>
              {isAdmin && (
                <ThemeSpecularButton
                  type="button"
                  variant="secondary"
                  size="sm"
                  radius={10}
                  onClick={onOpenAdminConsole}
                  className="!px-3 !py-1.5 text-xs font-semibold"
                >
                  <Shield className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Admin</span>
                </ThemeSpecularButton>
              )}
            </>
          ) : (
            <ThemeSpecularButton
              type="button"
              variant="secondary"
              size="sm"
              radius={10}
              onClick={onOpenLogin}
              className="!px-2.5 sm:!px-3 !py-1.5 text-[11px] sm:text-xs font-semibold"
            >
              <span className="sm:hidden">Login</span>
              <span className="hidden sm:inline">Team Login</span>
            </ThemeSpecularButton>
          )}

          <ThemeSpecularButton
            href={EXTERNAL_LINKS.whatsappMain}
            external
            variant="primary"
            size="sm"
            radius={10}
            className="whitespace-nowrap !px-2.5 sm:!px-3.5 !py-1.5 text-[11px] sm:text-sm font-semibold"
          >
            <span className="sm:hidden">Join Free</span>
            <span className="hidden sm:inline">Join Community</span>
          </ThemeSpecularButton>
        </div>
      </div>

      {/* Full-Access PillNav Bar */}
      <div className="border-t border-[var(--glass-border)] bg-[var(--glass-bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 overflow-x-auto no-scrollbar">
          <PillNav
            logo="/assets/images/logo.png"
            logoAlt="InteractUp Official Logo"
            logoHref="#top"
            items={pillItems}
            activeHref={activeHref}
            onItemClick={(item) => {
              if (!item.href) {
                onOpenImpact();
                return;
              }
              setActiveHref(item.href);
            }}
            theme={isNight ? 'dark' : 'light'}
            layout="split"
            size="sm"
            surface="glass"
            itemStyle="plain"
            hoverEffect="fill"
            indicator="dot"
            collapse="never"
            barColor={isNight ? 'rgba(6, 14, 32, 0.82)' : 'rgba(255, 255, 255, 0.86)'}
            textColor={isNight ? '#f1f5f9' : '#0f172a'}
            highlightColor={isNight ? '#60a5fa' : '#0f172a'}
            highlightTextColor={isNight ? '#03060f' : '#ffffff'}
            ariaLabel="All InteractUp Sections"
          />
        </div>
      </div>
    </motion.header>
  );
}

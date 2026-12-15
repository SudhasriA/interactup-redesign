import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Menu, Moon, Shield, Sun, User, X } from 'lucide-react';
import { EXTERNAL_LINKS } from '../data/interactupData';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenLogin: () => void;
  onOpenMemberPortal: () => void;
  onOpenAdminConsole: () => void;
  isAuthenticated: boolean;
  isAdmin: boolean;
  memberName?: string;
}

const NAV_LINKS = [
  { label: 'About', href: '#work-promise' },
  { label: 'Live Projects', href: '#live-projects' },
  { label: 'Initiatives', href: '#initiatives' },
  { label: 'Speaker Booth', href: '#speaker-booth' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Core Committee', href: '#committee' },
];

export function Navbar({
  theme,
  onToggleTheme,
  onOpenLogin,
  onOpenMemberPortal,
  onOpenAdminConsole,
  isAuthenticated,
  isAdmin,
  memberName,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const overHero = !scrolled;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          overHero
            ? 'bg-transparent py-4'
            : 'bg-[var(--surface)]/92 backdrop-blur-md border-b border-[var(--border-light)] py-3'
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Official Logo & Editorial Serif Wordmark */}
          <a href="#top" className="flex items-center gap-2.5 shrink-0">
            <img
              src="/assets/images/logo.png"
              alt="InteractUp Official Logo"
              className="w-7 h-7 rounded-lg object-contain bg-white/95 p-0.5 shadow-xs"
            />
            <span
              className={`font-serif-wordmark text-2xl tracking-tight leading-none transition-colors ${
                overHero ? 'text-white drop-shadow-xs' : 'text-[var(--ink)]'
              }`}
            >
              InteractUp
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1.5">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`px-3 py-1.5 rounded-lg text-[13px] font-medium transition-all ${
                  overHero
                    ? 'text-white/95 bg-white/15 backdrop-blur-md hover:bg-white/25'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-hover)]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="hidden lg:flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              title={theme === 'dark' ? 'Switch to Daylight Mode' : 'Switch to Midnight Neon'}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer ${
                overHero
                  ? 'bg-white/15 backdrop-blur-md text-white hover:bg-white/25'
                  : 'bg-[var(--surface-raised)] text-[var(--ink-muted)] border border-[var(--border-light)] hover:text-[var(--ink)]'
              }`}
            >
              {theme === 'dark' ? (
                <Sun className="w-3.5 h-3.5 text-amber-400" />
              ) : (
                <Moon className="w-3.5 h-3.5" />
              )}
              <span>{theme === 'dark' ? 'Daylight' : 'Midnight Neon'}</span>
            </button>

            {isAuthenticated ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onOpenMemberPortal}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--brand-violet-soft)] text-[var(--brand-violet)] border border-[var(--brand-violet)]/20 cursor-pointer"
                >
                  <User className="w-3.5 h-3.5" />
                  <span>{memberName || 'Portal'}</span>
                </button>
                {isAdmin && (
                  <button
                    type="button"
                    onClick={onOpenAdminConsole}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--brand-amber-soft)] text-[var(--brand-amber)] border border-[var(--brand-amber)]/20 cursor-pointer"
                  >
                    <Shield className="w-3.5 h-3.5" />
                    <span>Admin</span>
                  </button>
                )}
              </div>
            ) : (
              <button
                type="button"
                onClick={onOpenLogin}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  overHero
                    ? 'bg-white/15 backdrop-blur-md text-white hover:bg-white/25'
                    : 'bg-[var(--surface-raised)] text-[var(--ink)] border border-[var(--border-light)] hover:bg-[var(--surface-hover)]'
                }`}
              >
                Team Login
              </button>
            )}

            <a
              href={EXTERNAL_LINKS.whatsappMain}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 px-3.5 h-[38px] rounded-lg text-xs font-semibold transition ${
                overHero
                  ? 'bg-white text-[#171717] shadow-sm hover:bg-white/90'
                  : 'cta-dark'
              }`}
            >
              <span>Join Community</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle Theme"
              className={`p-2 rounded-lg transition ${
                overHero
                  ? 'bg-white/20 backdrop-blur-md text-white'
                  : 'bg-[var(--surface-raised)] border border-[var(--border-light)] text-[var(--ink)]'
              }`}
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
            <a
              href={EXTERNAL_LINKS.whatsappMain}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-dark px-3 py-1.5 rounded-lg text-xs font-semibold"
            >
              Join Free
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open Navigation Menu"
              className={`p-2 rounded-lg transition ${
                overHero
                  ? 'bg-white/20 backdrop-blur-md text-white'
                  : 'bg-[var(--surface-raised)] border border-[var(--border-light)] text-[var(--ink)]'
              }`}
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Cofounder-Style Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[var(--surface)] flex flex-col justify-between p-6 lg:hidden"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <img
                  src="/assets/images/logo.png"
                  alt="InteractUp Logo"
                  className="w-8 h-8 rounded-lg object-contain bg-white p-0.5"
                />
                <span className="font-serif-wordmark text-2xl">InteractUp</span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close Menu"
                className="p-2.5 rounded-xl bg-[var(--surface-raised)] border border-[var(--border-light)]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-3 my-auto">
              {[
                ...NAV_LINKS,
                { label: 'Find Your Circle', href: '#circle-finder' },
                { label: 'Streak Ladder', href: '#streak-ladder' },
                { label: 'Application Portal', href: '#portal' },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-2xl font-display font-medium tracking-tight text-[var(--ink)] hover:text-[var(--brand-violet)] transition-colors py-1"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex flex-col gap-3 border-t border-[var(--border-light)] pt-5">
              {isAuthenticated ? (
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenMemberPortal();
                    }}
                    className="flex-1 py-2.5 rounded-lg text-sm font-semibold bg-[var(--brand-violet-soft)] text-[var(--brand-violet)]"
                  >
                    Member Portal
                  </button>
                  {isAdmin && (
                    <button
                      type="button"
                      onClick={() => {
                        setMobileOpen(false);
                        onOpenAdminConsole();
                      }}
                      className="flex-1 py-2.5 rounded-lg text-sm font-semibold bg-[var(--brand-amber-soft)] text-[var(--brand-amber)]"
                    >
                      Admin Console
                    </button>
                  )}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenLogin();
                  }}
                  className="cta-light w-full py-3 rounded-lg text-sm font-semibold"
                >
                  Team Login
                </button>
              )}
              <a
                href={EXTERNAL_LINKS.whatsappMain}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-dark w-full py-3 rounded-lg text-sm font-semibold text-center"
              >
                Join Official WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

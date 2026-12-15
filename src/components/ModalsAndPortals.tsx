import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  CheckCircle2,
  Download,
  HeartHandshake,
  KeyRound,
  Lock,
  LogOut,
  Mic,
  Plus,
  Shield,
  Sparkles,
  Star,
  Trash2,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import type { User } from 'firebase/auth';
import {
  EXTERNAL_LINKS,
  PRIVILEGE_CHARTER_BENEFITS,
} from '../data/interactupData';
import type {
  CommitteeMember,
  TeamData,
} from '../types/interactup';
import {
  loginWithEmail,
  logoutUser,
  saveTeamDataToBackend,
  sendMemberAction,
  setMemberPasswordAdmin,
} from '../services/firebaseService';

interface ModalsAndPortalsProps {
  teamData: TeamData;
  setTeamData: React.Dispatch<React.SetStateAction<TeamData>>;
  user: User | null;
  isAdmin: boolean;
  currentMember: CommitteeMember | null;

  showImpactModal: boolean;
  onCloseImpact: () => void;

  showCompetitionsModal: boolean;
  onCloseCompetitions: () => void;

  partnerModalTab: 'college' | 'audit' | 'brand' | null;
  onClosePartnerModal: () => void;

  showLoginModal: boolean;
  onCloseLoginModal: () => void;
  onLoginSuccess: () => void;

  showMemberPortal: boolean;
  onCloseMemberPortal: () => void;

  showAdminConsole: boolean;
  onCloseAdminConsole: () => void;
}

export function ModalsAndPortals({
  teamData,
  setTeamData,
  user,
  isAdmin,
  currentMember,
  showImpactModal,
  onCloseImpact,
  showCompetitionsModal,
  onCloseCompetitions,
  partnerModalTab,
  onClosePartnerModal,
  showLoginModal,
  onCloseLoginModal,
  onLoginSuccess,
  showMemberPortal,
  onCloseMemberPortal,
  showAdminConsole,
  onCloseAdminConsole,
}: ModalsAndPortalsProps) {
  // Login state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loginLoading, setLoginLoading] = useState(false);

  // Member Portal state
  const [memberTab, setMemberTab] = useState<
    'leaderboard' | 'tasks' | 'ratings' | 'claims' | 'demerits' | 'logs' | 'vault'
  >('leaderboard');
  const [ratingTarget, setRatingTarget] = useState('');
  const [ratingScore, setRatingScore] = useState(5);
  const [ratingComment, setRatingComment] = useState('');
  const [portalStatus, setPortalStatus] = useState<string | null>(null);
  const [showOfferModal, setShowOfferModal] = useState(false);
  const [offerFullName, setOfferFullName] = useState('');

  // Admin Console state
  const [adminTab, setAdminTab] = useState<
    'leaderboard' | 'committee' | 'tasks' | 'ratings' | 'competitions' | 'vault' | 'export'
  >('leaderboard');
  const [adminStatus, setAdminStatus] = useState<string | null>(null);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskPoints, setNewTaskPoints] = useState(30);
  const [newTaskDesc, setNewTaskDesc] = useState('');
  const [newCompTitle, setNewCompTitle] = useState('');
  const [newCompBadge, setNewCompBadge] = useState('Active Competition');
  const [newCompDesc, setNewCompDesc] = useState('');
  const [newCompLink, setNewCompLink] = useState(EXTERNAL_LINKS.whatsappMain);
  const [pwEmail, setPwEmail] = useState('');
  const [pwValue, setPwValue] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setLoginLoading(true);
    try {
      await loginWithEmail(loginEmail.trim(), loginPass);
      setLoginEmail('');
      setLoginPass('');
      onCloseLoginModal();
      onLoginSuccess();
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setLoginLoading(false);
    }
  };

  const getMemberNetPoints = (memberId: string, memberName: string) => {
    const plus = teamData.appreciations
      .filter((a) => a.memberId === memberId || a.memberName === memberName)
      .reduce((sum, a) => sum + (a.points || 0), 0);
    const minus = teamData.demerits
      .filter((d) => d.memberId === memberId || d.memberName === memberName)
      .reduce((sum, d) => sum + (d.points || 0), 0);
    return plus - minus;
  };

  const handleClaimTask = async (taskId: string) => {
    if (!currentMember && !user) return;
    const memberId = currentMember?.id || user?.uid || 'member';
    const memberName = currentMember?.name || user?.email || 'Member';
    const claim = {
      memberId,
      memberName,
      claimedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      status: 'pending' as const,
    };
    const updated: TeamData = {
      ...teamData,
      appreciationTasks: teamData.appreciationTasks.map((t) =>
        t.id === taskId ? { ...t, claims: [...t.claims, claim] } : t
      ),
    };
    setTeamData(updated);
    if (user) {
      await sendMemberAction(user, { action: 'claimTask', taskId, claim });
    }
    setPortalStatus('Task claimed! Pending admin point award.');
  };

  const handleSubmitPeerRating = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ratingTarget || !ratingComment.trim()) return;
    const fromName = currentMember?.name || user?.email || 'Teammate';
    const newRating = {
      id: `rate-${Date.now()}`,
      fromId: currentMember?.id || user?.uid,
      fromName,
      toName: ratingTarget,
      rating: ratingScore,
      comment: ratingComment.trim(),
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };
    const updated = { ...teamData, peerRatings: [newRating, ...teamData.peerRatings] };
    setTeamData(updated);
    if (user) {
      await sendMemberAction(user, { action: 'submitRating', rating: newRating });
    }
    setRatingComment('');
    setPortalStatus('Peer appreciation rating submitted!');
  };

  const handleRequestOfferLetter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!offerFullName.trim()) return;
    const req = {
      id: `offer-${Date.now()}`,
      memberId: currentMember?.id || user?.uid || 'member',
      memberName: currentMember?.name || user?.email || 'Member',
      fullName: offerFullName.trim(),
      email: user?.email || '',
      role: currentMember?.desc || 'Core Member',
      tenure: currentMember?.tenure || 'Tenure 2026 - 2027',
      requestedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      status: 'Pending Issuance',
    };
    const updated = {
      ...teamData,
      offerLetterRequests: [req, ...teamData.offerLetterRequests],
    };
    setTeamData(updated);
    if (user) {
      await sendMemberAction(user, { action: 'requestOfferLetter', request: req });
    }
    setShowOfferModal(false);
    setOfferFullName('');
    setPortalStatus('Official Executive Offer Letter request logged!');
  };

  const handleAdminSave = async (nextData: TeamData) => {
    setTeamData(nextData);
    const ok = await saveTeamDataToBackend(user, nextData);
    setAdminStatus(
      ok ? 'Saved & synced to cloud backend.' : 'Saved locally (cloud sync requires live API).'
    );
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(teamData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `interactup-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      {/* 1. IMPACT SHOWCASE MODAL */}
      <AnimatePresence>
        {showImpactModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={onCloseImpact}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="InteractUp National Impact"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="editorial-card max-w-4xl w-full p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-[var(--border-light)] mb-6">
                <div>
                  <span className="font-mono-tabular text-xs font-semibold uppercase text-[var(--brand-violet)]">
                    {teamData.impactContent.heroTag}
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--ink)] mt-1">
                    InteractUp National Impact &amp; Brand Legacy
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onCloseImpact}
                  aria-label="Close Impact Showcase"
                  className="p-2 rounded-xl bg-[var(--surface)] border border-[var(--border-light)] hover:bg-[var(--surface-hover)] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed mb-6">
                {teamData.impactContent.heroLead}
              </p>

              {/* 01 Verifiable Scale */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-8">
                {teamData.impactContent.metrics.map((m) => (
                  <div
                    key={m.id}
                    className="rounded-xl bg-[var(--surface)] border border-[var(--border-light)] p-3.5"
                  >
                    <p className="font-mono-tabular text-xl font-bold text-[var(--brand-violet)]">
                      {m.num}
                    </p>
                    <p className="text-xs font-semibold text-[var(--ink)] mt-0.5">{m.label}</p>
                    <p className="text-[11px] text-[var(--ink-faint)] mt-0.5">{m.sub}</p>
                  </div>
                ))}
              </div>

              {/* Core Pillars with Real Lucide Icons (fixed broken ligatures) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {teamData.impactContent.pillars.map((p, idx) => {
                  const Icon =
                    idx === 0
                      ? Mic
                      : idx === 1
                      ? HeartHandshake
                      : idx === 2
                      ? Briefcase
                      : Sparkles;
                  return (
                    <div
                      key={p.id}
                      className="rounded-xl bg-[var(--surface)] border border-[var(--border-light)] p-4 flex items-start gap-3"
                    >
                      <div className="p-2 rounded-lg bg-[var(--brand-violet-soft)] text-[var(--brand-violet)] shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-sm text-[var(--ink)]">
                          {p.title}
                        </h3>
                        <p className="text-xs text-[var(--ink-muted)] mt-1 leading-relaxed">
                          {p.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap justify-end gap-3 pt-4 border-t border-[var(--border-light)]">
                <a
                  href={teamData.impactContent.ctaWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-dark px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold"
                >
                  Join Official WhatsApp
                </a>
                <button
                  type="button"
                  onClick={onCloseImpact}
                  className="cta-light px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. ACTIVE COMPETITIONS & SHOWCASES MODAL */}
      <AnimatePresence>
        {showCompetitionsModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={onCloseCompetitions}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="editorial-card max-w-3xl w-full p-6 sm:p-8 max-h-[88vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[var(--border-light)] mb-6">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[var(--ink)]">
                    Active Competitions &amp; Showcases
                  </h2>
                  <p className="text-xs text-[var(--ink-faint)] mt-0.5">
                    100% free open challenges &amp; live builder tracks
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onCloseCompetitions}
                  aria-label="Close Competitions Modal"
                  className="p-2 rounded-xl bg-[var(--surface)] border border-[var(--border-light)] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-4">
                {teamData.competitions.map((comp) => (
                  <div
                    key={comp.id}
                    className="rounded-xl bg-[var(--surface)] border border-[var(--border-light)] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--brand-amber-soft)] text-[var(--brand-amber)] mb-1.5">
                        {comp.badge}
                      </span>
                      <h3 className="font-display font-bold text-base text-[var(--ink)]">
                        {comp.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[var(--ink-muted)] mt-1">{comp.desc}</p>
                    </div>
                    <a
                      href={comp.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cta-dark shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold"
                    >
                      <span>Quick Apply</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. COLLABORATE WITH INTERACTUP PARTNER MODAL */}
      <AnimatePresence>
        {partnerModalTab && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={onClosePartnerModal}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="editorial-card max-w-2xl w-full p-6 sm:p-8"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[var(--border-light)] mb-5">
                <h2 className="font-display text-2xl font-bold text-[var(--ink)]">
                  Collaborate With InteractUp
                </h2>
                <button
                  type="button"
                  onClick={onClosePartnerModal}
                  aria-label="Close Partner Modal"
                  className="p-2 rounded-xl bg-[var(--surface)] border border-[var(--border-light)] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3 mb-6">
                {[
                  {
                    id: 'college',
                    title: 'College Collaboration / Campus Chapter',
                    desc: 'Launch an official InteractUp chapter for competitions, R&D, internships, and international delegations.',
                    msg: 'Hi! We would like to collaborate with InteractUp to launch a College Chapter.',
                  },
                  {
                    id: 'audit',
                    title: 'Pan-India Live Project & Field Audits',
                    desc: 'Deploy vetted student cohorts for Mystery Audits, Fixed Asset Audits, Stock Audits, and Primary Research across 45+ cities.',
                    msg: 'Hi! We want to explore a Pan-India Live Project / Audit collaboration with InteractUp.',
                  },
                  {
                    id: 'brand',
                    title: 'Branded Competition & Youth Awareness',
                    desc: 'Co-host national case leagues, product activations, and campus outreach campaigns.',
                    msg: 'Hi! We are interested in a Branded Competition & Youth Awareness partnership with InteractUp.',
                  },
                ].map((track) => (
                  <div
                    key={track.id}
                    className={`rounded-xl p-4 border ${
                      partnerModalTab === track.id
                        ? 'bg-[var(--brand-violet-soft)] border-[var(--brand-violet)]/30'
                        : 'bg-[var(--surface)] border-[var(--border-light)]'
                    }`}
                  >
                    <h3 className="font-display font-bold text-sm text-[var(--ink)]">
                      {track.title}
                    </h3>
                    <p className="text-xs text-[var(--ink-muted)] mt-1 mb-3">{track.desc}</p>
                    <a
                      href={`${EXTERNAL_LINKS.whatsappDirect}?text=${encodeURIComponent(track.msg)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--brand-violet)] hover:underline"
                    >
                      <span>Connect with National Committee on WhatsApp</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4. INTERACTUP COMMUNITY ACCESS (TEAM LOGIN MODAL) */}
      <AnimatePresence>
        {showLoginModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={onCloseLoginModal}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="InteractUp Community Access"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="editorial-card max-w-md w-full p-6 sm:p-8"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[var(--border-light)] mb-5">
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-[var(--brand-violet)]" />
                  <h2 className="font-display text-lg font-bold text-[var(--ink)]">
                    INTERACTUP COMMUNITY ACCESS
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onCloseLoginModal}
                  aria-label="Close Login Modal"
                  className="p-1.5 rounded-lg bg-[var(--surface)] border border-[var(--border-light)] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[var(--ink-faint)] mb-1.5">
                    Official Email
                  </label>
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="member@interactup.in"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--surface)] border border-[var(--border-light)] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--ink-faint)] mb-1.5">
                    Password
                  </label>
                  <input
                    type="password"
                    required
                    value={loginPass}
                    onChange={(e) => setLoginPass(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--surface)] border border-[var(--border-light)] text-sm"
                  />
                </div>

                {loginError && (
                  <p className="text-xs text-[var(--brand-rose)] font-medium">{loginError}</p>
                )}

                <button
                  type="submit"
                  disabled={loginLoading}
                  className="cta-dark w-full py-3 rounded-xl text-sm font-semibold cursor-pointer disabled:opacity-60"
                >
                  {loginLoading ? 'Signing in...' : 'SIGN IN TO PORTAL'}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 5. MEMBER PROFILE PORTAL */}
      <AnimatePresence>
        {showMemberPortal && user && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              className="editorial-card max-w-5xl w-full p-5 sm:p-8 max-h-[92vh] overflow-y-auto"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[var(--border-light)] mb-6">
                <div>
                  <span className="font-mono-tabular text-xs font-semibold uppercase text-[var(--brand-violet)]">
                    Member Profile Portal • {currentMember?.tenure || 'Active Tenure'}
                  </span>
                  <h2 className="font-display text-2xl font-bold text-[var(--ink)]">
                    {currentMember?.name || user.email} ({currentMember?.desc || 'Member'})
                  </h2>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      logoutUser();
                      onCloseMemberPortal();
                    }}
                    className="cta-light inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                  <button
                    type="button"
                    onClick={onCloseMemberPortal}
                    aria-label="Close Member Portal"
                    className="p-2 rounded-xl bg-[var(--surface)] border border-[var(--border-light)] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {portalStatus && (
                <div className="mb-4 px-4 py-2.5 rounded-xl bg-[var(--brand-emerald-soft)] text-[var(--brand-emerald)] text-xs font-semibold">
                  {portalStatus}
                </div>
              )}

              {/* Portal Tabs */}
              <div className="flex flex-wrap gap-2 mb-6">
                {[
                  { id: 'leaderboard', label: 'Team Leaderboard' },
                  { id: 'tasks', label: 'Claim Appreciation Tasks' },
                  { id: 'ratings', label: 'Peer Appreciation & Ratings' },
                  { id: 'claims', label: 'My Claimed Tasks' },
                  { id: 'demerits', label: 'Accountability & Demerits' },
                  { id: 'logs', label: 'Logs Bin & History' },
                  { id: 'vault', label: 'Career Vault & Privileges' },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setMemberTab(t.id as typeof memberTab)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer ${
                      memberTab === t.id
                        ? 'bg-[var(--ink)] text-[var(--surface)]'
                        : 'bg-[var(--surface)] text-[var(--ink-muted)] border border-[var(--border-light)]'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {memberTab === 'leaderboard' && (
                <div className="space-y-2.5">
                  {teamData.committeeMembers.map((m, idx) => (
                    <div
                      key={m.id}
                      className="flex items-center justify-between p-3.5 rounded-xl bg-[var(--surface)] border border-[var(--border-light)]"
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono-tabular text-xs font-bold text-[var(--ink-faint)] w-6">
                          #{idx + 1}
                        </span>
                        <span className="font-semibold text-sm text-[var(--ink)]">{m.name}</span>
                        <span className="text-xs text-[var(--ink-faint)]">({m.desc})</span>
                      </div>
                      <span className="font-mono-tabular text-sm font-bold text-[var(--brand-violet)]">
                        {getMemberNetPoints(m.id, m.name)} pts
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {memberTab === 'tasks' && (
                <div className="space-y-3">
                  {teamData.appreciationTasks.map((task) => (
                    <div
                      key={task.id}
                      className="p-4 rounded-xl bg-[var(--surface)] border border-[var(--border-light)] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <span className="text-xs font-mono-tabular font-bold text-[var(--brand-emerald)]">
                          +{task.points} pts
                        </span>
                        <h4 className="font-display font-bold text-sm text-[var(--ink)]">
                          {task.title}
                        </h4>
                        <p className="text-xs text-[var(--ink-muted)] mt-1">{task.desc}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleClaimTask(task.id)}
                        className="cta-dark shrink-0 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer"
                      >
                        Claim Task
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {memberTab === 'ratings' && (
                <form onSubmit={handleSubmitPeerRating} className="space-y-4 max-w-xl">
                  <div>
                    <label className="block text-xs font-semibold text-[var(--ink-faint)] mb-1">
                      Select Teammate
                    </label>
                    <select
                      value={ratingTarget}
                      onChange={(e) => setRatingTarget(e.target.value)}
                      required
                      className="w-full px-3 py-2 rounded-xl bg-[var(--surface)] border border-[var(--border-light)] text-sm"
                    >
                      <option value="">Choose a member...</option>
                      {teamData.committeeMembers.map((m) => (
                        <option key={m.id} value={m.name}>
                          {m.name} ({m.desc})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[var(--ink-faint)] mb-1">
                      Rating (1-5 Stars)
                    </label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => setRatingScore(n)}
                          className={`p-2 rounded-lg border cursor-pointer ${
                            ratingScore >= n
                              ? 'bg-amber-400/20 border-amber-400 text-amber-500'
                              : 'bg-[var(--surface)] border-[var(--border-light)]'
                          }`}
                        >
                          <Star className="w-4 h-4 fill-current" />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[var(--ink-faint)] mb-1">
                      Appreciation Note
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={ratingComment}
                      onChange={(e) => setRatingComment(e.target.value)}
                      placeholder="Recognize their leadership, execution, or support..."
                      className="w-full px-3 py-2 rounded-xl bg-[var(--surface)] border border-[var(--border-light)] text-sm"
                    />
                  </div>
                  <button type="submit" className="cta-dark px-5 py-2.5 rounded-xl text-xs font-semibold cursor-pointer">
                    Submit Appreciation Rating
                  </button>
                </form>
              )}

              {memberTab === 'claims' && (
                <div className="space-y-2.5">
                  {teamData.appreciationTasks
                    .flatMap((t) => t.claims.map((c) => ({ taskTitle: t.title, ...c })))
                    .map((c, i) => (
                      <div
                        key={i}
                        className="p-3.5 rounded-xl bg-[var(--surface)] border border-[var(--border-light)] flex items-center justify-between text-xs"
                      >
                        <span className="font-semibold text-[var(--ink)]">{c.taskTitle}</span>
                        <span className="text-[var(--ink-faint)]">
                          {c.memberName} • {c.claimedAt}
                        </span>
                      </div>
                    ))}
                </div>
              )}

              {memberTab === 'demerits' && (
                <div className="space-y-3">
                  {teamData.demerits.length === 0 && teamData.warnings.length === 0 ? (
                    <p className="text-sm text-[var(--brand-emerald)] font-medium">
                      Zero infractions or demerits recorded. Standing is clean!
                    </p>
                  ) : (
                    teamData.demerits.map((d) => (
                      <div
                        key={d.id}
                        className="p-3.5 rounded-xl bg-[var(--brand-rose-soft)] text-[var(--brand-rose)] text-xs"
                      >
                        {d.memberName}: -{d.points} pts — {d.reason} ({d.issuedAt})
                      </div>
                    ))
                  )}
                </div>
              )}

              {memberTab === 'logs' && (
                <div className="space-y-2.5">
                  {teamData.appreciations.map((a) => (
                    <div
                      key={a.id}
                      className="p-3.5 rounded-xl bg-[var(--surface)] border border-[var(--border-light)] text-xs flex items-center justify-between"
                    >
                      <span>
                        <strong>{a.memberName}</strong> (+{a.points} pts): {a.reason}
                      </span>
                      <span className="text-[var(--ink-faint)]">{a.issuedAt}</span>
                    </div>
                  ))}
                </div>
              )}

              {memberTab === 'vault' && (
                <div>
                  <div className="p-4 rounded-xl bg-[var(--surface)] border border-[var(--border-light)] mb-5 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h4 className="font-display font-bold text-base text-[var(--ink)]">
                        {teamData.vaultContent.heroTitle}
                      </h4>
                      <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                        {teamData.vaultContent.offerSubtitle}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowOfferModal(true)}
                      className="cta-dark px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer"
                    >
                      Request Official Offer Letter
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {PRIVILEGE_CHARTER_BENEFITS.map((b) => (
                      <div
                        key={b.id}
                        className="p-4 rounded-xl bg-[var(--surface)] border border-[var(--border-light)]"
                      >
                        <p className="font-display font-bold text-sm text-[var(--ink)]">
                          {b.title}
                        </p>
                        <p className="text-xs text-[var(--ink-muted)] mt-1">{b.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Offer Letter Request Sub-Modal */}
      <AnimatePresence>
        {showOfferModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/70 flex items-center justify-center p-4"
            onClick={() => setShowOfferModal(false)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="editorial-card max-w-md w-full p-6"
            >
              <h3 className="font-display text-lg font-bold text-[var(--ink)] mb-3">
                Request Executive Offer Letter
              </h3>
              <form onSubmit={handleRequestOfferLetter} className="space-y-4">
                <input
                  type="text"
                  required
                  value={offerFullName}
                  onChange={(e) => setOfferFullName(e.target.value)}
                  placeholder="Enter your full legal name for stationery"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--surface)] border border-[var(--border-light)] text-sm"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowOfferModal(false)}
                    className="cta-light px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="cta-dark px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer"
                  >
                    Submit Request
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 6. MASTER ADMIN CONSOLE */}
      <AnimatePresence>
        {showAdminConsole && isAdmin && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              className="editorial-card max-w-6xl w-full p-5 sm:p-8 max-h-[92vh] overflow-y-auto"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[var(--border-light)] mb-6">
                <div className="flex items-center gap-2.5">
                  <Shield className="w-5 h-5 text-[var(--brand-amber)]" />
                  <div>
                    <h2 className="font-display text-2xl font-bold text-[var(--ink)]">
                      Master Admin Console
                    </h2>
                    <p className="text-xs text-[var(--ink-faint)]">
                      Full governance, tenures, tasks, competitions &amp; vault control
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href="/admin.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cta-light px-3 py-2 rounded-xl text-xs font-semibold"
                  >
                    Open Standalone Admin
                  </a>
                  <button
                    type="button"
                    onClick={onCloseAdminConsole}
                    aria-label="Close Admin Console"
                    className="p-2 rounded-xl bg-[var(--surface)] border border-[var(--border-light)] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {adminStatus && (
                <div className="mb-4 px-4 py-2.5 rounded-xl bg-[var(--brand-emerald-soft)] text-[var(--brand-emerald)] text-xs font-semibold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{adminStatus}</span>
                </div>
              )}

              <div className="flex flex-wrap gap-2 mb-6">
                {[
                  { id: 'leaderboard', label: 'Leaderboard & Points' },
                  { id: 'committee', label: 'Tenures & Committee' },
                  { id: 'tasks', label: 'Tasks & Claims' },
                  { id: 'ratings', label: 'Member Ratings Feed' },
                  { id: 'competitions', label: 'Live Competitions' },
                  { id: 'vault', label: 'Career Vault Settings' },
                  { id: 'export', label: 'Save & Export' },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setAdminTab(t.id as typeof adminTab)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer ${
                      adminTab === t.id
                        ? 'bg-[var(--ink)] text-[var(--surface)]'
                        : 'bg-[var(--surface)] text-[var(--ink-muted)] border border-[var(--border-light)]'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {adminTab === 'leaderboard' && (
                <div className="space-y-3">
                  {teamData.committeeMembers.map((m) => (
                    <div
                      key={m.id}
                      className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-[var(--surface)] border border-[var(--border-light)]"
                    >
                      <div>
                        <span className="font-semibold text-sm text-[var(--ink)]">{m.name}</span>
                        <span className="text-xs text-[var(--ink-faint)] ml-2">{m.desc}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono-tabular text-sm font-bold text-[var(--brand-violet)]">
                          {getMemberNetPoints(m.id, m.name)} pts
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            const entry = {
                              id: `appr-${Date.now()}`,
                              memberId: m.id,
                              memberName: m.name,
                              points: 10,
                              reason: 'Admin Appreciation Award',
                              issuedAt: new Date().toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric',
                              }),
                            };
                            handleAdminSave({
                              ...teamData,
                              appreciations: [entry, ...teamData.appreciations],
                            });
                          }}
                          className="cta-dark px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer"
                        >
                          +10 pts
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {adminTab === 'committee' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
                    {teamData.committeeMembers.map((m) => (
                      <div
                        key={m.id}
                        className="flex items-center justify-between p-3 rounded-xl bg-[var(--surface)] border border-[var(--border-light)] text-xs"
                      >
                        <div>
                          <p className="font-bold text-[var(--ink)]">{m.name}</p>
                          <p className="text-[var(--ink-faint)]">
                            {m.desc} • {m.tenure}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Password Management */}
                  <div className="p-5 rounded-2xl bg-[var(--surface)] border border-[var(--border-light)]">
                    <div className="flex items-center gap-2 mb-3">
                      <KeyRound className="w-4 h-4 text-[var(--brand-amber)]" />
                      <h4 className="font-display font-bold text-sm text-[var(--ink)]">
                        Member Password Management
                      </h4>
                    </div>
                    <form
                      onSubmit={async (e) => {
                        e.preventDefault();
                        if (!user) return;
                        const res = await setMemberPasswordAdmin(user, pwEmail, pwValue);
                        setAdminStatus(
                          res.ok
                            ? `Updated password for ${pwEmail}`
                            : res.error || 'Password update failed'
                        );
                        if (res.ok) {
                          setPwEmail('');
                          setPwValue('');
                        }
                      }}
                      className="space-y-3"
                    >
                      <input
                        type="email"
                        required
                        value={pwEmail}
                        onChange={(e) => setPwEmail(e.target.value)}
                        placeholder="Member email"
                        className="w-full px-3 py-2 rounded-xl bg-[var(--surface-raised)] border border-[var(--border-light)] text-xs"
                      />
                      <input
                        type="password"
                        required
                        minLength={6}
                        value={pwValue}
                        onChange={(e) => setPwValue(e.target.value)}
                        placeholder="New password (min 6 chars)"
                        className="w-full px-3 py-2 rounded-xl bg-[var(--surface-raised)] border border-[var(--border-light)] text-xs"
                      />
                      <button
                        type="submit"
                        className="cta-dark px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer"
                      >
                        Set Member Password
                      </button>
                    </form>
                  </div>
                </div>
              )}

              {adminTab === 'tasks' && (
                <div className="space-y-5">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!newTaskTitle.trim()) return;
                      const task = {
                        id: `task-${Date.now()}`,
                        title: newTaskTitle.trim(),
                        points: newTaskPoints,
                        desc: newTaskDesc.trim(),
                        allowTeam: true,
                        status: 'open' as const,
                        allottedTo: [],
                        claims: [],
                      };
                      handleAdminSave({
                        ...teamData,
                        appreciationTasks: [task, ...teamData.appreciationTasks],
                      });
                      setNewTaskTitle('');
                      setNewTaskDesc('');
                    }}
                    className="p-4 rounded-xl bg-[var(--surface)] border border-[var(--border-light)] grid grid-cols-1 sm:grid-cols-4 gap-3"
                  >
                    <input
                      type="text"
                      required
                      value={newTaskTitle}
                      onChange={(e) => setNewTaskTitle(e.target.value)}
                      placeholder="New task title"
                      className="sm:col-span-2 px-3 py-2 rounded-lg bg-[var(--surface-raised)] border border-[var(--border-light)] text-xs"
                    />
                    <input
                      type="number"
                      min={5}
                      value={newTaskPoints}
                      onChange={(e) => setNewTaskPoints(Number(e.target.value))}
                      className="px-3 py-2 rounded-lg bg-[var(--surface-raised)] border border-[var(--border-light)] text-xs"
                    />
                    <button
                      type="submit"
                      className="cta-dark inline-flex items-center justify-center gap-1 px-3 py-2 rounded-lg text-xs font-semibold cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Task
                    </button>
                  </form>

                  <div className="space-y-2.5">
                    {teamData.appreciationTasks.map((t) => (
                      <div
                        key={t.id}
                        className="p-3.5 rounded-xl bg-[var(--surface)] border border-[var(--border-light)] flex items-center justify-between text-xs"
                      >
                        <div>
                          <span className="font-bold text-[var(--ink)]">{t.title}</span>
                          <span className="ml-2 text-[var(--brand-emerald)]">+{t.points} pts</span>
                          <span className="ml-2 text-[var(--ink-faint)]">
                            ({t.claims.length} claims)
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            handleAdminSave({
                              ...teamData,
                              appreciationTasks: teamData.appreciationTasks.filter(
                                (x) => x.id !== t.id
                              ),
                            })
                          }
                          className="text-rose-500 hover:underline cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {adminTab === 'ratings' && (
                <div className="space-y-2.5">
                  {teamData.peerRatings.length === 0 ? (
                    <p className="text-sm text-[var(--ink-faint)]">No peer ratings logged yet.</p>
                  ) : (
                    teamData.peerRatings.map((r) => (
                      <div
                        key={r.id}
                        className="p-3.5 rounded-xl bg-[var(--surface)] border border-[var(--border-light)] text-xs"
                      >
                        <strong>{r.fromName}</strong> rated <strong>{r.toName}</strong> ({r.rating}
                        /5): &quot;{r.comment}&quot;
                      </div>
                    ))
                  )}
                </div>
              )}

              {adminTab === 'competitions' && (
                <div className="space-y-4">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!newCompTitle.trim()) return;
                      const comp = {
                        id: `comp-${Date.now()}`,
                        title: newCompTitle.trim(),
                        badge: newCompBadge,
                        desc: newCompDesc.trim(),
                        link: newCompLink.trim() || EXTERNAL_LINKS.whatsappMain,
                      };
                      handleAdminSave({
                        ...teamData,
                        competitions: [comp, ...teamData.competitions],
                      });
                      setNewCompTitle('');
                      setNewCompDesc('');
                    }}
                    className="p-4 rounded-xl bg-[var(--surface)] border border-[var(--border-light)] grid grid-cols-1 sm:grid-cols-2 gap-3"
                  >
                    <input
                      type="text"
                      required
                      value={newCompTitle}
                      onChange={(e) => setNewCompTitle(e.target.value)}
                      placeholder="Competition title"
                      className="px-3 py-2 rounded-lg bg-[var(--surface-raised)] border border-[var(--border-light)] text-xs"
                    />
                    <input
                      type="text"
                      value={newCompBadge}
                      onChange={(e) => setNewCompBadge(e.target.value)}
                      placeholder="Badge label"
                      className="px-3 py-2 rounded-lg bg-[var(--surface-raised)] border border-[var(--border-light)] text-xs"
                    />
                    <input
                      type="text"
                      value={newCompDesc}
                      onChange={(e) => setNewCompDesc(e.target.value)}
                      placeholder="Short description"
                      className="px-3 py-2 rounded-lg bg-[var(--surface-raised)] border border-[var(--border-light)] text-xs"
                    />
                    <button
                      type="submit"
                      className="cta-dark px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer"
                    >
                      Publish Competition
                    </button>
                  </form>

                  {teamData.competitions.map((c) => (
                    <div
                      key={c.id}
                      className="p-3.5 rounded-xl bg-[var(--surface)] border border-[var(--border-light)] flex items-center justify-between text-xs"
                    >
                      <span className="font-semibold text-[var(--ink)]">{c.title}</span>
                      <button
                        type="button"
                        onClick={() =>
                          handleAdminSave({
                            ...teamData,
                            competitions: teamData.competitions.filter((x) => x.id !== c.id),
                          })
                        }
                        className="text-rose-500 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {adminTab === 'vault' && (
                <div className="space-y-4 max-w-xl">
                  <div>
                    <label className="block text-xs font-semibold text-[var(--ink-faint)] mb-1">
                      Offer Letter Lock Mode
                    </label>
                    <select
                      value={teamData.vaultContent.offerLockMode}
                      onChange={(e) =>
                        handleAdminSave({
                          ...teamData,
                          vaultContent: {
                            ...teamData.vaultContent,
                            offerLockMode: e.target.value as 'unlocked' | 'locked' | 'points',
                          },
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-[var(--surface)] border border-[var(--border-light)] text-xs"
                    >
                      <option value="unlocked">Unlocked</option>
                      <option value="points">Points Threshold</option>
                      <option value="locked">Locked</option>
                    </select>
                  </div>
                </div>
              )}

              {adminTab === 'export' && (
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => handleAdminSave(teamData)}
                    className="cta-dark px-5 py-2.5 rounded-xl text-xs font-semibold cursor-pointer"
                  >
                    Force Cloud Sync
                  </button>
                  <button
                    type="button"
                    onClick={handleExportJson}
                    className="cta-light inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Export Full JSON Backup</span>
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

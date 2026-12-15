import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import type { User } from 'firebase/auth';
import { DEFAULT_TEAM_DATA } from './data/interactupData';
import type { TeamData } from './types/interactup';
import {
  ADMIN_AUTH_UID,
  fetchPortalData,
  fetchPublicData,
  resolveCommitteeMemberFromUser,
  subscribeToAuth,
} from './services/firebaseService';
import { NeuralynNavbar } from './components/neuralyn/NeuralynNavbar';
import { NeuralynHero } from './components/neuralyn/NeuralynHero';
import { NeuralynMission } from './components/neuralyn/NeuralynMission';
import { CommunityAndPromise } from './components/CommunityAndPromise';
import { ImpactStats } from './components/ImpactStats';
import { LiveProjectsSection } from './components/LiveProjectsSection';
import { InitiativesSection } from './components/InitiativesSection';
import { CampusAndFaqSection } from './components/CampusAndFaqSection';
import { SpeakerBoothSection } from './components/SpeakerBoothSection';
import { GallerySection } from './components/GallerySection';
import { StreakAndLinkedInSection } from './components/StreakAndLinkedInSection';
import { CircleFinderAndAnnouncements } from './components/CircleFinderAndAnnouncements';
import { CommitteeAndCharterSection } from './components/CommitteeAndCharterSection';
import { StartupNutrientsPortal } from './components/StartupNutrientsPortal';
import { NeuralynFinalCtaAndFooter } from './components/neuralyn/NeuralynFinalCtaAndFooter';
import { ModalsAndPortals } from './components/ModalsAndPortals';
import ColorBends from './components/ColorBends';
import { IntroSplash } from './components/IntroSplash';

export function App() {
  const [theme, setTheme] = useState<'night' | 'day'>(() => {
    try {
      const saved = localStorage.getItem('interactup_theme_mode');
      return saved === 'day' ? 'day' : 'night';
    } catch {
      return 'night';
    }
  });

  const [teamData, setTeamData] = useState<TeamData>(() => {
    try {
      const saved = localStorage.getItem('interactup_team_portal_data');
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...DEFAULT_TEAM_DATA,
          ...parsed,
          committeeMembers:
            Array.isArray(parsed.committeeMembers) && parsed.committeeMembers.length > 0
              ? parsed.committeeMembers
              : DEFAULT_TEAM_DATA.committeeMembers,
          competitions:
            Array.isArray(parsed.competitions) && parsed.competitions.length > 0
              ? parsed.competitions
              : DEFAULT_TEAM_DATA.competitions,
        };
      }
    } catch {
      // Ignore invalid local storage
    }
    return DEFAULT_TEAM_DATA;
  });

  const [user, setUser] = useState<User | null>(null);
  const [showImpactModal, setShowImpactModal] = useState(false);
  const [showCompetitionsModal, setShowCompetitionsModal] = useState(false);
  const [partnerModalTab, setPartnerModalTab] = useState<'college' | 'audit' | 'brand' | null>(
    null
  );
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showMemberPortal, setShowMemberPortal] = useState(false);
  const [showAdminConsole, setShowAdminConsole] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'night');
    try {
      localStorage.setItem('interactup_theme_mode', theme);
    } catch {
      // Ignore
    }
  }, [theme]);

  useEffect(() => {
    fetchPublicData().then((cloud) => {
      if (cloud) {
        setTeamData((prev) => ({ ...prev, ...cloud }));
      }
    });

    const unsub = subscribeToAuth(async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        const portalCloud = await fetchPortalData(firebaseUser);
        if (portalCloud) {
          setTeamData((prev) => ({ ...prev, ...portalCloud }));
        }
      }
    });

    return () => unsub();
  }, []);

  useEffect(() => {
    const checkHash = () => {
      if (window.location.hash === '#impact') setShowImpactModal(true);
      if (window.location.hash === '#login') setShowLoginModal(true);
    };
    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, []);

  const isAdmin = Boolean(user && user.uid === ADMIN_AUTH_UID);
  const currentMember = resolveCommitteeMemberFromUser(user, teamData.committeeMembers);

  return (
    <MotionConfig reducedMotion="user">
      <IntroSplash theme={theme} />
      <div className="relative min-h-screen text-[var(--ink)] selection:bg-[#2F3245] selection:text-white">
        {/* Smoothly flowing Silk Background (fallback + base) */}
        <div className="silk-bg" aria-hidden="true" />
        {/* React Bits ColorBends WebGL Silk Waves (single mobile-safe context) */}
        <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
          <ColorBends
            colors={
              theme === 'night'
                ? ['#03091a', '#0a2463', '#1e40af', '#38bdf8']
                : ['#dbeafe', '#e0e7ff', '#cbd5e1', '#f1f5f9']
            }
            rotation={90}
            autoRotate={4}
            speed={0.18}
            scale={1.1}
            frequency={1}
            warpStrength={1}
            mouseInfluence={0.85}
            parallax={0.4}
            noise={0.08}
            iterations={1}
            intensity={theme === 'night' ? 1.05 : 0.75}
            bandWidth={theme === 'night' ? 6 : 7}
            transparent
          />
        </div>
        {/* Mild Galaxy-like Stars Background (calm drift, mobile-safe) */}
        <div className="starfield-layer" aria-hidden="true" />

        <NeuralynNavbar
          theme={theme}
          onToggleTheme={() => setTheme((prev) => (prev === 'night' ? 'day' : 'night'))}
          onOpenLogin={() => setShowLoginModal(true)}
          onOpenMemberPortal={() => setShowMemberPortal(true)}
          onOpenAdminConsole={() => setShowAdminConsole(true)}
          onOpenImpact={() => setShowImpactModal(true)}
          isAuthenticated={Boolean(user)}
          isAdmin={isAdmin}
          memberName={currentMember?.name}
        />

        <main className="relative z-10">
          <NeuralynHero />
          <NeuralynMission />
          <CommunityAndPromise
            competitions={teamData.competitions}
            onOpenImpact={() => setShowImpactModal(true)}
            onOpenAllCompetitions={() => setShowCompetitionsModal(true)}
          />
          <ImpactStats />
          <LiveProjectsSection onOpenPartnerModal={(tab) => setPartnerModalTab(tab || 'audit')} />
          <InitiativesSection />
          <CampusAndFaqSection
            onOpenPartnerModal={(tab) => setPartnerModalTab(tab || 'college')}
          />
          <SpeakerBoothSection />
          <GallerySection />
          <StreakAndLinkedInSection />
          <CircleFinderAndAnnouncements />
          <CommitteeAndCharterSection
            members={teamData.committeeMembers}
            tenures={teamData.tenures}
          />
          <StartupNutrientsPortal />
          <NeuralynFinalCtaAndFooter
            onOpenTeamLogin={() =>
              user ? setShowMemberPortal(true) : setShowLoginModal(true)
            }
          />
        </main>

        <ModalsAndPortals
          teamData={teamData}
          setTeamData={setTeamData}
          user={user}
          isAdmin={isAdmin}
          currentMember={currentMember}
          showImpactModal={showImpactModal}
          onCloseImpact={() => setShowImpactModal(false)}
          showCompetitionsModal={showCompetitionsModal}
          onCloseCompetitions={() => setShowCompetitionsModal(false)}
          partnerModalTab={partnerModalTab}
          onClosePartnerModal={() => setPartnerModalTab(null)}
          showLoginModal={showLoginModal}
          onCloseLoginModal={() => setShowLoginModal(false)}
          onLoginSuccess={() => setShowMemberPortal(true)}
          showMemberPortal={showMemberPortal}
          onCloseMemberPortal={() => setShowMemberPortal(false)}
          showAdminConsole={showAdminConsole}
          onCloseAdminConsole={() => setShowAdminConsole(false)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;

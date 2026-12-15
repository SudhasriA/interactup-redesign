export interface CommitteeMember {
  id: string;
  name: string;
  tenure: string;
  desc: string;
  trait: string;
  image: string;
  email?: string;
}

export interface CompetitionItem {
  id: string;
  title: string;
  badge: string;
  desc: string;
  link: string;
  template?: string;
  icon?: string;
}

export interface TaskClaim {
  memberId: string;
  memberName: string;
  claimedAt: string;
  status?: 'pending' | 'awarded';
}

export interface AppreciationTask {
  id: string;
  title: string;
  points: number;
  desc: string;
  allowTeam?: boolean;
  status: 'open' | 'closed' | 'allotted';
  allottedTo: string[];
  claims: TaskClaim[];
}

export interface AppreciationEntry {
  id: string;
  memberId: string;
  memberName: string;
  points: number;
  reason: string;
  issuedAt: string;
}

export interface PeerRating {
  id: string;
  fromId?: string;
  fromName: string;
  toId?: string;
  toName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface DemeritEntry {
  id: string;
  memberId: string;
  memberName: string;
  points: number;
  reason: string;
  issuedAt: string;
}

export interface WarningEntry {
  id: string;
  memberId: string;
  memberName: string;
  reason: string;
  issuedAt: string;
}

export interface OfferLetterRequest {
  id: string;
  memberId: string;
  memberName: string;
  fullName: string;
  email: string;
  role: string;
  tenure: string;
  requestedAt: string;
  status?: string;
}

export interface VaultContent {
  heroTitle: string;
  heroSubtitle: string;
  offerSubtitle: string;
  offerLockMode: 'unlocked' | 'locked' | 'points';
  offerMinPoints: number;
  exemptPastSubmitters: boolean;
  completionSubtitle: string;
  lorSubtitle: string;
  alumniSubtitle: string;
  boardSubtitle: string;
  moreSubtitle: string;
}

export interface ImpactContent {
  heroTag: string;
  heroTitle: string;
  heroLead: string;
  metrics: { id: string; num: string; label: string; sub: string }[];
  pillars: { id: string; icon: string; title: string; desc: string }[];
  hallOfFame: { id: string; tag: string; title: string; desc: string }[];
  testimonials: { id: string; emoji: string; quote: string; name: string; role: string }[];
  ctaHeading: string;
  ctaBody: string;
  ctaWhatsappUrl: string;
  ctaPartnerUrl: string;
}

export interface TeamData {
  tenures: string[];
  leaderboard: { id: string; name: string; points: number; role?: string }[];
  committeeMembers: CommitteeMember[];
  competitions: CompetitionItem[];
  peerRatings: PeerRating[];
  demerits: DemeritEntry[];
  warnings: WarningEntry[];
  offerLetterRequests: OfferLetterRequest[];
  appreciations: AppreciationEntry[];
  appreciationTasks: AppreciationTask[];
  impactContent: ImpactContent;
  vaultContent: VaultContent;
}

export interface InitiativeItem {
  id: string;
  name: string;
  subtitle: string;
  filterGroup: 'soft-skills' | 'hard-skills' | 'execution' | 'wellness';
  cost: string;
  duration: string;
  desc: string;
  details: string;
  benefits: string;
  applyUrl: string;
  videoSrc: string;
  posterSrc: string;
}

export interface LiveProjectTrack {
  id: string;
  title: string;
  shortDesc: string;
  badge: string;
  cohort: string;
  fullDesc: string;
  deliverables: string[];
  locations: string[];
}

export interface GalleryItem {
  id: string;
  type: 'image' | 'video';
  src: string;
  category: 'talks' | 'debates' | 'videos' | 'workshops';
  tag: string;
  title: string;
  desc: string;
}

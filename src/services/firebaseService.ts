import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';
import {
  getAuth,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  type User,
} from 'firebase/auth';
import { getFirestore, doc, getDoc, setDoc } from 'firebase/firestore';
import type { CommitteeMember, TeamData } from '../types/interactup';

export const ADMIN_AUTH_UID = 'FX9s7HkfmRhqRRy3S37WyLEVNkj2';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || '',
  authDomain: 'interactup-3881b.firebaseapp.com',
  projectId: 'interactup-3881b',
  storageBucket: 'interactup-3881b.firebasestorage.app',
  messagingSenderId: '318701080525',
  appId: '1:318701080525:web:066202784870b3cd586522',
};

let app: FirebaseApp | null = null;
try {
  app = getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);
} catch {
  app = null;
}

export const auth = app ? getAuth(app) : null;
export const db = app ? getFirestore(app) : null;

export function resolveCommitteeMemberFromUser(
  user: User | null,
  members: CommitteeMember[]
): CommitteeMember | null {
  if (!user || !user.email) return null;
  const email = user.email.trim().toLowerCase();
  const localPart = email.split('@')[0].replace(/[^a-z0-9]/g, '');
  return (
    members.find((m) => {
      if (m.email && m.email.trim().toLowerCase() === email) return true;
      const cleanName = m.name.trim().toLowerCase().replace(/[^a-z0-9]/g, '');
      return cleanName.length > 0 && (localPart === cleanName || localPart.startsWith(cleanName));
    }) || null
  );
}

export async function loginWithEmail(email: string, pass: string) {
  if (!auth) throw new Error('Firebase Auth is not initialized');
  return signInWithEmailAndPassword(auth, email, pass);
}

export async function logoutUser() {
  if (!auth) return;
  return signOut(auth);
}

export function subscribeToAuth(cb: (user: User | null) => void) {
  if (!auth) {
    cb(null);
    return () => {};
  }
  return onAuthStateChanged(auth, cb);
}

export async function fetchPublicData(): Promise<Partial<TeamData> | null> {
  try {
    const res = await fetch('/api/public-data', { cache: 'no-store' });
    if (res.ok) {
      const json = await res.json();
      if (json && json.ok && json.data) return json.data;
    }
  } catch {
    // Fallback to Firestore
  }
  try {
    if (db) {
      const snap = await getDoc(doc(db, 'interactup_config', 'public_data'));
      if (snap.exists()) return snap.data() as Partial<TeamData>;
    }
  } catch {
    // Fallback to local defaults
  }
  return null;
}

export async function fetchPortalData(user: User): Promise<Partial<TeamData> | null> {
  try {
    const token = await user.getIdToken();
    const res = await fetch('/api/portal-data', {
      method: 'GET',
      headers: { Authorization: `Bearer ${token}` },
      cache: 'no-store',
    });
    if (res.ok) {
      const json = await res.json();
      if (json && json.ok && json.data) return json.data;
    }
  } catch {
    // Fallback to Firestore
  }
  try {
    if (db) {
      const snap = await getDoc(doc(db, 'interactup_config', 'team_data'));
      if (snap.exists()) return snap.data() as Partial<TeamData>;
    }
  } catch {
    // Ignore
  }
  return null;
}

export async function saveTeamDataToBackend(user: User | null, data: TeamData): Promise<boolean> {
  try {
    localStorage.setItem('interactup_team_portal_data', JSON.stringify(data));
  } catch {
    // Ignore storage quota issues
  }

  if (user) {
    try {
      const token = await user.getIdToken();
      const res = await fetch('/api/admin-save', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });
      if (res.ok) return true;
    } catch {
      // Fallback to Firestore
    }

    try {
      if (db) {
        await setDoc(doc(db, 'interactup_config', 'team_data'), data, { merge: true });
        return true;
      }
    } catch {
      return false;
    }
  }
  return false;
}

export async function sendMemberAction(
  user: User,
  payload: Record<string, unknown>
): Promise<{ ok: boolean; error?: string }> {
  try {
    const token = await user.getIdToken();
    const res = await fetch('/api/member-action', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });
    if (res.ok) return { ok: true };
    const text = await res.text();
    return { ok: false, error: text || 'Action failed' };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Network error' };
  }
}

export async function setMemberPasswordAdmin(
  user: User,
  email: string,
  password: string
): Promise<{ ok: boolean; error?: string }> {
  try {
    const token = await user.getIdToken();
    const res = await fetch('/api/admin-set-member-password', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ email, password }),
    });
    const json = await res.json().catch(() => ({}));
    if (res.ok && json.ok !== false) return { ok: true };
    return { ok: false, error: json.error || 'Failed to update password' };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Network error' };
  }
}

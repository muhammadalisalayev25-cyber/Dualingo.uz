import { doc, getDoc, setDoc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { UserState } from '../types/duo';

const PROFILE_HANDLE_REGEX = /^@[a-zA-Z0-9_.\-]+$/;

function sanitizeName(raw: string): string {
  const trimmed = raw.trim().slice(0, 60);
  return trimmed.length > 0 ? trimmed : 'O‘quvchi';
}

function sanitizeHandle(raw: string): string {
  const cleaned = raw.trim().replace(/\s+/g, '_').replace(/[^@a-zA-Z0-9_.\-]/g, '');
  const withAt = cleaned.startsWith('@') ? cleaned : `@${cleaned}`;
  const bounded = withAt.slice(0, 40);
  if (bounded.length >= 2 && PROFILE_HANDLE_REGEX.test(bounded)) {
    return bounded;
  }
  return '@duolingo_uz';
}

function sanitizeStringList(list: string[], maxLen: number): string[] {
  return Array.from(
    new Set(
      list
        .filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
        .map((item) => item.trim().slice(0, 80))
    )
  ).slice(0, maxLen);
}

function clamp(num: number, min: number, max: number): number {
  if (!Number.isFinite(num)) return min;
  return Math.max(min, Math.min(max, Math.round(num)));
}

function toFirestorePayload(uid: string, state: UserState) {
  return {
    ownerId: uid,
    profileName: sanitizeName(state.profileName),
    profileHandle: sanitizeHandle(state.profileHandle),
    uiLanguage: state.uiLanguage === 'en' ? 'en' : 'uz',
    activeCourse: state.activeCourse === 'en' ? 'en' : 'uz',
    xp: clamp(state.xp, 0, 10000000),
    todayXp: clamp(state.todayXp, 0, 100000),
    todayLessons: clamp(state.todayLessons, 0, 10000),
    todayPerfectLessons: clamp(state.todayPerfectLessons, 0, 10000),
    streak: clamp(state.streak, 0, 36500),
    streakFrozen: Boolean(state.streakFrozen),
    gems: clamp(state.gems, 0, 10000000),
    hearts: clamp(state.hearts, 0, 5),
    maxHearts: 5,
    doubleXpLessons: clamp(state.doubleXpLessons, 0, 1000),
    soundEnabled: Boolean(state.soundEnabled),
    completedNodeIds: sanitizeStringList(state.completedNodeIds, 200),
    claimedChestIds: sanitizeStringList(state.claimedChestIds, 100),
    claimedQuestIds: sanitizeStringList(state.claimedQuestIds, 50),
    lastStudyDate: (state.lastStudyDate || '').slice(0, 10),
    section2UzUnlocked: Boolean(state.section2Unlocked.uz),
    section2EnUnlocked: Boolean(state.section2Unlocked.en),
  };
}

export async function loadUserProgress(uid: string, todayKey: string): Promise<UserState | null> {
  const path = `users/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'users', uid));
    if (!snap.exists()) return null;
    const d = snap.data();
    const isSameDay = d.lastStudyDate === todayKey;

    return {
      uiLanguage: d.uiLanguage === 'en' ? 'en' : 'uz',
      activeCourse: d.activeCourse === 'en' ? 'en' : 'uz',
      profileName: typeof d.profileName === 'string' ? d.profileName : 'O‘quvchi',
      profileHandle: typeof d.profileHandle === 'string' ? d.profileHandle : '@duolingo_uz',
      xp: typeof d.xp === 'number' ? d.xp : 0,
      todayXp: isSameDay && typeof d.todayXp === 'number' ? d.todayXp : 0,
      todayLessons: isSameDay && typeof d.todayLessons === 'number' ? d.todayLessons : 0,
      todayPerfectLessons:
        isSameDay && typeof d.todayPerfectLessons === 'number' ? d.todayPerfectLessons : 0,
      streak: typeof d.streak === 'number' ? d.streak : 0,
      streakFrozen: Boolean(d.streakFrozen),
      gems: typeof d.gems === 'number' ? d.gems : 500,
      hearts: typeof d.hearts === 'number' ? clamp(d.hearts, 0, 5) : 5,
      maxHearts: 5,
      doubleXpLessons: typeof d.doubleXpLessons === 'number' ? d.doubleXpLessons : 0,
      soundEnabled: typeof d.soundEnabled === 'boolean' ? d.soundEnabled : true,
      completedNodeIds: Array.isArray(d.completedNodeIds) ? d.completedNodeIds : [],
      claimedChestIds: Array.isArray(d.claimedChestIds) ? d.claimedChestIds : [],
      claimedQuestIds:
        isSameDay && Array.isArray(d.claimedQuestIds) ? d.claimedQuestIds : [],
      lastStudyDate: typeof d.lastStudyDate === 'string' ? d.lastStudyDate : '',
      section2Unlocked: {
        uz: Boolean(d.section2UzUnlocked),
        en: Boolean(d.section2EnUnlocked),
      },
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function createUserProgress(uid: string, state: UserState): Promise<void> {
  const path = `users/${uid}`;
  try {
    await setDoc(doc(db, 'users', uid), {
      ...toFirestorePayload(uid, state),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function saveUserProgress(uid: string, state: UserState): Promise<void> {
  const path = `users/${uid}`;
  try {
    await updateDoc(doc(db, 'users', uid), {
      ...toFirestorePayload(uid, state),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

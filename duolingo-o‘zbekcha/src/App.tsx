import React, { useState, useEffect, useRef } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { onAuthStateChanged, signOut, User as FirebaseUser } from 'firebase/auth';
import { auth } from './firebase';
import {
  createUserProgress,
  loadUserProgress,
  saveUserProgress,
} from './services/userProgressService';
import { CourseId, CourseUnit, LessonNode, NavTab, UiLanguage, UserState } from './types/duo';
import { COURSES, DAILY_QUESTS } from './data/courses';
import { UI_STRINGS } from './data/translations';
import { Sidebar } from './components/Sidebar';
import { RightPanel } from './components/RightPanel';
import { LearnPath } from './components/LearnPath';
import { LessonRunner } from './components/LessonRunner';
import { GuidebookModal } from './components/GuidebookModal';
import { SoundsView } from './components/SoundsView';
import { AuthModal } from './components/AuthModal';
import {
  LeaderboardView,
  QuestsView,
  ShopView,
  ProfileView,
} from './components/SecondaryViews';
import { ChestSvg, DuoOwlMascot } from './components/DuoIcons';
import { playChestSound, playCorrectSound } from './utils/audio';

const STORAGE_KEY = 'duolingo_uzbek_state_v1';

const getTodayKey = () => new Date().toISOString().slice(0, 10);

const createDefaultState = (): UserState => ({
  uiLanguage: 'uz',
  activeCourse: 'uz',
  profileName: 'O‘quvchi',
  profileHandle: '@duolingo_uz',
  xp: 0,
  todayXp: 0,
  todayLessons: 0,
  todayPerfectLessons: 0,
  streak: 0,
  streakFrozen: false,
  gems: 500,
  hearts: 5,
  maxHearts: 5,
  doubleXpLessons: 0,
  soundEnabled: true,
  completedNodeIds: [],
  claimedChestIds: [],
  claimedQuestIds: [],
  lastStudyDate: '',
  section2Unlocked: { uz: false, en: false },
});

function loadInitialState(): UserState {
  if (typeof window === 'undefined') return createDefaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw) as Partial<UserState>;
    const today = getTodayKey();
    const base = createDefaultState();
    const isSameDay = parsed.lastStudyDate === today;
    return {
      ...base,
      ...parsed,
      todayXp: isSameDay ? parsed.todayXp ?? 0 : 0,
      todayLessons: isSameDay ? parsed.todayLessons ?? 0 : 0,
      todayPerfectLessons: isSameDay ? parsed.todayPerfectLessons ?? 0 : 0,
      claimedQuestIds: isSameDay ? parsed.claimedQuestIds ?? [] : [],
      section2Unlocked: {
        uz: parsed.section2Unlocked?.uz ?? false,
        en: parsed.section2Unlocked?.en ?? false,
      },
    };
  } catch {
    return createDefaultState();
  }
}

export default function App() {
  const [user, setUser] = useState<UserState>(loadInitialState);
  const [authUser, setAuthUser] = useState<FirebaseUser | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [cloudReadyUid, setCloudReadyUid] = useState<string | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'signup' | 'signin' | null>(null);

  const [activeTab, setActiveTab] = useState<NavTab>('learn');
  const [activeLesson, setActiveLesson] = useState<{ node: LessonNode; unit: CourseUnit } | null>(null);
  const [guidebookUnit, setGuidebookUnit] = useState<CourseUnit | null>(null);
  const [chestModal, setChestModal] = useState<{ gems: number } | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const userRef = useRef<UserState>(user);
  userRef.current = user;
  const skipNextSaveRef = useRef(false);

  const strings = UI_STRINGS[user.uiLanguage];
  const course = COURSES[user.activeCourse];

  // Persist locally as instant cache / guest storage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } catch {
      // Ignore storage quota issues
    }
  }, [user]);

  useEffect(() => {
    document.documentElement.lang = user.uiLanguage;
  }, [user.uiLanguage]);

  // Subscribe to Firebase Auth and hydrate cloud account data
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      setAuthUser(fbUser);
      setAuthReady(true);

      if (!fbUser) {
        setCloudReadyUid(null);
        return;
      }

      try {
        setIsSyncing(true);
        const existing = await loadUserProgress(fbUser.uid, getTodayKey());
        if (existing) {
          skipNextSaveRef.current = true;
          setUser(existing);
        } else {
          // First sign-up: migrate current guest progress + Google display name into Firestore
          const derivedHandle = `@${(fbUser.email?.split('@')[0] || fbUser.uid.slice(0, 8))
            .replace(/[^a-zA-Z0-9_.\-]/g, '_')
            .slice(0, 30)}`;
          const initialProfile: UserState = {
            ...userRef.current,
            profileName:
              (fbUser.displayName && fbUser.displayName.trim().slice(0, 60)) ||
              userRef.current.profileName ||
              'O‘quvchi',
            profileHandle: derivedHandle.length >= 2 ? derivedHandle : '@duolingo_uz',
          };
          skipNextSaveRef.current = true;
          setUser(initialProfile);
          await createUserProgress(fbUser.uid, initialProfile);
        }
        setCloudReadyUid(fbUser.uid);
      } catch (err) {
        console.error('Failed to sync account from Firestore:', err);
      } finally {
        setIsSyncing(false);
      }
    });
    return unsubscribe;
  }, []);

  // Debounced cloud sync whenever authenticated user state changes
  useEffect(() => {
    if (!authReady || !authUser || cloudReadyUid !== authUser.uid) return;
    if (skipNextSaveRef.current) {
      skipNextSaveRef.current = false;
      return;
    }

    const uid = authUser.uid;
    const timer = setTimeout(async () => {
      try {
        setIsSyncing(true);
        await saveUserProgress(uid, user);
      } catch (err) {
        console.error('Cloud save failed:', err);
      } finally {
        setIsSyncing(false);
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [user, authReady, authUser, cloudReadyUid]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((curr) => (curr === msg ? null : curr)), 2600);
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      setCloudReadyUid(null);
      showToast(strings.auth.signedOutToast);
    } catch (err) {
      console.error('Sign out error:', err);
    }
  };

  const handleChangeUiLanguage = (lang: UiLanguage) => {
    setUser((prev) => ({ ...prev, uiLanguage: lang }));
  };

  const handleSelectCourse = (courseId: CourseId) => {
    setUser((prev) => ({ ...prev, activeCourse: courseId }));
    setActiveTab('learn');
  };

  const handleToggleSound = () => {
    setUser((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }));
  };

  const handleRefillHearts = (): boolean => {
    const cost = 100;
    if (user.hearts >= user.maxHearts) return false;
    if (user.gems < cost) {
      showToast(strings.shop.notEnoughGems);
      return false;
    }
    playCorrectSound(user.soundEnabled);
    setUser((prev) => ({
      ...prev,
      gems: prev.gems - cost,
      hearts: prev.maxHearts,
    }));
    showToast(strings.shop.purchasedToast);
    return true;
  };

  const handleBuyStreakFreeze = () => {
    const cost = 200;
    if (user.streakFrozen || user.gems < cost) {
      showToast(strings.shop.notEnoughGems);
      return;
    }
    playCorrectSound(user.soundEnabled);
    setUser((prev) => ({
      ...prev,
      gems: prev.gems - cost,
      streakFrozen: true,
    }));
    showToast(strings.shop.purchasedToast);
  };

  const handleBuyDoubleXp = () => {
    const cost = 150;
    if (user.gems < cost) {
      showToast(strings.shop.notEnoughGems);
      return;
    }
    playCorrectSound(user.soundEnabled);
    setUser((prev) => ({
      ...prev,
      gems: prev.gems - cost,
      doubleXpLessons: prev.doubleXpLessons + 2,
    }));
    showToast(strings.shop.purchasedToast);
  };

  const handleClaimQuest = (questId: string) => {
    const quest = DAILY_QUESTS.find((q) => q.id === questId);
    if (!quest || user.claimedQuestIds.includes(questId)) return;
    playChestSound(user.soundEnabled);
    setUser((prev) => ({
      ...prev,
      gems: prev.gems + quest.gemReward,
      claimedQuestIds: [...prev.claimedQuestIds, questId],
    }));
    setChestModal({ gems: quest.gemReward });
  };

  const handleOpenChest = (node: LessonNode) => {
    if (user.claimedChestIds.includes(node.id)) return;
    const reward = node.gemReward || 40;
    playChestSound(user.soundEnabled);
    setUser((prev) => ({
      ...prev,
      gems: prev.gems + reward,
      claimedChestIds: [...prev.claimedChestIds, node.id],
    }));
    setChestModal({ gems: reward });
  };

  const handleCompleteLesson = (result: {
    xpEarned: number;
    accuracy: number;
    gemsEarned: number;
    isPerfect: boolean;
  }) => {
    if (!activeLesson) return;
    const nodeId = activeLesson.node.id;
    const today = getTodayKey();

    setUser((prev) => {
      const alreadyDone = prev.completedNodeIds.includes(nodeId);
      const nextStreak = prev.lastStudyDate === today ? Math.max(prev.streak, 1) : prev.streak + 1;
      return {
        ...prev,
        xp: prev.xp + result.xpEarned,
        todayXp: prev.todayXp + result.xpEarned,
        todayLessons: prev.todayLessons + 1,
        todayPerfectLessons: prev.todayPerfectLessons + (result.isPerfect ? 1 : 0),
        streak: nextStreak,
        gems: prev.gems + result.gemsEarned,
        doubleXpLessons: Math.max(0, prev.doubleXpLessons - 1),
        lastStudyDate: today,
        completedNodeIds: alreadyDone ? prev.completedNodeIds : [...prev.completedNodeIds, nodeId],
      };
    });
    setActiveLesson(null);
  };

  const handleJumpSection2 = () => {
    if (user.section2Unlocked[course.id]) return;
    playCorrectSound(user.soundEnabled);
    setUser((prev) => ({
      ...prev,
      section2Unlocked: {
        ...prev.section2Unlocked,
        [course.id]: true,
      },
    }));
    showToast(`${strings.path.jumpSuccessTitle} ${strings.path.jumpSuccessDesc}`);
  };

  const handleConfirmReset = () => {
    const fresh = createDefaultState();
    fresh.uiLanguage = user.uiLanguage;
    fresh.activeCourse = user.activeCourse;
    fresh.profileName = user.profileName;
    fresh.profileHandle = user.profileHandle;
    setUser(fresh);
    setShowResetConfirm(false);
    setActiveTab('learn');
  };

  const authSummary = authUser
    ? {
        uid: authUser.uid,
        email: authUser.email,
        photoURL: authUser.photoURL,
      }
    : null;

  return (
    <div className="min-h-[100dvh] bg-white text-[#3C3C3C] flex overflow-x-clip">
      <Sidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        strings={strings}
        uiLanguage={user.uiLanguage}
        onChangeUiLanguage={handleChangeUiLanguage}
        soundEnabled={user.soundEnabled}
        onToggleSound={handleToggleSound}
        onRequestReset={() => setShowResetConfirm(true)}
      />

      <main className="flex-1 min-w-0">
        {activeTab === 'learn' && (
          <LearnPath
            course={course}
            user={user}
            strings={strings}
            uiLanguage={user.uiLanguage}
            authUser={authSummary}
            onStartLesson={(node, unit) => setActiveLesson({ node, unit })}
            onOpenChest={handleOpenChest}
            onOpenGuidebook={(unit) => setGuidebookUnit(unit)}
            onJumpSection2={handleJumpSection2}
            onSelectCourse={handleSelectCourse}
            onOpenAuth={(mode) => setAuthModalMode(mode)}
            onOpenProfile={() => setActiveTab('profile')}
          />
        )}

        {activeTab === 'sounds' && (
          <SoundsView
            course={course}
            strings={strings}
            uiLanguage={user.uiLanguage}
            soundEnabled={user.soundEnabled}
          />
        )}

        {activeTab === 'leaderboard' && (
          <LeaderboardView
            user={user}
            strings={strings}
            onGoLearn={() => setActiveTab('learn')}
          />
        )}

        {activeTab === 'quests' && (
          <QuestsView
            user={user}
            strings={strings}
            uiLanguage={user.uiLanguage}
            onClaimQuest={handleClaimQuest}
          />
        )}

        {activeTab === 'shop' && (
          <ShopView
            user={user}
            strings={strings}
            onBuyHeartRefill={handleRefillHearts}
            onBuyStreakFreeze={handleBuyStreakFreeze}
            onBuyDoubleXp={handleBuyDoubleXp}
          />
        )}

        {activeTab === 'profile' && (
          <ProfileView
            user={user}
            strings={strings}
            uiLanguage={user.uiLanguage}
            authUser={authSummary}
            isSyncing={isSyncing}
            onUpdateProfile={(name, handle) =>
              setUser((prev) => ({ ...prev, profileName: name, profileHandle: handle }))
            }
            onChangeUiLanguage={handleChangeUiLanguage}
            onSelectCourse={handleSelectCourse}
            onRequestReset={() => setShowResetConfirm(true)}
            onSelectTab={setActiveTab}
            onOpenAuth={(mode) => setAuthModalMode(mode)}
            onSignOut={handleSignOut}
          />
        )}
      </main>

      <RightPanel
        user={user}
        strings={strings}
        uiLanguage={user.uiLanguage}
        authUser={authSummary}
        isSyncing={isSyncing}
        onSelectCourse={handleSelectCourse}
        onSelectTab={setActiveTab}
        onClaimQuest={handleClaimQuest}
        onRefillHearts={handleRefillHearts}
        onOpenAuth={(mode) => setAuthModalMode(mode)}
      />

      {/* Google Account Creation / Sign-In Modal */}
      {authModalMode && (
        <AuthModal
          mode={authModalMode}
          strings={strings}
          onSuccess={() => {
            setAuthModalMode(null);
            showToast(strings.auth.signedInToast);
          }}
          onClose={() => setAuthModalMode(null)}
        />
      )}

      {/* Interactive Lesson Runner */}
      {activeLesson && (
        <LessonRunner
          node={activeLesson.node}
          unit={activeLesson.unit}
          strings={strings}
          uiLanguage={user.uiLanguage}
          hearts={user.hearts}
          maxHearts={user.maxHearts}
          gems={user.gems}
          streak={user.streak}
          doubleXpLessons={user.doubleXpLessons}
          soundEnabled={user.soundEnabled}
          onLoseHeart={() =>
            setUser((prev) => ({ ...prev, hearts: Math.max(0, prev.hearts - 1) }))
          }
          onRefillHearts={handleRefillHearts}
          onComplete={handleCompleteLesson}
          onClose={() => setActiveLesson(null)}
        />
      )}

      {/* Guidebook Modal */}
      {guidebookUnit && (
        <GuidebookModal
          unit={guidebookUnit}
          strings={strings}
          uiLanguage={user.uiLanguage}
          onClose={() => setGuidebookUnit(null)}
        />
      )}

      {/* Chest Reward Modal */}
      {chestModal && (
        <div
          className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4"
          onClick={() => setChestModal(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-sm w-full p-7 text-center animate-duo-pop shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <ChestSvg opened className="w-24 h-20 mx-auto mb-4" />
            <h2 className="font-display font-black text-[24px] text-[#E7A601] mb-1">
              {strings.path.chestRewardTitle}
            </h2>
            <p className="text-[15px] text-[#4B4B4B] mb-6">
              {strings.path.chestRewardDesc(chestModal.gems)}
            </p>
            <button
              onClick={() => setChestModal(null)}
              className="w-full duo-btn-gold py-3 rounded-2xl font-extrabold text-sm uppercase tracking-wider cursor-pointer"
            >
              {strings.lesson.continue}
            </button>
          </div>
        </div>
      )}

      {/* Reset Progress Confirm Modal */}
      {showResetConfirm && (
        <div
          className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4"
          onClick={() => setShowResetConfirm(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-sm w-full p-7 text-center animate-duo-pop shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <DuoOwlMascot mood="sad" className="w-24 h-24 mx-auto mb-3" />
            <h2 className="font-display font-black text-[22px] text-[#3C3C3C] mb-2">
              {strings.profile.resetConfirmTitle}
            </h2>
            <p className="text-sm text-[#777777] mb-6">{strings.profile.resetConfirmDesc}</p>
            <div className="flex flex-col gap-2.5">
              <button
                onClick={handleConfirmReset}
                className="w-full duo-btn-red py-3 rounded-2xl font-extrabold text-sm uppercase tracking-wider cursor-pointer"
              >
                {strings.profile.resetBtn}
              </button>
              <button
                onClick={() => setShowResetConfirm(false)}
                className="w-full duo-btn-outline py-3 rounded-2xl font-extrabold text-sm uppercase tracking-wider cursor-pointer"
              >
                {strings.profile.cancel}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Subtle Toast Notification */}
      {toast && (
        <div className="fixed bottom-[calc(4.75rem+env(safe-area-inset-bottom))] md:bottom-6 left-1/2 -translate-x-1/2 bg-[#3C3C3C] text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2.5 z-[60] animate-duo-pop max-w-[92vw]">
          <CheckCircle2 className="w-5 h-5 text-[#58CC02] shrink-0" />
          <span className="font-display font-bold text-sm leading-snug">{toast}</span>
        </div>
      )}
    </div>
  );
}

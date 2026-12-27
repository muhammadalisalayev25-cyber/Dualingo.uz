import React, { useState, useRef, useEffect } from 'react';
import { Check } from 'lucide-react';
import { CourseId, NavTab, UiLanguage, UserState } from '../types/duo';
import { COURSES, DAILY_QUESTS } from '../data/courses';
import { UiStrings } from '../data/translations';
import {
  CourseFlag,
  StreakFlameIcon,
  GemIcon,
  HeartIcon,
  ShieldLockIcon,
  ChestSvg,
} from './DuoIcons';

interface RightPanelProps {
  user: UserState;
  strings: UiStrings;
  uiLanguage: UiLanguage;
  authUser: { uid: string; email: string | null; photoURL: string | null } | null;
  isSyncing: boolean;
  onSelectCourse: (courseId: CourseId) => void;
  onSelectTab: (tab: NavTab) => void;
  onClaimQuest: (questId: string) => void;
  onRefillHearts: () => void;
  onOpenAuth: (mode: 'signup' | 'signin') => void;
}

type OpenPopover = 'courses' | 'streak' | 'gems' | 'hearts' | null;

export const RightPanel: React.FC<RightPanelProps> = ({
  user,
  strings,
  uiLanguage,
  authUser,
  isSyncing,
  onSelectCourse,
  onSelectTab,
  onClaimQuest,
  onRefillHearts,
  onOpenAuth,
}) => {
  const [openPopover, setOpenPopover] = useState<OpenPopover>(null);
  const topStatsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (topStatsRef.current && !topStatsRef.current.contains(e.target as Node)) {
        setOpenPopover(null);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const lessonsDone = user.completedNodeIds.length;
  const lessonsRemaining = Math.max(0, 3 - lessonsDone);
  const firstQuest = DAILY_QUESTS[0];
  const questValue =
    firstQuest.metric === 'xp'
      ? Math.min(user.todayXp, firstQuest.target)
      : firstQuest.metric === 'lessons'
        ? Math.min(user.todayLessons, firstQuest.target)
        : Math.min(user.todayPerfectLessons, firstQuest.target);
  const questPct = Math.round((questValue / firstQuest.target) * 100);
  const questClaimed = user.claimedQuestIds.includes(firstQuest.id);
  const questComplete = questValue >= firstQuest.target;

  return (
    <aside className="hidden xl:flex flex-col w-[368px] shrink-0 px-6 py-6 gap-6 sticky top-0 h-screen overflow-y-auto">
      {/* Top Stat Controls Row (exact Duolingo placement) */}
      <div className="relative flex items-center justify-between gap-2" ref={topStatsRef}>
        {/* Course Flag Switcher */}
        <button
          onClick={() => setOpenPopover(openPopover === 'courses' ? null : 'courses')}
          className="flex items-center gap-2 px-2.5 py-2 rounded-xl hover:bg-[#F7F7F7] transition-colors cursor-pointer"
          aria-label={strings.topbar.coursesTitle}
        >
          <CourseFlag courseId={user.activeCourse} className="w-8 h-[22px]" />
        </button>

        {/* Streak */}
        <button
          onClick={() => setOpenPopover(openPopover === 'streak' ? null : 'streak')}
          className="flex items-center gap-1.5 px-2.5 py-2 rounded-xl hover:bg-[#F7F7F7] transition-colors cursor-pointer font-display font-extrabold text-[15px] tabular-nums"
        >
          <StreakFlameIcon active={user.streak > 0} className="w-6 h-6" />
          <span className={user.streak > 0 ? 'text-[#FF9600]' : 'text-[#AFAFAF]'}>{user.streak}</span>
        </button>

        {/* Gems */}
        <button
          onClick={() => setOpenPopover(openPopover === 'gems' ? null : 'gems')}
          className="flex items-center gap-1.5 px-2.5 py-2 rounded-xl hover:bg-[#F7F7F7] transition-colors cursor-pointer font-display font-extrabold text-[15px] text-[#1CB0F6] tabular-nums"
        >
          <GemIcon className="w-6 h-6" />
          <span>{user.gems}</span>
        </button>

        {/* Hearts */}
        <button
          onClick={() => setOpenPopover(openPopover === 'hearts' ? null : 'hearts')}
          className="flex items-center gap-1.5 px-2.5 py-2 rounded-xl hover:bg-[#F7F7F7] transition-colors cursor-pointer font-display font-extrabold text-[15px] text-[#FF4B4B] tabular-nums"
        >
          <HeartIcon filled={user.hearts > 0} className="w-6 h-6" />
          <span>{user.hearts}</span>
        </button>

        {/* Popovers */}
        {openPopover === 'courses' && (
          <div className="absolute left-0 top-full mt-2 w-72 bg-white border-2 border-[#E5E5E5] rounded-2xl shadow-[0_8px_24px_rgba(0,0,0,0.08)] p-3 z-50 animate-duo-pop">
            <div className="px-2 pb-2 text-xs font-extrabold uppercase tracking-wider text-[#AFAFAF]">
              {strings.topbar.coursesTitle}
            </div>
            {(['uz', 'en'] as CourseId[]).map((cid) => {
              const c = COURSES[cid];
              const active = user.activeCourse === cid;
              return (
                <button
                  key={cid}
                  onClick={() => {
                    onSelectCourse(cid);
                    setOpenPopover(null);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-3 rounded-xl transition-colors cursor-pointer border-2 mb-1 last:mb-0 ${
                    active
                      ? 'bg-[#DDF4FF] border-[#84D8FF]'
                      : 'border-transparent hover:bg-[#F7F7F7]'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <CourseFlag courseId={cid} className="w-9 h-6" />
                    <span className="text-left">
                      <span className="block font-display font-extrabold text-[15px] text-[#3C3C3C]">
                        {c.name[uiLanguage]}
                      </span>
                      <span className="block text-xs text-[#777777]">
                        {cid === 'uz' ? 'Learn Uzbek' : 'O‘zbek tilida'}
                      </span>
                    </span>
                  </span>
                  {active && <Check className="w-5 h-5 text-[#1CB0F6]" strokeWidth={3} />}
                </button>
              );
            })}
          </div>
        )}

        {openPopover === 'streak' && (
          <div className="absolute right-0 top-full mt-2 w-72 bg-white border-2 border-[#E5E5E5] rounded-2xl shadow-[0_8px_24px_rgba(0,0,0,0.08)] p-4 z-50 animate-duo-pop">
            <div className="flex items-center gap-3 mb-2">
              <StreakFlameIcon active={user.streak > 0} className="w-9 h-9" />
              <div>
                <h3 className="font-display font-extrabold text-base text-[#3C3C3C]">
                  {user.streak} — {strings.topbar.streakTitle}
                </h3>
                {user.streakFrozen && (
                  <p className="text-xs font-bold text-[#1CB0F6]">{strings.topbar.streakFrozenBadge}</p>
                )}
              </div>
            </div>
            <p className="text-sm text-[#777777] leading-snug">{strings.topbar.streakDesc}</p>
          </div>
        )}

        {openPopover === 'gems' && (
          <div className="absolute right-0 top-full mt-2 w-72 bg-white border-2 border-[#E5E5E5] rounded-2xl shadow-[0_8px_24px_rgba(0,0,0,0.08)] p-4 z-50 animate-duo-pop">
            <div className="flex items-center gap-3 mb-2">
              <GemIcon className="w-9 h-9" />
              <h3 className="font-display font-extrabold text-base text-[#3C3C3C] tabular-nums">
                {user.gems} {strings.topbar.gemsTitle}
              </h3>
            </div>
            <p className="text-sm text-[#777777] leading-snug mb-3">{strings.topbar.gemsDesc}</p>
            <button
              onClick={() => {
                setOpenPopover(null);
                onSelectTab('shop');
              }}
              className="w-full duo-btn-blue py-2.5 rounded-xl font-extrabold text-xs uppercase tracking-wider cursor-pointer"
            >
              {strings.topbar.goToShop}
            </button>
          </div>
        )}

        {openPopover === 'hearts' && (
          <div className="absolute right-0 top-full mt-2 w-72 bg-white border-2 border-[#E5E5E5] rounded-2xl shadow-[0_8px_24px_rgba(0,0,0,0.08)] p-4 z-50 animate-duo-pop">
            <h3 className="font-display font-extrabold text-base text-[#3C3C3C] mb-2">
              {strings.topbar.heartsTitle} ({user.hearts}/{user.maxHearts})
            </h3>
            <div className="flex items-center gap-1.5 mb-2.5">
              {Array.from({ length: user.maxHearts }).map((_, idx) => (
                <HeartIcon key={idx} filled={idx < user.hearts} className="w-7 h-7" />
              ))}
            </div>
            <p className="text-sm text-[#777777] leading-snug mb-3">
              {user.hearts === user.maxHearts ? strings.topbar.heartsFull : strings.topbar.heartsMissing}
            </p>
            {user.hearts < user.maxHearts && (
              <button
                onClick={() => {
                  onRefillHearts();
                  setOpenPopover(null);
                }}
                className="w-full duo-btn-red py-2.5 rounded-xl font-extrabold text-xs uppercase tracking-wider cursor-pointer"
              >
                {strings.topbar.refillHearts} (100)
              </button>
            )}
          </div>
        )}
      </div>

      {/* Card 1: Leaderboards (matches HTML layout) */}
      <div className="border-2 border-[#E5E5E5] rounded-2xl p-5 bg-white">
        <div className="flex items-center justify-between gap-3 mb-3">
          <h2 className="font-display font-extrabold text-[19px] text-[#3C3C3C] leading-tight">
            {lessonsRemaining > 0 ? strings.rightPanel.unlockLeaderboards : strings.leaderboard.leagueName}
          </h2>
          {lessonsRemaining === 0 && (
            <button
              onClick={() => onSelectTab('leaderboard')}
              className="text-xs font-extrabold uppercase tracking-wider text-[#1CB0F6] hover:underline cursor-pointer whitespace-nowrap"
            >
              {strings.rightPanel.viewAll}
            </button>
          )}
        </div>
        <div className="flex items-center gap-4">
          <ShieldLockIcon className="w-12 h-12 shrink-0" />
          <p className="text-[15px] text-[#777777] leading-snug">
            {lessonsRemaining > 0
              ? strings.rightPanel.unlockLeaderboardsDesc(lessonsRemaining)
              : strings.rightPanel.leaderboardsUnlockedDesc}
          </p>
        </div>
      </div>

      {/* Card 2: Daily Quests (matches HTML layout) */}
      <div className="border-2 border-[#E5E5E5] rounded-2xl p-5 bg-white">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-extrabold text-[19px] text-[#3C3C3C]">
            {strings.rightPanel.dailyQuests}
          </h2>
          <button
            onClick={() => onSelectTab('quests')}
            className="text-xs font-extrabold uppercase tracking-wider text-[#1CB0F6] hover:underline cursor-pointer whitespace-nowrap"
          >
            {strings.rightPanel.viewAll}
          </button>
        </div>
        <div className="flex items-center gap-3.5">
          <StreakFlameIcon active className="w-11 h-11 shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="font-display font-extrabold text-[15px] text-[#3C3C3C] mb-1.5">
              {firstQuest.title[uiLanguage]}
            </div>
            <div className="flex items-center gap-2.5">
              <div className="flex-1 h-4 bg-[#E5E5E5] rounded-full overflow-hidden relative">
                <div
                  className="h-full bg-[#FFC800] rounded-full transition-all duration-300"
                  style={{ width: `${questPct}%` }}
                />
                <span className="absolute inset-0 flex items-center justify-center text-[10px] font-extrabold text-[#4B4B4B] tabular-nums">
                  {questValue} / {firstQuest.target}
                </span>
              </div>
              <ChestSvg opened={questClaimed} locked={!questComplete} className="w-8 h-7 shrink-0" />
            </div>
          </div>
        </div>
        {questComplete && !questClaimed && (
          <button
            onClick={() => onClaimQuest(firstQuest.id)}
            className="mt-3 w-full duo-btn-gold py-2 rounded-xl font-extrabold text-xs uppercase tracking-wider cursor-pointer"
          >
            {strings.rightPanel.claim} (+{firstQuest.gemReward})
          </button>
        )}
      </div>

      {/* Card 3: Create Account / Signed-In Profile Card */}
      <div className="border-2 border-[#E5E5E5] rounded-2xl p-5 bg-white">
        {authUser ? (
          <>
            <div className="flex items-center gap-3 mb-4">
              {authUser.photoURL ? (
                <img
                  src={authUser.photoURL}
                  alt={user.profileName}
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 rounded-full object-cover shrink-0 border-2 border-[#E5E5E5]"
                />
              ) : (
                <div className="w-11 h-11 rounded-full bg-[#58CC02] text-white font-display font-black text-lg flex items-center justify-center shrink-0">
                  {(user.profileName || 'O').charAt(0).toUpperCase()}
                </div>
              )}
              <div className="min-w-0">
                <h2 className="font-display font-extrabold text-[16px] text-[#3C3C3C] truncate">
                  {user.profileName}
                </h2>
                <p className="text-xs font-bold text-[#58CC02] truncate">
                  {isSyncing ? strings.auth.syncingLabel : strings.auth.syncedLabel}
                </p>
              </div>
            </div>
            <button
              onClick={() => onSelectTab('profile')}
              className="w-full duo-btn-outline py-2.5 rounded-xl font-extrabold text-[13px] uppercase tracking-wider cursor-pointer whitespace-nowrap"
            >
              {strings.rightPanel.viewProfileBtn}
            </button>
          </>
        ) : (
          <>
            <h2 className="font-display font-extrabold text-[18px] text-[#3C3C3C] leading-snug mb-4">
              {strings.rightPanel.createProfileTitle}
            </h2>
            <div className="flex flex-col gap-2.5">
              <button
                onClick={() => onOpenAuth('signup')}
                className="w-full duo-btn-green py-3 rounded-xl font-extrabold text-[13px] uppercase tracking-wider cursor-pointer whitespace-nowrap"
              >
                {strings.rightPanel.createProfileBtn}
              </button>
              <button
                onClick={() => onOpenAuth('signin')}
                className="w-full duo-btn-outline py-3 rounded-xl font-extrabold text-[13px] uppercase tracking-wider cursor-pointer whitespace-nowrap"
              >
                {strings.rightPanel.signInBtn}
              </button>
            </div>
          </>
        )}
      </div>

      {/* Quiet Footer Links (matches HTML footer) */}
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[12px] font-bold uppercase tracking-wider text-[#AFAFAF] pt-1">
        {strings.rightPanel.footer.map((item) => (
          <span key={item} className="hover:text-[#777777] transition-colors cursor-default">
            {item}
          </span>
        ))}
      </div>
    </aside>
  );
};

import React, { useState } from 'react';
import { Trophy, Check, Globe, RotateCcw, Edit3, Shield, Zap, LogOut } from 'lucide-react';
import { CourseId, NavTab, UiLanguage, UserState } from '../types/duo';
import { COURSES, DAILY_QUESTS, LEADERBOARD_LEARNERS } from '../data/courses';
import { UiStrings } from '../data/translations';
import {
  CourseFlag,
  StreakFlameIcon,
  GemIcon,
  HeartIcon,
  ChestSvg,
  ShieldLockIcon,
} from './DuoIcons';

/* ---------------- LEADERBOARD VIEW ---------------- */
export const LeaderboardView: React.FC<{
  user: UserState;
  strings: UiStrings;
  onGoLearn: () => void;
}> = ({ user, strings, onGoLearn }) => {
  const lessonsRemaining = Math.max(0, 3 - user.completedNodeIds.length);

  const standings = [
    ...LEADERBOARD_LEARNERS.map((l) => ({
      ...l,
      isCurrentUser: false,
    })),
    {
      id: 'current-user',
      name: user.profileName || strings.leaderboard.you,
      handle: user.profileHandle,
      xp: user.xp,
      country: user.activeCourse === 'uz' ? 'UZ' : 'GB',
      color: '#58CC02',
      isCurrentUser: true,
    },
  ].sort((a, b) => b.xp - a.xp);

  return (
    <div className="w-full max-w-[632px] mx-auto px-3 sm:px-4 pb-[calc(6rem+env(safe-area-inset-bottom))] md:pb-14 pt-4 sm:pt-6">
      <div className="text-center mb-6">
        <div className="w-16 h-16 rounded-2xl bg-[#FFF5D3] border-2 border-[#FFC800] flex items-center justify-center mx-auto mb-3">
          <Trophy className="w-9 h-9 text-[#E7A601]" strokeWidth={2.5} />
        </div>
        <h1 className="font-display font-black text-[28px] text-[#3C3C3C]">
          {strings.leaderboard.title}
        </h1>
        <p className="text-[15px] text-[#777777] mt-1">{strings.leaderboard.subtitle}</p>
      </div>

      {lessonsRemaining > 0 && (
        <div className="border-2 border-[#E5E5E5] rounded-2xl p-6 bg-[#F7F7F7] mb-6 flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
          <ShieldLockIcon className="w-14 h-14 shrink-0" />
          <div className="flex-1">
            <h2 className="font-display font-black text-[19px] text-[#3C3C3C] mb-1">
              {strings.leaderboard.lockedTitle}
            </h2>
            <p className="text-sm text-[#777777]">
              {strings.leaderboard.lockedDesc(lessonsRemaining)}
            </p>
          </div>
          <button
            onClick={onGoLearn}
            className="duo-btn-green px-5 py-3 rounded-xl font-extrabold text-xs uppercase tracking-wider cursor-pointer whitespace-nowrap"
          >
            {strings.leaderboard.startLessonBtn}
          </button>
        </div>
      )}

      <div className="border-2 border-[#E5E5E5] rounded-2xl overflow-hidden bg-white divide-y-2 divide-[#F0F0F0]">
        {standings.map((learner, idx) => (
          <div
            key={learner.id}
            className={`px-5 py-3.5 flex items-center gap-4 ${
              learner.isCurrentUser ? 'bg-[#DDF4FF]' : 'bg-white'
            }`}
          >
            <span
              className={`w-7 text-center font-display font-black text-[16px] tabular-nums ${
                idx === 0
                  ? 'text-[#E7A601]'
                  : idx === 1
                    ? 'text-[#777777]'
                    : idx === 2
                      ? 'text-[#CD7900]'
                      : 'text-[#AFAFAF]'
              }`}
            >
              {idx + 1}
            </span>
            <div
              className="w-11 h-11 rounded-full flex items-center justify-center font-display font-black text-white text-base shrink-0"
              style={{ backgroundColor: learner.color }}
            >
              {learner.name.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-display font-extrabold text-[15px] text-[#3C3C3C] truncate">
                {learner.name}
                {learner.isCurrentUser && (
                  <span className="ml-2 text-xs text-[#1CB0F6]">({strings.leaderboard.you})</span>
                )}
              </div>
              <div className="text-xs text-[#777777]">{learner.handle}</div>
            </div>
            <span className="font-display font-extrabold text-[15px] text-[#4B4B4B] tabular-nums">
              {learner.xp} {strings.leaderboard.xpUnit}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ---------------- QUESTS VIEW ---------------- */
export const QuestsView: React.FC<{
  user: UserState;
  strings: UiStrings;
  uiLanguage: UiLanguage;
  onClaimQuest: (questId: string) => void;
}> = ({ user, strings, uiLanguage, onClaimQuest }) => {
  return (
    <div className="w-full max-w-[632px] mx-auto px-3 sm:px-4 pb-[calc(6rem+env(safe-area-inset-bottom))] md:pb-14 pt-4 sm:pt-6">
      <div className="rounded-3xl bg-[#CE82FF] text-white p-6 mb-7 shadow-[0_4px_0_#9069CD]">
        <h1 className="font-display font-black text-[28px] mb-1">{strings.quests.title}</h1>
        <p className="text-[15px] opacity-95">{strings.quests.subtitle}</p>
      </div>

      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display font-black text-[20px] text-[#3C3C3C]">
          {strings.rightPanel.dailyQuests}
        </h2>
        <span className="text-xs font-extrabold uppercase tracking-wider text-[#FF9600]">
          {strings.quests.resetsDaily}
        </span>
      </div>

      <div className="space-y-4">
        {DAILY_QUESTS.map((q) => {
          const val =
            q.metric === 'xp'
              ? Math.min(user.todayXp, q.target)
              : q.metric === 'lessons'
                ? Math.min(user.todayLessons, q.target)
                : Math.min(user.todayPerfectLessons, q.target);
          const pct = Math.round((val / q.target) * 100);
          const done = val >= q.target;
          const claimed = user.claimedQuestIds.includes(q.id);

          return (
            <div
              key={q.id}
              className="border-2 border-[#E5E5E5] rounded-2xl p-4 sm:p-5 bg-white flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4"
            >
              <div className="flex items-center gap-3.5 sm:gap-4 flex-1 min-w-0">
                <ChestSvg opened={claimed} locked={!done} className="w-12 h-10 sm:w-14 sm:h-12 shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="font-display font-extrabold text-[16px] sm:text-[17px] text-[#3C3C3C]">
                      {q.title[uiLanguage]}
                    </h3>
                    <span className="text-xs font-extrabold text-[#1CB0F6] tabular-nums shrink-0">
                      +{q.gemReward}
                    </span>
                  </div>
                  <div className="h-4 bg-[#E5E5E5] rounded-full overflow-hidden relative">
                    <div
                      className="h-full bg-[#FFC800] rounded-full transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                    <span className="absolute inset-0 flex items-center justify-center text-[10px] font-extrabold text-[#4B4B4B] tabular-nums">
                      {val} / {q.target}
                    </span>
                  </div>
                </div>
              </div>
              {done && !claimed && (
                <button
                  onClick={() => onClaimQuest(q.id)}
                  className="w-full sm:w-auto duo-btn-gold px-4 py-2.5 rounded-xl font-extrabold text-xs uppercase tracking-wider cursor-pointer shrink-0 whitespace-nowrap"
                >
                  {strings.rightPanel.claim}
                </button>
              )}
              {claimed && (
                <span className="text-xs font-extrabold text-[#58CC02] shrink-0 self-end sm:self-center">
                  {strings.rightPanel.claimed}
                </span>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-8 border-2 border-[#E5E5E5] rounded-2xl p-5 bg-[#F7F7F7]">
        <h3 className="font-display font-extrabold text-[17px] text-[#3C3C3C] mb-1">
          {strings.quests.bonusTitle}
        </h3>
        <p className="text-sm text-[#777777]">{strings.quests.bonusDesc}</p>
      </div>
    </div>
  );
};

/* ---------------- SHOP VIEW ---------------- */
export const ShopView: React.FC<{
  user: UserState;
  strings: UiStrings;
  onBuyHeartRefill: () => void;
  onBuyStreakFreeze: () => void;
  onBuyDoubleXp: () => void;
}> = ({ user, strings, onBuyHeartRefill, onBuyStreakFreeze, onBuyDoubleXp }) => {
  const heartCost = 100;
  const freezeCost = 200;
  const doubleXpCost = 150;

  return (
    <div className="w-full max-w-[632px] mx-auto px-3 sm:px-4 pb-[calc(6rem+env(safe-area-inset-bottom))] md:pb-14 pt-4 sm:pt-6">
      <div className="flex items-center justify-between gap-4 mb-7">
        <div>
          <h1 className="font-display font-black text-[28px] text-[#3C3C3C]">{strings.shop.title}</h1>
          <p className="text-[15px] text-[#777777] mt-0.5">{strings.shop.subtitle}</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#DDF4FF] border-2 border-[#84D8FF] font-display font-black text-[18px] text-[#1CB0F6] tabular-nums shrink-0">
          <GemIcon className="w-6 h-6" />
          <span>{user.gems}</span>
        </div>
      </div>

      <div className="space-y-4">
        {/* Heart Refill */}
        <div className="border-2 border-[#E5E5E5] rounded-2xl p-5 bg-white flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#FFDFE0] flex items-center justify-center shrink-0">
            <HeartIcon filled className="w-9 h-9" />
          </div>
          <div className="flex-1">
            <h2 className="font-display font-black text-[18px] text-[#3C3C3C]">
              {strings.shop.heartRefillTitle}
            </h2>
            <p className="text-sm text-[#777777] mt-0.5">{strings.shop.heartRefillDesc}</p>
          </div>
          <button
            onClick={onBuyHeartRefill}
            disabled={user.hearts >= user.maxHearts || user.gems < heartCost}
            className="duo-btn-blue px-5 py-3 rounded-xl font-extrabold text-xs uppercase tracking-wider cursor-pointer disabled:opacity-50 whitespace-nowrap shrink-0"
          >
            {user.hearts >= user.maxHearts ? strings.shop.heartFull : strings.shop.buyBtn(heartCost)}
          </button>
        </div>

        {/* Streak Freeze */}
        <div className="border-2 border-[#E5E5E5] rounded-2xl p-5 bg-white flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#DDF4FF] flex items-center justify-center shrink-0">
            <Shield className="w-8 h-8 text-[#1CB0F6]" strokeWidth={2.5} />
          </div>
          <div className="flex-1">
            <h2 className="font-display font-black text-[18px] text-[#3C3C3C]">
              {strings.shop.streakFreezeTitle}
            </h2>
            <p className="text-sm text-[#777777] mt-0.5">{strings.shop.streakFreezeDesc}</p>
          </div>
          <button
            onClick={onBuyStreakFreeze}
            disabled={user.streakFrozen || user.gems < freezeCost}
            className="duo-btn-blue px-5 py-3 rounded-xl font-extrabold text-xs uppercase tracking-wider cursor-pointer disabled:opacity-50 whitespace-nowrap shrink-0"
          >
            {user.streakFrozen ? strings.shop.equipped : strings.shop.buyBtn(freezeCost)}
          </button>
        </div>

        {/* Double XP Boost */}
        <div className="border-2 border-[#E5E5E5] rounded-2xl p-5 bg-white flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#F4E6FF] flex items-center justify-center shrink-0">
            <Zap className="w-8 h-8 text-[#CE82FF]" strokeWidth={2.5} />
          </div>
          <div className="flex-1">
            <h2 className="font-display font-black text-[18px] text-[#3C3C3C]">
              {strings.shop.doubleXpTitle}
            </h2>
            <p className="text-sm text-[#777777] mt-0.5">
              {strings.shop.doubleXpDesc}
              {user.doubleXpLessons > 0 && (
                <span className="ml-2 font-bold text-[#CE82FF]">
                  · {strings.shop.activeLessons(user.doubleXpLessons)}
                </span>
              )}
            </p>
          </div>
          <button
            onClick={onBuyDoubleXp}
            disabled={user.gems < doubleXpCost}
            className="duo-btn-purple px-5 py-3 rounded-xl font-extrabold text-xs uppercase tracking-wider cursor-pointer disabled:opacity-50 whitespace-nowrap shrink-0"
          >
            {strings.shop.buyBtn(doubleXpCost)}
          </button>
        </div>
      </div>
    </div>
  );
};

/* ---------------- PROFILE VIEW ---------------- */
export const ProfileView: React.FC<{
  user: UserState;
  strings: UiStrings;
  uiLanguage: UiLanguage;
  authUser: { uid: string; email: string | null; photoURL: string | null } | null;
  isSyncing: boolean;
  onUpdateProfile: (name: string, handle: string) => void;
  onChangeUiLanguage: (lang: UiLanguage) => void;
  onSelectCourse: (courseId: CourseId) => void;
  onRequestReset: () => void;
  onSelectTab: (tab: NavTab) => void;
  onOpenAuth: (mode: 'signup' | 'signin') => void;
  onSignOut: () => void;
}> = ({
  user,
  strings,
  uiLanguage,
  authUser,
  isSyncing,
  onUpdateProfile,
  onChangeUiLanguage,
  onSelectCourse,
  onRequestReset,
  onOpenAuth,
  onSignOut,
}) => {
  const [editing, setEditing] = useState(false);
  const [draftName, setDraftName] = useState(user.profileName);
  const [draftHandle, setDraftHandle] = useState(user.profileHandle);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile(draftName.trim() || 'O‘quvchi', draftHandle.trim() || '@duolingo_uz');
    setEditing(false);
  };

  return (
    <div className="w-full max-w-[632px] mx-auto px-3 sm:px-4 pb-[calc(6rem+env(safe-area-inset-bottom))] md:pb-14 pt-4 sm:pt-6 space-y-7 sm:space-y-8">
      {/* Guest Sign-Up Banner */}
      {!authUser && (
        <div className="border-2 border-[#84D8FF] bg-[#DDF4FF] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display font-black text-[18px] text-[#1899D6]">
              {strings.auth.accountCardTitle}
            </h2>
            <p className="text-sm text-[#4B4B4B] mt-0.5">{strings.auth.accountCardDesc}</p>
          </div>
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0 w-full sm:w-auto">
            <button
              onClick={() => onOpenAuth('signup')}
              className="flex-1 sm:flex-none duo-btn-green px-5 py-2.5 rounded-xl font-extrabold text-xs uppercase tracking-wider cursor-pointer whitespace-nowrap"
            >
              {strings.rightPanel.createProfileBtn}
            </button>
            <button
              onClick={() => onOpenAuth('signin')}
              className="flex-1 sm:flex-none duo-btn-outline px-4 py-2.5 rounded-xl font-extrabold text-xs uppercase tracking-wider cursor-pointer whitespace-nowrap"
            >
              {strings.rightPanel.signInBtn}
            </button>
          </div>
        </div>
      )}

      {/* Header Identity */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b-2 border-[#E5E5E5]">
        <div className="flex items-center gap-4 min-w-0">
          {authUser?.photoURL ? (
            <img
              src={authUser.photoURL}
              alt={user.profileName}
              referrerPolicy="no-referrer"
              className="w-20 h-20 rounded-full object-cover shrink-0 border-2 border-[#E5E5E5]"
            />
          ) : (
            <div className="w-20 h-20 rounded-full bg-[#58CC02] flex items-center justify-center font-display font-black text-white text-3xl shrink-0">
              {(user.profileName || 'D').charAt(0).toUpperCase()}
            </div>
          )}
          <div className="min-w-0">
            <h1 className="font-display font-black text-[26px] text-[#3C3C3C] leading-tight truncate">
              {user.profileName || 'Duolingo Learner'}
            </h1>
            <p className="text-[15px] font-semibold text-[#777777] truncate">{user.profileHandle}</p>
            <p className="text-xs font-bold mt-1 text-[#58CC02]">
              {authUser
                ? `${authUser.email || ''} · ${isSyncing ? strings.auth.syncingLabel : strings.auth.syncedLabel}`
                : strings.auth.guestBadge}
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2 shrink-0">
          <button
            onClick={() => {
              setDraftName(user.profileName);
              setDraftHandle(user.profileHandle);
              setEditing((v) => !v);
            }}
            className="duo-btn-outline px-4 py-2.5 rounded-xl font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Edit3 className="w-4 h-4" />
            {strings.profile.editProfile}
          </button>
          {authUser && (
            <button
              onClick={onSignOut}
              className="duo-btn-outline px-4 py-2.5 rounded-xl font-extrabold text-xs uppercase tracking-wider text-[#FF4B4B] flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              {strings.auth.signOutBtn}
            </button>
          )}
        </div>
      </div>

      {editing && (
        <form onSubmit={handleSave} className="border-2 border-[#E5E5E5] rounded-2xl p-5 bg-[#F7F7F7] space-y-4">
          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wider text-[#777777] mb-1.5">
              {strings.profile.nameLabel}
            </label>
            <input
              type="text"
              value={draftName}
              onChange={(e) => setDraftName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border-2 border-[#E5E5E5] bg-white font-bold text-[#3C3C3C] focus:outline-none focus:border-[#1CB0F6]"
            />
          </div>
          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wider text-[#777777] mb-1.5">
              {strings.profile.handleLabel}
            </label>
            <input
              type="text"
              value={draftHandle}
              onChange={(e) => setDraftHandle(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border-2 border-[#E5E5E5] bg-white font-bold text-[#3C3C3C] focus:outline-none focus:border-[#1CB0F6]"
            />
          </div>
          <div className="flex items-center gap-3">
            <button
              type="submit"
              className="duo-btn-green px-6 py-2.5 rounded-xl font-extrabold text-xs uppercase tracking-wider cursor-pointer"
            >
              {strings.profile.save}
            </button>
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="px-4 py-2.5 rounded-xl font-extrabold text-xs uppercase tracking-wider text-[#777777] hover:bg-[#E5E5E5]/50 cursor-pointer"
            >
              {strings.profile.cancel}
            </button>
          </div>
        </form>
      )}

      {/* Stats */}
      <section>
        <h2 className="font-display font-black text-[20px] text-[#3C3C3C] mb-3">
          {strings.profile.statsTitle}
        </h2>
        <div className="grid grid-cols-2 gap-3">
          <div className="border-2 border-[#E5E5E5] rounded-2xl p-4 flex items-center gap-3 bg-white">
            <StreakFlameIcon active={user.streak > 0} className="w-8 h-8 shrink-0" />
            <div>
              <div className="font-display font-black text-[20px] text-[#3C3C3C] tabular-nums">
                {user.streak}
              </div>
              <div className="text-xs font-bold text-[#777777]">{strings.profile.dayStreak}</div>
            </div>
          </div>
          <div className="border-2 border-[#E5E5E5] rounded-2xl p-4 flex items-center gap-3 bg-white">
            <Trophy className="w-8 h-8 text-[#FFC800] shrink-0" strokeWidth={2.5} />
            <div>
              <div className="font-display font-black text-[20px] text-[#3C3C3C] tabular-nums">
                {user.xp}
              </div>
              <div className="text-xs font-bold text-[#777777]">{strings.profile.totalXp}</div>
            </div>
          </div>
          <div className="border-2 border-[#E5E5E5] rounded-2xl p-4 flex items-center gap-3 bg-white">
            <GemIcon className="w-8 h-8 shrink-0" />
            <div>
              <div className="font-display font-black text-[20px] text-[#3C3C3C] tabular-nums">
                {user.gems}
              </div>
              <div className="text-xs font-bold text-[#777777]">{strings.profile.gemsLabel}</div>
            </div>
          </div>
          <div className="border-2 border-[#E5E5E5] rounded-2xl p-4 flex items-center gap-3 bg-white">
            <Check className="w-8 h-8 text-[#58CC02] shrink-0" strokeWidth={3} />
            <div>
              <div className="font-display font-black text-[20px] text-[#3C3C3C] tabular-nums">
                {user.completedNodeIds.length}
              </div>
              <div className="text-xs font-bold text-[#777777]">{strings.profile.lessonsDone}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Interface Language Switcher (Uzbek / English) */}
      <section>
        <h2 className="font-display font-black text-[20px] text-[#3C3C3C] mb-3">
          {strings.profile.settingsTitle}
        </h2>
        <div className="border-2 border-[#E5E5E5] rounded-2xl p-5 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Globe className="w-6 h-6 text-[#1CB0F6] mt-0.5 shrink-0" />
            <div>
              <h3 className="font-display font-extrabold text-[16px] text-[#3C3C3C]">
                {strings.profile.uiLanguageLabel}
              </h3>
              <p className="text-sm text-[#777777]">{strings.profile.uiLanguageDesc}</p>
            </div>
          </div>

          <div className="flex items-center gap-1 bg-[#F7F7F7] p-1 rounded-xl shrink-0">
            <button
              onClick={() => onChangeUiLanguage('uz')}
              className={`px-4 py-2 rounded-lg text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                uiLanguage === 'uz'
                  ? 'bg-white text-[#1CB0F6] shadow-sm'
                  : 'text-[#777777] hover:text-[#3C3C3C]'
              }`}
            >
              O‘zbekcha
            </button>
            <button
              onClick={() => onChangeUiLanguage('en')}
              className={`px-4 py-2 rounded-lg text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                uiLanguage === 'en'
                  ? 'bg-white text-[#1CB0F6] shadow-sm'
                  : 'text-[#777777] hover:text-[#3C3C3C]'
              }`}
            >
              English
            </button>
          </div>
        </div>
      </section>

      {/* Courses Switcher */}
      <section>
        <h2 className="font-display font-black text-[20px] text-[#3C3C3C] mb-3">
          {strings.profile.coursesTitle}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {(['uz', 'en'] as CourseId[]).map((cid) => {
            const c = COURSES[cid];
            const active = user.activeCourse === cid;
            return (
              <div
                key={cid}
                className={`border-2 rounded-2xl p-4 flex items-center justify-between gap-3 ${
                  active ? 'bg-[#DDF4FF] border-[#84D8FF]' : 'bg-white border-[#E5E5E5]'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <CourseFlag courseId={cid} className="w-9 h-6" />
                  <div className="min-w-0">
                    <div className="font-display font-extrabold text-[15px] text-[#3C3C3C] truncate">
                      {c.name[uiLanguage]}
                    </div>
                    <div className="text-xs text-[#777777]">
                      {cid === 'uz' ? 'Learn Uzbek' : 'O‘zbek tilida'}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => onSelectCourse(cid)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-extrabold uppercase tracking-wider cursor-pointer shrink-0 ${
                    active
                      ? 'text-[#1CB0F6] bg-white'
                      : 'duo-btn-outline text-[#4B4B4B]'
                  }`}
                >
                  {active ? strings.profile.activeBadge : strings.profile.switchBtn}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Reset Progress */}
      <section className="border-2 border-[#FFDFE0] rounded-2xl p-5 bg-[#FFDFE0]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-display font-extrabold text-[16px] text-[#EA2B2B]">
            {strings.profile.resetTitle}
          </h3>
          <p className="text-sm text-[#777777]">{strings.profile.resetDesc}</p>
        </div>
        <button
          onClick={onRequestReset}
          className="duo-btn-red px-4 py-2.5 rounded-xl font-extrabold text-xs uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer shrink-0 whitespace-nowrap"
        >
          <RotateCcw className="w-4 h-4" />
          {strings.profile.resetBtn}
        </button>
      </section>
    </div>
  );
};

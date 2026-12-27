import React, { useState } from 'react';
import {
  Star,
  Headphones,
  Dumbbell,
  BookOpen,
  Trophy,
  Check,
  ArrowLeft,
  FastForward,
  User,
} from 'lucide-react';
import { CourseData, CourseId, CourseUnit, LessonNode, UiLanguage, UserState } from '../types/duo';
import { UiStrings } from '../data/translations';
import { CourseFlag, ChestSvg, DuoOwlMascot, StreakFlameIcon, GemIcon, HeartIcon } from './DuoIcons';

interface LearnPathProps {
  course: CourseData;
  user: UserState;
  strings: UiStrings;
  uiLanguage: UiLanguage;
  authUser: { uid: string; email: string | null; photoURL: string | null } | null;
  onStartLesson: (node: LessonNode, unit: CourseUnit) => void;
  onOpenChest: (node: LessonNode) => void;
  onOpenGuidebook: (unit: CourseUnit) => void;
  onJumpSection2: () => void;
  onSelectCourse: (courseId: CourseId) => void;
  onOpenAuth: (mode: 'signup' | 'signin') => void;
  onOpenProfile: () => void;
}

export const LearnPath: React.FC<LearnPathProps> = ({
  course,
  user,
  strings,
  uiLanguage,
  authUser,
  onStartLesson,
  onOpenChest,
  onOpenGuidebook,
  onJumpSection2,
  onSelectCourse,
  onOpenAuth,
  onOpenProfile,
}) => {
  const [lockedNoticeId, setLockedNoticeId] = useState<string | null>(null);
  const [mobileCourseOpen, setMobileCourseOpen] = useState(false);

  const firstUnit = course.units[0];
  const allNodesFlat = course.units.flatMap((u) =>
    u.nodes.map((n) => ({ node: n, unit: u }))
  );

  // Determine unlocked/active node: first non-completed playable node (or chest)
  const firstUnfinishedIndex = allNodesFlat.findIndex(({ node }) =>
    node.type === 'chest'
      ? !user.claimedChestIds.includes(node.id)
      : !user.completedNodeIds.includes(node.id)
  );

  const isNodeUnlocked = (globalIndex: number) => {
    if (globalIndex === 0) return true;
    if (firstUnfinishedIndex === -1) return true;
    return globalIndex <= firstUnfinishedIndex;
  };

  const renderNodeIcon = (node: LessonNode, isLocked: boolean, isCompleted: boolean) => {
    if (isCompleted && node.type !== 'chest') {
      return <Check className="w-8 h-8 text-white" strokeWidth={3.5} />;
    }
    const colorClass = isLocked ? 'text-[#AFAFAF]' : 'text-white';
    switch (node.type) {
      case 'radio':
        return <Headphones className={`w-7 h-7 ${colorClass}`} strokeWidth={2.5} />;
      case 'practice':
        return <Dumbbell className={`w-7 h-7 ${colorClass}`} strokeWidth={2.5} />;
      case 'story':
        return <BookOpen className={`w-7 h-7 ${colorClass}`} strokeWidth={2.5} />;
      case 'unit_review':
        return <Trophy className={`w-7 h-7 ${colorClass}`} strokeWidth={2.5} />;
      default:
        return <Star className={`w-8 h-8 ${colorClass} fill-current`} strokeWidth={2} />;
    }
  };

  const handleNodeClick = (
    node: LessonNode,
    unit: CourseUnit,
    globalIndex: number,
    isCompleted: boolean
  ) => {
    const unlocked = isNodeUnlocked(globalIndex);
    if (!unlocked) {
      setLockedNoticeId(node.id);
      setTimeout(() => setLockedNoticeId((curr) => (curr === node.id ? null : curr)), 2200);
      return;
    }
    if (node.type === 'chest') {
      if (!user.claimedChestIds.includes(node.id)) {
        onOpenChest(node);
      }
      return;
    }
    // Allow replaying completed lessons or starting active ones
    onStartLesson(node, unit);
    void isCompleted;
  };

  const section2Unlocked = user.section2Unlocked[course.id];

  return (
    <div className="w-full max-w-[632px] mx-auto px-3 sm:px-4 pb-[calc(6rem+env(safe-area-inset-bottom))] md:pb-16 pt-2 md:pt-5 overflow-x-clip">
      {/* Compact mobile top stat strip (flag + streak + gems + hearts + account) */}
      <div className="xl:hidden flex items-center justify-between gap-1.5 pb-2.5 mb-2 border-b-2 border-[#F0F0F0] relative">
        <button
          onClick={() => setMobileCourseOpen((v) => !v)}
          className="flex items-center gap-1.5 px-2 py-1.5 rounded-xl hover:bg-[#F7F7F7] cursor-pointer min-h-[40px]"
        >
          <CourseFlag courseId={user.activeCourse} className="w-7 h-5" />
          <span className="font-display font-extrabold text-sm text-[#4B4B4B]">
            {course.shortLabel}
          </span>
        </button>

        <div className="flex items-center gap-2.5 sm:gap-3 font-display font-extrabold text-[13px] sm:text-sm tabular-nums">
          <span className="flex items-center gap-1 text-[#FF9600]">
            <StreakFlameIcon active={user.streak > 0} className="w-5 h-5" />
            {user.streak}
          </span>
          <span className="flex items-center gap-1 text-[#1CB0F6]">
            <GemIcon className="w-5 h-5" />
            {user.gems}
          </span>
          <span className="flex items-center gap-1 text-[#FF4B4B]">
            <HeartIcon filled={user.hearts > 0} className="w-5 h-5" />
            {user.hearts}
          </span>
        </div>

        <button
          onClick={() => (authUser ? onOpenProfile() : onOpenAuth('signup'))}
          className="flex items-center justify-center w-9 h-9 rounded-full shrink-0 cursor-pointer border-2 border-[#E5E5E5] bg-[#F7F7F7] overflow-hidden"
          aria-label={authUser ? strings.nav.profile : strings.rightPanel.createProfileBtn}
        >
          {authUser?.photoURL ? (
            <img
              src={authUser.photoURL}
              alt={user.profileName}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          ) : (
            <User className="w-4 h-4 text-[#1CB0F6]" strokeWidth={2.5} />
          )}
        </button>

        {mobileCourseOpen && (
          <div className="absolute left-0 top-full mt-1 w-64 max-w-[calc(100vw-2rem)] bg-white border-2 border-[#E5E5E5] rounded-2xl shadow-lg p-2 z-50 animate-duo-pop">
            {(['uz', 'en'] as CourseId[]).map((cid) => (
              <button
                key={cid}
                onClick={() => {
                  onSelectCourse(cid);
                  setMobileCourseOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left cursor-pointer ${
                  user.activeCourse === cid ? 'bg-[#DDF4FF]' : 'hover:bg-[#F7F7F7]'
                }`}
              >
                <span className="flex items-center gap-2.5 font-display font-extrabold text-sm text-[#3C3C3C]">
                  <CourseFlag courseId={cid} className="w-7 h-5" />
                  {cid === 'uz' ? 'O‘zbek tili (Uzbek)' : 'Ingliz tili (English)'}
                </span>
                {user.activeCourse === cid && <Check className="w-4 h-4 text-[#1CB0F6]" />}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Primary Unit Header (sticky on desktop, natural flow on small phones to keep sticky height minimal) */}
      <div
        className="md:sticky md:top-2 z-20 rounded-2xl px-4 py-3.5 sm:px-5 sm:py-4 text-white flex items-center justify-between gap-3 sm:gap-4 mb-6"
        style={{ backgroundColor: firstUnit.color, boxShadow: `0 4px 0 ${firstUnit.colorDark}` }}
      >
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 font-display font-extrabold text-[11px] sm:text-[13px] tracking-[0.06em] uppercase opacity-90 mb-0.5">
            <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" strokeWidth={3} />
            <span className="truncate">
              {strings.path.section} {firstUnit.sectionNumber}, {strings.path.unit}{' '}
              {firstUnit.unitNumber}
            </span>
          </div>
          <h1 className="font-display font-black text-[17px] sm:text-[22px] leading-snug line-clamp-2 sm:truncate">
            {firstUnit.title[uiLanguage]}
          </h1>
        </div>

        <button
          onClick={() => onOpenGuidebook(firstUnit)}
          className="shrink-0 flex items-center gap-2 p-2.5 sm:px-4 sm:py-2.5 rounded-xl font-display font-extrabold text-[13px] uppercase tracking-wider text-white border-2 border-white/30 bg-white/10 hover:bg-white/20 active:translate-y-0.5 transition-all cursor-pointer whitespace-nowrap min-w-[44px] min-h-[44px] justify-center"
          style={{ boxShadow: '0 3px 0 rgba(0,0,0,0.14)' }}
          aria-label={strings.path.guidebook}
        >
          <BookOpen className="w-5 h-5 sm:w-4 sm:h-4" strokeWidth={2.5} />
          <span className="hidden sm:inline">{strings.path.guidebook}</span>
        </button>
      </div>

      {/* Units Winding Path */}
      {course.units.map((unit, unitIndex) => {
        const unitStartGlobalIdx = course.units
          .slice(0, unitIndex)
          .reduce((acc, u) => acc + u.nodes.length, 0);

        return (
          <section key={unit.id} className="relative">
            {unitIndex > 0 && (
              <div className="flex items-center gap-4 my-10">
                <hr className="flex-1 border-t-2 border-[#E5E5E5]" />
                <div className="flex items-center gap-3">
                  <h2 className="font-display font-extrabold text-[17px] text-[#777777] text-center">
                    {unit.title[uiLanguage]}
                  </h2>
                  <button
                    onClick={() => onOpenGuidebook(unit)}
                    className="p-2 rounded-xl border-2 border-[#E5E5E5] text-[#777777] hover:bg-[#F7F7F7] hover:text-[#3C3C3C] transition-colors cursor-pointer"
                    aria-label={strings.path.guidebook}
                  >
                    <BookOpen className="w-4 h-4" />
                  </button>
                </div>
                <hr className="flex-1 border-t-2 border-[#E5E5E5]" />
              </div>
            )}

            <div className="relative flex flex-col items-center py-2">
              {/* Mascot positioned beside the first unit's winding curve (matches HTML) */}
              <div
                className={`hidden sm:flex flex-col items-center absolute top-[155px] pointer-events-none select-none ${
                  unitIndex % 2 === 0 ? 'right-[8%]' : 'left-[8%]'
                }`}
              >
                <DuoOwlMascot mood={unitIndex === 0 ? 'wave' : 'idle'} className="w-32 h-32" />
              </div>

              {unit.nodes.map((node, localIdx) => {
                const globalIdx = unitStartGlobalIdx + localIdx;
                const isCompleted =
                  node.type === 'chest'
                    ? user.claimedChestIds.includes(node.id)
                    : user.completedNodeIds.includes(node.id);
                const isUnlocked = isNodeUnlocked(globalIdx);
                const isActive = globalIdx === firstUnfinishedIndex;
                const isLocked = !isUnlocked;

                const btnBg = isLocked
                  ? '#E5E5E5'
                  : isCompleted
                    ? '#FFC800'
                    : unit.color;
                const btnShadow = isLocked
                  ? '#CFCFCF'
                  : isCompleted
                    ? '#E7A601'
                    : unit.colorDark;

                return (
                  <div
                    key={node.id}
                    className="relative flex flex-col items-center duo-node-offset"
                    style={{
                      ['--node-offset' as string]: `${node.offsetPx}px`,
                      marginTop: `${node.marginTopPx}px`,
                    }}
                  >
                    {/* Floating Start / Review tooltip */}
                    {isActive && (
                      <div className="absolute -top-12 left-1/2 animate-duo-tooltip z-20 pointer-events-none">
                        <div className="bg-white border-2 border-[#E5E5E5] rounded-xl px-4 py-1.5 shadow-[0_3px_0_#E5E5E5] font-display font-black text-[13px] tracking-[0.06em] uppercase whitespace-nowrap"
                          style={{ color: unit.color }}
                        >
                          {node.type === 'chest'
                            ? strings.rightPanel.claim
                            : strings.path.start}
                        </div>
                        <div className="w-3 h-3 bg-white border-r-2 border-b-2 border-[#E5E5E5] rotate-45 mx-auto -mt-[7px]" />
                      </div>
                    )}

                    {/* Locked feedback bubble */}
                    {lockedNoticeId === node.id && (
                      <div className="absolute -top-14 left-1/2 -translate-x-1/2 bg-[#3C3C3C] text-white text-xs font-bold px-3 py-2 rounded-xl max-w-[210px] text-center z-30 animate-duo-pop shadow-lg">
                        {strings.path.lockedTooltip}
                      </div>
                    )}

                    {node.type === 'chest' ? (
                      <button
                        onClick={() => handleNodeClick(node, unit, globalIdx, isCompleted)}
                        className={`relative p-1 transition-transform cursor-pointer focus:outline-none ${
                          !isLocked && !isCompleted ? 'hover:scale-105 animate-duo-float' : ''
                        }`}
                        aria-label={node.title[uiLanguage]}
                      >
                        <ChestSvg opened={isCompleted} locked={isLocked} className="w-16 h-14" />
                      </button>
                    ) : (
                      <div className="relative flex items-center justify-center">
                        {/* Outer progress ring for active node */}
                        {isActive && (
                          <svg
                            className="absolute -inset-2.5 w-[90px] h-[90px] -rotate-90 pointer-events-none"
                            viewBox="0 0 100 100"
                          >
                            <circle
                              cx="50"
                              cy="50"
                              r="46"
                              fill="none"
                              stroke="#E5E5E5"
                              strokeWidth="7"
                            />
                            <circle
                              cx="50"
                              cy="50"
                              r="46"
                              fill="none"
                              stroke={unit.color}
                              strokeWidth="7"
                              strokeDasharray="289"
                              strokeDashoffset="220"
                              strokeLinecap="round"
                            />
                          </svg>
                        )}

                        <button
                          onClick={() => handleNodeClick(node, unit, globalIdx, isCompleted)}
                          className="relative w-[70px] h-[64px] rounded-[50%] flex items-center justify-center cursor-pointer transition-all duration-100 active:translate-y-1 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#84D8FF]"
                          style={{
                            backgroundColor: btnBg,
                            boxShadow: `0 7px 0 ${btnShadow}`,
                          }}
                          title={node.title[uiLanguage]}
                          aria-label={`${node.title[uiLanguage]} — ${strings.path.nodeTypes[node.type]}`}
                        >
                          <span className="sr-only">{node.title[uiLanguage]}</span>
                          {renderNodeIcon(node, isLocked, isCompleted)}
                        </button>
                      </div>
                    )}

                    <span className="mt-3 text-[12px] font-bold text-[#777777] text-center max-w-[140px] leading-tight">
                      {node.title[uiLanguage]}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}

      {/* Up Next — Section 2 card (matching attached Duolingo HTML!) */}
      <div className="mt-12 border-2 border-[#E5E5E5] rounded-2xl p-6 bg-[#F7F7F7] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
        <div>
          <p className="font-display font-extrabold text-[13px] uppercase tracking-[0.06em] text-[#AFAFAF] mb-1">
            {strings.path.upNext}
          </p>
          <div className="flex items-center gap-2 mb-1.5">
            <FastForward className="w-5 h-5 text-[#1CB0F6]" strokeWidth={2.5} />
            <h2 className="font-display font-black text-[22px] text-[#3C3C3C]">
              {course.nextSectionTitle[uiLanguage]} · {course.nextSectionUnit[uiLanguage]}
            </h2>
          </div>
          <p className="text-[15px] text-[#777777] leading-snug max-w-md">
            {course.nextSectionDesc[uiLanguage]}
          </p>
        </div>

        <button
          onClick={onJumpSection2}
          className={`shrink-0 px-5 py-3 rounded-xl font-extrabold text-[13px] uppercase tracking-wider cursor-pointer whitespace-nowrap ${
            section2Unlocked ? 'duo-btn-green' : 'duo-btn-outline'
          }`}
        >
          {section2Unlocked ? strings.path.completed : strings.path.jumpHere}
        </button>
      </div>
    </div>
  );
};

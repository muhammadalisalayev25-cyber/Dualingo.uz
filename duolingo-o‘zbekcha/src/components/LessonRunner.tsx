import React, { useState, useEffect, useMemo } from 'react';
import { X, Volume2, Turtle, CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import { CourseUnit, Exercise, LessonNode, UiLanguage } from '../types/duo';
import { UiStrings } from '../data/translations';
import { DuoOwlMascot, HeartIcon, GemIcon, StreakFlameIcon } from './DuoIcons';
import {
  playCorrectSound,
  playWrongSound,
  playTileSound,
  playLessonCompleteSound,
  speakText,
} from '../utils/audio';

interface LessonRunnerProps {
  node: LessonNode;
  unit: CourseUnit;
  strings: UiStrings;
  uiLanguage: UiLanguage;
  hearts: number;
  maxHearts: number;
  gems: number;
  streak: number;
  doubleXpLessons: number;
  soundEnabled: boolean;
  onLoseHeart: () => void;
  onRefillHearts: () => boolean;
  onComplete: (result: { xpEarned: number; accuracy: number; gemsEarned: number; isPerfect: boolean }) => void;
  onClose: () => void;
}

type FeedbackState = 'idle' | 'correct' | 'wrong';

export const LessonRunner: React.FC<LessonRunnerProps> = ({
  node,
  unit,
  strings,
  uiLanguage,
  hearts,
  maxHearts,
  gems,
  streak,
  doubleXpLessons,
  soundEnabled,
  onLoseHeart,
  onRefillHearts,
  onComplete,
  onClose,
}) => {
  const exercises: Exercise[] = useMemo(() => node.exercises || [], [node.exercises]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [feedback, setFeedback] = useState<FeedbackState>('idle');
  const [correctSolutionText, setCorrectSolutionText] = useState('');
  const [correctCount, setCorrectCount] = useState(0);
  const [mistakeCount, setMistakeCount] = useState(0);
  const [lessonFinished, setLessonFinished] = useState(false);
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  // Per-exercise states
  const [selectedBankIndices, setSelectedBankIndices] = useState<number[]>([]);
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [selectedBlankOption, setSelectedBlankOption] = useState<string | null>(null);

  // Match pairs states
  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [selectedRightId, setSelectedRightId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongPairIds, setWrongPairIds] = useState<{ left: string; right: string } | null>(null);

  const currentExercise = exercises[currentIndex];

  const shuffledRightPairs = useMemo(() => {
    if (!currentExercise || currentExercise.type !== 'match_pairs') return [];
    const copy = [...currentExercise.pairs];
    // Deterministic mild shuffle so it stays stable during render
    for (let i = copy.length - 1; i > 0; i--) {
      const j = (i * 7 + currentIndex * 3) % (i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }, [currentExercise, currentIndex]);

  // Reset states when moving to next question
  useEffect(() => {
    setSelectedBankIndices([]);
    setSelectedChoiceId(null);
    setSelectedBlankOption(null);
    setSelectedLeftId(null);
    setSelectedRightId(null);
    setMatchedIds([]);
    setWrongPairIds(null);
    setFeedback('idle');
    setCorrectSolutionText('');

    if (currentExercise?.type === 'listening') {
      const timer = setTimeout(() => {
        speakText(currentExercise.audioText, currentExercise.audioLang, false);
      }, 260);
      return () => clearTimeout(timer);
    }
  }, [currentIndex, currentExercise]);

  // Match pairs auto-check
  useEffect(() => {
    if (!currentExercise || currentExercise.type !== 'match_pairs') return;
    if (!selectedLeftId || !selectedRightId) return;

    if (selectedLeftId === selectedRightId) {
      playCorrectSound(soundEnabled);
      const nextMatched = [...matchedIds, selectedLeftId];
      setMatchedIds(nextMatched);
      setSelectedLeftId(null);
      setSelectedRightId(null);
      if (nextMatched.length === currentExercise.pairs.length) {
        setFeedback('correct');
        setCorrectCount((c) => c + 1);
      }
    } else {
      playWrongSound(soundEnabled);
      setMistakeCount((m) => m + 1);
      setWrongPairIds({ left: selectedLeftId, right: selectedRightId });
      setTimeout(() => {
        setWrongPairIds(null);
        setSelectedLeftId(null);
        setSelectedRightId(null);
      }, 450);
    }
  }, [selectedLeftId, selectedRightId, currentExercise, matchedIds, soundEnabled]);

  const progressPct = lessonFinished
    ? 100
    : exercises.length > 0
      ? Math.round(((currentIndex + (feedback === 'correct' ? 1 : 0)) / exercises.length) * 100)
      : 0;

  const canCheck = (() => {
    if (!currentExercise) return false;
    if (feedback !== 'idle') return true;
    switch (currentExercise.type) {
      case 'word_bank':
      case 'listening':
        return selectedBankIndices.length > 0;
      case 'multiple_choice':
        return selectedChoiceId !== null;
      case 'fill_blank':
        return selectedBlankOption !== null;
      case 'match_pairs':
        return matchedIds.length === currentExercise.pairs.length;
    }
  })();

  const handleCheck = () => {
    if (!currentExercise || feedback !== 'idle') return;

    let isCorrect = false;
    let solution = '';

    if (currentExercise.type === 'word_bank' || currentExercise.type === 'listening') {
      const built = selectedBankIndices
        .map((i) => currentExercise.bank[i])
        .join(' ')
        .toLowerCase()
        .replace(/[.,!?]/g, '');
      const expected = currentExercise.answer
        .join(' ')
        .toLowerCase()
        .replace(/[.,!?]/g, '');
      isCorrect = built === expected;
      solution = currentExercise.answer.join(' ');
    } else if (currentExercise.type === 'multiple_choice') {
      isCorrect = selectedChoiceId === currentExercise.correctOptionId;
      const opt = currentExercise.options.find((o) => o.id === currentExercise.correctOptionId);
      solution = opt ? opt.label : '';
    } else if (currentExercise.type === 'fill_blank') {
      isCorrect = selectedBlankOption === currentExercise.correctAnswer;
      solution = currentExercise.correctAnswer;
    } else if (currentExercise.type === 'match_pairs') {
      isCorrect = matchedIds.length === currentExercise.pairs.length;
    }

    if (isCorrect) {
      playCorrectSound(soundEnabled);
      setFeedback('correct');
      setCorrectCount((c) => c + 1);
    } else {
      playWrongSound(soundEnabled);
      setFeedback('wrong');
      setCorrectSolutionText(solution);
      setMistakeCount((m) => m + 1);
      onLoseHeart();
    }
  };

  const handleContinue = () => {
    if (currentIndex + 1 >= exercises.length) {
      playLessonCompleteSound(soundEnabled);
      setLessonFinished(true);
    } else {
      setCurrentIndex((i) => i + 1);
    }
  };

  const handleSkip = () => {
    if (feedback !== 'idle') return;
    handleContinue();
  };

  const totalAttempts = correctCount + mistakeCount;
  const accuracy = totalAttempts > 0 ? Math.max(20, Math.round((correctCount / totalAttempts) * 100)) : 100;
  const isPerfect = mistakeCount === 0;
  const multiplier = doubleXpLessons > 0 ? 2 : 1;
  const earnedXp = (node.xpReward + (isPerfect ? 5 : 0)) * multiplier;
  const earnedGems = isPerfect ? 20 : 10;

  if (lessonFinished) {
    return (
      <div className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center p-6 animate-duo-pop">
        <div className="max-w-md w-full text-center">
          <DuoOwlMascot mood="happy" className="w-36 h-36 mx-auto mb-4" />
          <h1 className="font-display font-black text-[32px] text-[#FFC800] mb-1">
            {strings.lesson.completeTitle}
          </h1>
          <p className="text-[16px] text-[#777777] mb-7">{strings.lesson.completeSubtitle}</p>

          {doubleXpLessons > 0 && (
            <div className="mb-5 text-sm font-display font-extrabold text-[#CE82FF]">
              {strings.lesson.doubleXpActive}
            </div>
          )}

          <div className="grid grid-cols-3 gap-3 mb-8">
            <div className="border-2 border-[#FFC800] rounded-2xl overflow-hidden bg-white">
              <div className="bg-[#FFC800] text-white font-display font-extrabold text-[11px] uppercase py-1 tracking-wider">
                {strings.lesson.totalXp}
              </div>
              <div className="py-4 font-display font-black text-[22px] text-[#E7A601] flex items-center justify-center gap-1 tabular-nums">
                <StreakFlameIcon active className="w-5 h-5" />
                {earnedXp}
              </div>
            </div>

            <div className="border-2 border-[#58CC02] rounded-2xl overflow-hidden bg-white">
              <div className="bg-[#58CC02] text-white font-display font-extrabold text-[11px] uppercase py-1 tracking-wider">
                {strings.lesson.accuracy}
              </div>
              <div className="py-4 font-display font-black text-[22px] text-[#58A700] tabular-nums">
                {accuracy}%
              </div>
            </div>

            <div className="border-2 border-[#1CB0F6] rounded-2xl overflow-hidden bg-white">
              <div className="bg-[#1CB0F6] text-white font-display font-extrabold text-[11px] uppercase py-1 tracking-wider">
                {strings.lesson.gemsEarned}
              </div>
              <div className="py-4 font-display font-black text-[22px] text-[#1899D6] flex items-center justify-center gap-1 tabular-nums">
                <GemIcon className="w-5 h-5" />
                +{earnedGems}
              </div>
            </div>
          </div>

          <button
            onClick={() => onComplete({ xpEarned: earnedXp, accuracy, gemsEarned: earnedGems, isPerfect })}
            className="w-full duo-btn-green py-3.5 rounded-2xl font-extrabold text-[15px] uppercase tracking-wider cursor-pointer"
          >
            {strings.lesson.continue}
          </button>
          <p className="mt-4 text-xs font-bold text-[#AFAFAF] tabular-nums">
            {streak + 1} {strings.profile.dayStreak}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 h-[100dvh] bg-white z-50 flex flex-col">
      {/* Top Progress Bar */}
      <header className="w-full max-w-[1000px] mx-auto px-3 sm:px-6 pt-[max(0.75rem,env(safe-area-inset-top))] sm:pt-5 pb-2.5 flex items-center gap-3 sm:gap-4 shrink-0">
        <button
          onClick={() => setShowExitConfirm(true)}
          className="p-2 rounded-xl text-[#AFAFAF] hover:text-[#4B4B4B] hover:bg-[#F7F7F7] transition-colors cursor-pointer"
          aria-label={strings.lesson.leaveLesson}
        >
          <X className="w-7 h-7" strokeWidth={2.5} />
        </button>

        <div className="flex-1 h-4 bg-[#E5E5E5] rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-300 relative"
            style={{ width: `${Math.max(progressPct, 4)}%`, backgroundColor: unit.color }}
          >
            <div className="absolute top-1 left-2 right-2 h-1 bg-white/30 rounded-full" />
          </div>
        </div>

        <div className="flex items-center gap-1.5 font-display font-extrabold text-[16px] text-[#FF4B4B] tabular-nums shrink-0">
          <HeartIcon filled={hearts > 0} className="w-6 h-6" />
          <span>{hearts}</span>
        </div>
      </header>

      {/* Main Exercise Area */}
      <main className="flex-1 overflow-y-auto flex items-center justify-center px-4 py-6">
        {hearts === 0 && feedback === 'idle' ? (
          <div className="max-w-md w-full text-center animate-duo-pop">
            <DuoOwlMascot mood="sad" className="w-32 h-32 mx-auto mb-3" />
            <h2 className="font-display font-black text-[26px] text-[#3C3C3C] mb-2">
              {strings.lesson.noHeartsTitle}
            </h2>
            <p className="text-[15px] text-[#777777] mb-6">{strings.lesson.noHeartsDesc}</p>
            <div className="flex flex-col gap-3">
              <button
                onClick={() => onRefillHearts()}
                disabled={gems < 100}
                className="w-full duo-btn-blue py-3.5 rounded-2xl font-extrabold text-sm uppercase tracking-wider cursor-pointer disabled:opacity-50"
              >
                {strings.lesson.refillNow(100)}
              </button>
              <button
                onClick={onClose}
                className="w-full duo-btn-outline py-3.5 rounded-2xl font-extrabold text-sm uppercase tracking-wider cursor-pointer"
              >
                {strings.lesson.leaveLesson}
              </button>
            </div>
          </div>
        ) : (
          currentExercise && (
            <div className="w-full max-w-[600px] animate-duo-pop" key={currentExercise.id}>
              <h1 className="font-display font-black text-[21px] sm:text-[28px] text-[#3C3C3C] mb-5 sm:mb-6 leading-snug">
                {currentExercise.prompt[uiLanguage]}
              </h1>

              {/* 1. WORD BANK TRANSLATION */}
              {currentExercise.type === 'word_bank' && (
                <div>
                  <div className="flex items-center gap-4 mb-6">
                    <DuoOwlMascot mood="idle" className="w-20 h-20 shrink-0 hidden sm:block" />
                    <div className="flex items-center gap-3 border-2 border-[#E5E5E5] rounded-2xl px-4 py-3.5 bg-white">
                      <button
                        onClick={() => speakText(currentExercise.sourceText, currentExercise.sourceLang)}
                        className="w-10 h-10 rounded-xl bg-[#1CB0F6] text-white flex items-center justify-center shrink-0 shadow-[0_3px_0_#1899D6] active:translate-y-0.5 cursor-pointer"
                        aria-label={strings.lesson.listenBtn}
                      >
                        <Volume2 className="w-5 h-5" />
                      </button>
                      <div>
                        <p className="font-display font-extrabold text-[18px] text-[#3C3C3C]">
                          {currentExercise.sourceText}
                        </p>
                        {currentExercise.translationHint && (
                          <p className="text-xs text-[#AFAFAF] mt-0.5">
                            {currentExercise.translationHint[uiLanguage]}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Answer tray */}
                  <div className="min-h-[76px] border-t-2 border-b-2 border-[#E5E5E5] py-3 mb-7 flex flex-wrap gap-2 items-center">
                    {selectedBankIndices.length === 0 ? (
                      <span className="text-sm font-medium text-[#AFAFAF]">{strings.lesson.typeHint}</span>
                    ) : (
                      selectedBankIndices.map((bankIdx) => (
                        <button
                          key={`ans-${bankIdx}`}
                          onClick={() => {
                            if (feedback !== 'idle') return;
                            playTileSound(soundEnabled);
                            setSelectedBankIndices((prev) => prev.filter((x) => x !== bankIdx));
                          }}
                          className="duo-tile px-4 py-2 rounded-xl font-display font-extrabold text-[16px] text-[#3C3C3C] cursor-pointer"
                        >
                          {currentExercise.bank[bankIdx]}
                        </button>
                      ))
                    )}
                  </div>

                  {/* Word bank options */}
                  <div className="flex flex-wrap gap-2.5 justify-center">
                    {currentExercise.bank.map((word, idx) => {
                      const used = selectedBankIndices.includes(idx);
                      return (
                        <button
                          key={`bank-${idx}`}
                          disabled={used || feedback !== 'idle'}
                          onClick={() => {
                            playTileSound(soundEnabled);
                            setSelectedBankIndices((prev) => [...prev, idx]);
                          }}
                          className={`px-4 py-2.5 rounded-xl font-display font-extrabold text-[16px] transition-all cursor-pointer ${
                            used
                              ? 'bg-[#E5E5E5] text-transparent border-2 border-[#E5E5E5] cursor-default'
                              : 'duo-tile text-[#3C3C3C]'
                          }`}
                        >
                          {word}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 2. LISTENING */}
              {currentExercise.type === 'listening' && (
                <div>
                  <div className="flex items-center justify-center gap-4 mb-8">
                    <button
                      onClick={() => speakText(currentExercise.audioText, currentExercise.audioLang, false)}
                      className="duo-btn-blue px-7 py-5 rounded-2xl flex items-center gap-2.5 font-extrabold text-base cursor-pointer"
                    >
                      <Volume2 className="w-7 h-7" />
                      <span>{strings.lesson.listenBtn}</span>
                    </button>
                    {currentExercise.displaySlow && (
                      <button
                        onClick={() => speakText(currentExercise.audioText, currentExercise.audioLang, true)}
                        className="duo-btn-outline px-5 py-5 rounded-2xl flex items-center gap-2 font-extrabold text-sm cursor-pointer"
                      >
                        <Turtle className="w-6 h-6" />
                        <span>{strings.lesson.slowBtn}</span>
                      </button>
                    )}
                  </div>

                  <div className="min-h-[76px] border-t-2 border-b-2 border-[#E5E5E5] py-3 mb-7 flex flex-wrap gap-2 items-center">
                    {selectedBankIndices.length === 0 ? (
                      <span className="text-sm font-medium text-[#AFAFAF]">
                        {strings.lesson.tapWhatYouHear}
                      </span>
                    ) : (
                      selectedBankIndices.map((bankIdx) => (
                        <button
                          key={`lans-${bankIdx}`}
                          onClick={() => {
                            if (feedback !== 'idle') return;
                            playTileSound(soundEnabled);
                            setSelectedBankIndices((prev) => prev.filter((x) => x !== bankIdx));
                          }}
                          className="duo-tile px-4 py-2 rounded-xl font-display font-extrabold text-[16px] text-[#3C3C3C] cursor-pointer"
                        >
                          {currentExercise.bank[bankIdx]}
                        </button>
                      ))
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2.5 justify-center">
                    {currentExercise.bank.map((word, idx) => {
                      const used = selectedBankIndices.includes(idx);
                      return (
                        <button
                          key={`lbank-${idx}`}
                          disabled={used || feedback !== 'idle'}
                          onClick={() => {
                            playTileSound(soundEnabled);
                            setSelectedBankIndices((prev) => [...prev, idx]);
                          }}
                          className={`px-4 py-2.5 rounded-xl font-display font-extrabold text-[16px] cursor-pointer ${
                            used
                              ? 'bg-[#E5E5E5] text-transparent border-2 border-[#E5E5E5] cursor-default'
                              : 'duo-tile text-[#3C3C3C]'
                          }`}
                        >
                          {word}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 3. MULTIPLE CHOICE */}
              {currentExercise.type === 'multiple_choice' && (
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#F7F7F7] border-2 border-[#E5E5E5]">
                      {currentExercise.sourceLang && (
                        <button
                          onClick={() =>
                            speakText(currentExercise.questionText, currentExercise.sourceLang!)
                          }
                          className="w-9 h-9 rounded-xl bg-[#1CB0F6] text-white flex items-center justify-center cursor-pointer"
                          aria-label={strings.lesson.listenBtn}
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      )}
                      <span className="font-display font-black text-[20px] text-[#3C3C3C]">
                        {currentExercise.questionText}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {currentExercise.options.map((opt, idx) => {
                      const selected = selectedChoiceId === opt.id;
                      const isCorrectOpt = opt.id === currentExercise.correctOptionId;
                      let tileClass = 'duo-tile text-[#3C3C3C]';
                      if (feedback === 'correct' && selected) tileClass = 'duo-tile-correct';
                      else if (feedback === 'wrong' && selected) tileClass = 'duo-tile-wrong';
                      else if (feedback === 'wrong' && isCorrectOpt) tileClass = 'duo-tile-correct';
                      else if (selected) tileClass = 'duo-tile-selected';

                      return (
                        <button
                          key={opt.id}
                          disabled={feedback !== 'idle'}
                          onClick={() => {
                            playTileSound(soundEnabled);
                            setSelectedChoiceId(opt.id);
                          }}
                          className={`${tileClass} rounded-2xl px-5 py-4 text-left flex items-center gap-3.5 cursor-pointer`}
                        >
                          <span className="w-7 h-7 rounded-lg border-2 border-current/25 flex items-center justify-center text-xs font-extrabold shrink-0 tabular-nums">
                            {idx + 1}
                          </span>
                          <div>
                            <div className="font-display font-extrabold text-[17px] leading-tight">
                              {opt.label}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 4. FILL IN THE BLANK */}
              {currentExercise.type === 'fill_blank' && (
                <div>
                  <div className="border-2 border-[#E5E5E5] rounded-2xl p-6 bg-[#F7F7F7] mb-7 text-center">
                    <p className="font-display font-black text-[22px] sm:text-[24px] text-[#3C3C3C] leading-relaxed">
                      {currentExercise.sentenceBefore}{' '}
                      <span
                        className={`inline-block min-w-[100px] border-b-[3px] px-3 mx-1 ${
                          selectedBlankOption
                            ? 'text-[#1CB0F6] border-[#1CB0F6]'
                            : 'text-transparent border-[#AFAFAF]'
                        }`}
                      >
                        {selectedBlankOption || '_____'}
                      </span>{' '}
                      {currentExercise.sentenceAfter}
                    </p>
                    <p className="text-sm text-[#777777] mt-2">
                      {currentExercise.translationHint[uiLanguage]}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {currentExercise.options.map((opt) => {
                      const selected = selectedBlankOption === opt;
                      let cls = 'duo-tile text-[#3C3C3C]';
                      if (feedback === 'correct' && selected) cls = 'duo-tile-correct';
                      else if (feedback === 'wrong' && selected) cls = 'duo-tile-wrong';
                      else if (selected) cls = 'duo-tile-selected';

                      return (
                        <button
                          key={opt}
                          disabled={feedback !== 'idle'}
                          onClick={() => {
                            playTileSound(soundEnabled);
                            setSelectedBlankOption(opt);
                          }}
                          className={`${cls} py-3.5 px-4 rounded-2xl font-display font-extrabold text-[17px] cursor-pointer`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 5. MATCH PAIRS */}
              {currentExercise.type === 'match_pairs' && (
                <div>
                  <p className="text-sm text-[#777777] mb-5">{strings.lesson.matchPromptHint}</p>
                  <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
                    <div className="flex flex-col gap-2.5 sm:gap-3">
                      {currentExercise.pairs.map((p) => {
                        const matched = matchedIds.includes(p.id);
                        const selected = selectedLeftId === p.id;
                        const wrong = wrongPairIds?.left === p.id;
                        let cls = 'duo-tile text-[#3C3C3C]';
                        if (matched) cls = 'bg-[#F7F7F7] border-2 border-[#E5E5E5] text-[#AFAFAF]';
                        else if (wrong) cls = 'duo-tile-wrong';
                        else if (selected) cls = 'duo-tile-selected';

                        return (
                          <button
                            key={`left-${p.id}`}
                            disabled={matched}
                            onClick={() => {
                              playTileSound(soundEnabled);
                              setSelectedLeftId(selected ? null : p.id);
                            }}
                            className={`${cls} min-h-[52px] py-3 px-2.5 sm:py-4 sm:px-4 rounded-2xl font-display font-extrabold text-[14px] sm:text-[16px] leading-tight break-words cursor-pointer`}
                          >
                            {p.left}
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex flex-col gap-2.5 sm:gap-3">
                      {shuffledRightPairs.map((p) => {
                        const matched = matchedIds.includes(p.id);
                        const selected = selectedRightId === p.id;
                        const wrong = wrongPairIds?.right === p.id;
                        let cls = 'duo-tile text-[#3C3C3C]';
                        if (matched) cls = 'bg-[#F7F7F7] border-2 border-[#E5E5E5] text-[#AFAFAF]';
                        else if (wrong) cls = 'duo-tile-wrong';
                        else if (selected) cls = 'duo-tile-selected';

                        return (
                          <button
                            key={`right-${p.id}`}
                            disabled={matched}
                            onClick={() => {
                              playTileSound(soundEnabled);
                              setSelectedRightId(selected ? null : p.id);
                            }}
                            className={`${cls} min-h-[52px] py-3 px-2.5 sm:py-4 sm:px-4 rounded-2xl font-display font-extrabold text-[14px] sm:text-[16px] leading-tight break-words cursor-pointer`}
                          >
                            {p.right}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )
        )}
      </main>

      {/* Bottom Action & Feedback Bar */}
      <footer
        className={`border-t-2 transition-colors shrink-0 ${
          feedback === 'correct'
            ? 'bg-[#D7FFB8] border-[#B8EE8D]'
            : feedback === 'wrong'
              ? 'bg-[#FFDFE0] border-[#FFBCBF]'
              : 'bg-white border-[#E5E5E5]'
        }`}
      >
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:py-6 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
          {feedback === 'idle' ? (
            <button
              onClick={handleSkip}
              className="hidden sm:inline-flex duo-btn-outline px-7 py-3.5 rounded-2xl font-extrabold text-[14px] uppercase tracking-wider text-[#AFAFAF] cursor-pointer"
            >
              {strings.lesson.skip}
            </button>
          ) : feedback === 'correct' ? (
            <div className="flex items-center gap-4 text-[#58A700] animate-duo-pop">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-8 h-8 text-[#58CC02]" strokeWidth={2.5} />
              </div>
              <div>
                <div className="font-display font-black text-[22px] leading-tight">
                  {strings.lesson.awesome}
                </div>
                {currentExercise?.type === 'listening' && (
                  <p className="text-sm font-bold opacity-85">
                    {currentExercise.translationNote[uiLanguage]}
                  </p>
                )}
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-4 text-[#EA2B2B] animate-duo-pop">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shrink-0">
                <XCircle className="w-8 h-8 text-[#FF4B4B]" strokeWidth={2.5} />
              </div>
              <div>
                <div className="font-display font-black text-[20px] leading-tight">
                  {strings.lesson.correctAnswerIs}
                </div>
                <p className="text-[15px] font-bold mt-0.5">{correctSolutionText}</p>
              </div>
            </div>
          )}

          {feedback === 'idle' ? (
            <button
              onClick={handleCheck}
              disabled={!canCheck || hearts === 0}
              className={`w-full sm:w-auto min-w-[160px] py-3.5 px-8 rounded-2xl font-extrabold text-[15px] uppercase tracking-wider cursor-pointer ${
                canCheck && hearts > 0
                  ? 'duo-btn-green'
                  : 'bg-[#E5E5E5] text-[#AFAFAF] cursor-not-allowed'
              }`}
            >
              {strings.lesson.check}
            </button>
          ) : feedback === 'correct' ? (
            <button
              onClick={handleContinue}
              className="w-full sm:w-auto min-w-[160px] duo-btn-green py-3.5 px-8 rounded-2xl font-extrabold text-[15px] uppercase tracking-wider cursor-pointer"
            >
              {strings.lesson.continue}
            </button>
          ) : (
            <button
              onClick={() => {
                if (hearts === 0) return;
                setFeedback('idle');
                setSelectedBankIndices([]);
                setSelectedChoiceId(null);
                setSelectedBlankOption(null);
              }}
              className="w-full sm:w-auto min-w-[160px] duo-btn-red py-3.5 px-8 rounded-2xl font-extrabold text-[15px] uppercase tracking-wider cursor-pointer inline-flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              {strings.lesson.continue}
            </button>
          )}
        </div>
      </footer>

      {/* Exit Confirmation Modal */}
      {showExitConfirm && (
        <div className="fixed inset-0 bg-black/40 z-[60] flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-7 text-center animate-duo-pop shadow-xl">
            <DuoOwlMascot mood="sad" className="w-24 h-24 mx-auto mb-3" />
            <h2 className="font-display font-black text-[22px] text-[#3C3C3C] mb-2">
              {strings.lesson.confirmExitTitle}
            </h2>
            <p className="text-[15px] text-[#777777] mb-6">{strings.lesson.confirmExitDesc}</p>
            <div className="flex flex-col gap-2.5">
              <button
                onClick={() => setShowExitConfirm(false)}
                className="w-full duo-btn-blue py-3 rounded-2xl font-extrabold text-sm uppercase tracking-wider cursor-pointer"
              >
                {strings.lesson.keepLearning}
              </button>
              <button
                onClick={onClose}
                className="w-full py-3 rounded-2xl font-display font-extrabold text-sm uppercase tracking-wider text-[#FF4B4B] hover:bg-[#FFDFE0]/40 transition-colors cursor-pointer"
              >
                {strings.lesson.quit}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

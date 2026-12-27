import React, { useState } from 'react';
import { Volume2, X, CheckCircle2, XCircle } from 'lucide-react';
import { CourseData, SoundItem, UiLanguage } from '../types/duo';
import { UiStrings } from '../data/translations';
import { speakText, playCorrectSound, playWrongSound } from '../utils/audio';

interface SoundsViewProps {
  course: CourseData;
  strings: UiStrings;
  uiLanguage: UiLanguage;
  soundEnabled: boolean;
}

export const SoundsView: React.FC<SoundsViewProps> = ({
  course,
  strings,
  uiLanguage,
  soundEnabled,
}) => {
  const [selectedSound, setSelectedSound] = useState<SoundItem | null>(course.sounds[0] || null);
  const [quizActive, setQuizActive] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizResult, setQuizResult] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [chosenLetter, setChosenLetter] = useState<string | null>(null);

  const vowels = course.sounds.filter((s) => s.category === 'vowel');
  const digraphs = course.sounds.filter((s) => s.category === 'digraph');
  const consonants = course.sounds.filter((s) => s.category === 'consonant');

  const quizTarget = course.sounds[quizIndex % course.sounds.length];
  const quizOptions = React.useMemo(() => {
    const others = course.sounds.filter((s) => s.letter !== quizTarget.letter);
    const picked = [quizTarget, others[(quizIndex + 1) % others.length], others[(quizIndex + 3) % others.length], others[(quizIndex + 5) % others.length]];
    return picked.sort((a, b) => a.letter.localeCompare(b.letter));
  }, [course.sounds, quizIndex, quizTarget]);

  const handlePlay = (sound: SoundItem) => {
    setSelectedSound(sound);
    speakText(sound.audioSample, course.id, true);
  };

  const renderSection = (title: string, items: SoundItem[], accent: string) => {
    if (items.length === 0) return null;
    return (
      <section className="mb-8">
        <h2 className="font-display font-black text-[20px] text-[#3C3C3C] mb-3">{title}</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {items.map((item) => {
            const active = selectedSound?.letter === item.letter;
            return (
              <button
                key={item.letter}
                onClick={() => handlePlay(item)}
                className={`rounded-2xl p-4 text-left cursor-pointer transition-all border-2 ${
                  active
                    ? 'bg-[#DDF4FF] border-[#1CB0F6] shadow-[0_3px_0_#1899D6]'
                    : 'bg-white border-[#E5E5E5] shadow-[0_3px_0_#E5E5E5] hover:bg-[#F7F7F7]'
                }`}
              >
                <div className="flex items-start justify-between mb-1.5">
                  <span
                    className="font-display font-black text-[24px] leading-none"
                    style={{ color: active ? '#1899D6' : accent }}
                  >
                    {item.letter.split(' ')[0]}
                  </span>
                  <Volume2 className="w-4 h-4 text-[#AFAFAF]" />
                </div>
                <div className="text-xs font-bold text-[#777777]">{item.ipa}</div>
                <div className="text-sm font-display font-extrabold text-[#3C3C3C] mt-1 truncate">
                  {item.exampleWord}
                </div>
              </button>
            );
          })}
        </div>
      </section>
    );
  };

  return (
    <div className="w-full max-w-[680px] mx-auto px-3 sm:px-4 pb-[calc(6rem+env(safe-area-inset-bottom))] md:pb-14 pt-4 sm:pt-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-5 sm:mb-6">
        <div>
          <h1 className="font-display font-black text-[24px] sm:text-[28px] text-[#3C3C3C] leading-tight">
            {strings.sounds.title}
          </h1>
          <p className="text-[14px] sm:text-[15px] text-[#777777] mt-1">{strings.sounds.subtitle}</p>
        </div>
        <button
          onClick={() => {
            setQuizActive(true);
            setQuizResult('idle');
            setChosenLetter(null);
            speakText(course.sounds[quizIndex % course.sounds.length].audioSample, course.id, true);
          }}
          className="w-full sm:w-auto shrink-0 duo-btn-blue px-5 py-3 rounded-2xl font-extrabold text-[13px] uppercase tracking-wider cursor-pointer whitespace-nowrap"
        >
          {strings.sounds.startSoundQuiz}
        </button>
      </div>

      {/* Focused detail banner for currently tapped letter */}
      {selectedSound && (
        <div className="border-2 border-[#E5E5E5] rounded-2xl p-5 bg-[#F7F7F7] mb-8 flex items-center justify-between gap-4">
          <div>
            <div className="flex items-baseline gap-2.5 mb-1">
              <span className="font-display font-black text-[28px] text-[#1CB0F6]">
                {selectedSound.letter}
              </span>
              <span className="text-sm font-bold text-[#777777]">{selectedSound.ipa}</span>
            </div>
            <p className="text-[14px] text-[#4B4B4B] leading-snug mb-1.5">
              {selectedSound.tip[uiLanguage]}
            </p>
            <p className="text-xs font-bold text-[#777777]">
              {strings.sounds.example}:{' '}
              <span className="text-[#3C3C3C]">{selectedSound.exampleWord}</span> —{' '}
              {selectedSound.exampleMeaning[uiLanguage]}
            </p>
          </div>
          <button
            onClick={() => speakText(selectedSound.audioSample, course.id, true)}
            className="w-14 h-14 rounded-2xl duo-btn-blue flex items-center justify-center shrink-0 cursor-pointer"
            aria-label={strings.sounds.tapToHear}
          >
            <Volume2 className="w-7 h-7" />
          </button>
        </div>
      )}

      {renderSection(strings.sounds.digraphs, digraphs, '#CE82FF')}
      {renderSection(strings.sounds.vowels, vowels, '#58CC02')}
      {renderSection(strings.sounds.consonants, consonants, '#FF9600')}

      {/* Mini Sound Listening Quiz Modal */}
      {quizActive && (
        <div
          className="fixed inset-0 bg-black/45 z-50 flex items-center justify-center p-4"
          onClick={() => setQuizActive(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-md w-full p-6 animate-duo-pop shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-black text-[20px] text-[#3C3C3C]">
                {strings.sounds.whichSoundPrompt}
              </h2>
              <button
                onClick={() => setQuizActive(false)}
                className="p-2 rounded-xl hover:bg-[#F7F7F7] text-[#AFAFAF] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex justify-center mb-6">
              <button
                onClick={() => speakText(quizTarget.audioSample, course.id, true)}
                className="duo-btn-blue px-8 py-5 rounded-2xl flex items-center gap-3 font-extrabold text-base cursor-pointer"
              >
                <Volume2 className="w-7 h-7" />
                <span>{strings.lesson.listenBtn}</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-5">
              {quizOptions.map((opt) => {
                const isSelected = chosenLetter === opt.letter;
                const isCorrect = opt.letter === quizTarget.letter;
                let cls = 'duo-tile text-[#3C3C3C]';
                if (quizResult !== 'idle' && isCorrect) cls = 'duo-tile-correct';
                else if (quizResult === 'wrong' && isSelected) cls = 'duo-tile-wrong';

                return (
                  <button
                    key={opt.letter}
                    disabled={quizResult !== 'idle'}
                    onClick={() => {
                      setChosenLetter(opt.letter);
                      if (opt.letter === quizTarget.letter) {
                        playCorrectSound(soundEnabled);
                        setQuizResult('correct');
                      } else {
                        playWrongSound(soundEnabled);
                        setQuizResult('wrong');
                      }
                    }}
                    className={`${cls} py-4 rounded-2xl font-display font-black text-[22px] cursor-pointer`}
                  >
                    {opt.letter.split(' ')[0]}
                  </button>
                );
              })}
            </div>

            {quizResult !== 'idle' && (
              <div className="flex items-center justify-between gap-3 pt-2">
                <div
                  className={`flex items-center gap-2 font-display font-extrabold text-sm ${
                    quizResult === 'correct' ? 'text-[#58A700]' : 'text-[#EA2B2B]'
                  }`}
                >
                  {quizResult === 'correct' ? (
                    <>
                      <CheckCircle2 className="w-5 h-5" />
                      <span>{strings.lesson.awesome}</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-5 h-5" />
                      <span>{quizTarget.exampleWord}</span>
                    </>
                  )}
                </div>
                <button
                  onClick={() => {
                    const nextIdx = (quizIndex + 1) % course.sounds.length;
                    setQuizIndex(nextIdx);
                    setQuizResult('idle');
                    setChosenLetter(null);
                    speakText(course.sounds[nextIdx].audioSample, course.id, true);
                  }}
                  className="duo-btn-green px-5 py-2.5 rounded-xl font-extrabold text-xs uppercase tracking-wider cursor-pointer"
                >
                  {strings.sounds.nextLetter}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

import React from 'react';
import { X, Volume2, BookOpen } from 'lucide-react';
import { CourseUnit, UiLanguage } from '../types/duo';
import { UiStrings } from '../data/translations';
import { speakText } from '../utils/audio';

interface GuidebookModalProps {
  unit: CourseUnit;
  strings: UiStrings;
  uiLanguage: UiLanguage;
  onClose: () => void;
}

export const GuidebookModal: React.FC<GuidebookModalProps> = ({
  unit,
  strings,
  uiLanguage,
  onClose,
}) => {
  return (
    <div
      className="fixed inset-0 bg-black/45 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-xl w-full max-h-[90dvh] overflow-y-auto shadow-2xl animate-duo-pop"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="px-6 py-5 text-white flex items-center justify-between gap-4 sticky top-0 z-10"
          style={{ backgroundColor: unit.color }}
        >
          <div className="flex items-center gap-3 min-w-0">
            <BookOpen className="w-6 h-6 shrink-0" strokeWidth={2.5} />
            <div className="min-w-0">
              <div className="text-xs font-extrabold uppercase tracking-wider opacity-90">
                {strings.guidebook.title}
              </div>
              <h2 className="font-display font-black text-[20px] truncate">
                {unit.title[uiLanguage]}
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/15 hover:bg-white/25 transition-colors cursor-pointer shrink-0"
            aria-label={strings.guidebook.close}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <p className="text-[15px] text-[#4B4B4B] leading-relaxed">
            {unit.guidebook.summary[uiLanguage]}
          </p>

          <div>
            <h3 className="font-display font-black text-[18px] text-[#3C3C3C] mb-3">
              {strings.guidebook.keyPhrases}
            </h3>
            <div className="space-y-3">
              {unit.guidebook.phrases.map((item, idx) => (
                <div
                  key={idx}
                  className="border-2 border-[#E5E5E5] rounded-2xl p-4 flex items-center justify-between gap-4 bg-white"
                >
                  <div>
                    <div className="font-display font-extrabold text-[17px] text-[#3C3C3C]">
                      {item.phrase}
                    </div>
                    <div className="text-xs font-semibold text-[#1CB0F6] mt-0.5">
                      {item.pronunciation}
                    </div>
                    <div className="text-sm text-[#777777] mt-1">
                      {item.meaning[uiLanguage]}
                    </div>
                  </div>
                  <button
                    onClick={() => speakText(item.phrase, item.lang)}
                    className="w-10 h-10 rounded-xl bg-[#DDF4FF] text-[#1CB0F6] hover:bg-[#1CB0F6] hover:text-white transition-colors flex items-center justify-center shrink-0 cursor-pointer"
                    aria-label={strings.guidebook.listen}
                  >
                    <Volume2 className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display font-black text-[18px] text-[#3C3C3C] mb-3">
              {strings.guidebook.grammarTips}
            </h3>
            <div className="space-y-4">
              {unit.guidebook.tips.map((tip, idx) => (
                <div key={idx} className="bg-[#F7F7F7] rounded-2xl p-5 border-2 border-[#E5E5E5]">
                  <h4 className="font-display font-extrabold text-[16px] text-[#3C3C3C] mb-1.5">
                    {tip.title[uiLanguage]}
                  </h4>
                  <p className="text-sm text-[#4B4B4B] leading-relaxed mb-3">
                    {tip.body[uiLanguage]}
                  </p>
                  <div className="divide-y divide-[#E5E5E5] bg-white rounded-xl border border-[#E5E5E5] overflow-hidden">
                    {tip.examples.map((ex, i) => (
                      <div key={i} className="px-4 py-2.5 flex items-center justify-between text-sm">
                        <span className="font-display font-extrabold text-[#3C3C3C]">{ex.left}</span>
                        <span className="text-[#777777] font-medium">{ex.right}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-full duo-btn-green py-3.5 rounded-2xl font-extrabold text-sm uppercase tracking-wider cursor-pointer"
          >
            {strings.guidebook.close}
          </button>
        </div>
      </div>
    </div>
  );
};

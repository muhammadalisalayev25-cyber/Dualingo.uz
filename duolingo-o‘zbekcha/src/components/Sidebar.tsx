import React, { useState, useRef, useEffect } from 'react';
import {
  Home,
  Volume2,
  Trophy,
  Target,
  ShoppingBag,
  User,
  MoreHorizontal,
  Globe,
  VolumeX,
  RotateCcw,
} from 'lucide-react';
import { NavTab, UiLanguage } from '../types/duo';
import { UiStrings } from '../data/translations';

interface SidebarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  strings: UiStrings;
  uiLanguage: UiLanguage;
  onChangeUiLanguage: (lang: UiLanguage) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onRequestReset: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  strings,
  uiLanguage,
  onChangeUiLanguage,
  soundEnabled,
  onToggleSound,
  onRequestReset,
}) => {
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const navItems: { id: NavTab; label: string; icon: React.ReactNode; color: string }[] = [
    { id: 'learn', label: strings.nav.learn, icon: <Home className="w-6 h-6" strokeWidth={2.5} />, color: '#58CC02' },
    { id: 'sounds', label: strings.nav.sounds, icon: <Volume2 className="w-6 h-6" strokeWidth={2.5} />, color: '#1CB0F6' },
    { id: 'leaderboard', label: strings.nav.leaderboard, icon: <Trophy className="w-6 h-6" strokeWidth={2.5} />, color: '#FFC800' },
    { id: 'quests', label: strings.nav.quests, icon: <Target className="w-6 h-6" strokeWidth={2.5} />, color: '#FF9600' },
    { id: 'shop', label: strings.nav.shop, icon: <ShoppingBag className="w-6 h-6" strokeWidth={2.5} />, color: '#FF4B4B' },
    { id: 'profile', label: strings.nav.profile, icon: <User className="w-6 h-6" strokeWidth={2.5} />, color: '#CE82FF' },
  ];

  return (
    <>
      {/* Desktop Left Sidebar */}
      <aside className="hidden md:flex flex-col w-[88px] lg:w-[256px] shrink-0 border-r-2 border-[#E5E5E5] bg-white sticky top-0 h-screen px-3 lg:px-4 py-6 z-40">
        {/* Clean single-element Brand Wordmark */}
        <button
          onClick={() => onSelectTab('learn')}
          className="px-3 mb-7 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1CB0F6] rounded-xl whitespace-nowrap shrink-0"
          aria-label="duolingo"
        >
          <span className="hidden lg:inline font-display font-black text-[31px] tracking-[-0.04em] text-[#58CC02] leading-none">
            duolingo
          </span>
          <span className="lg:hidden flex items-center justify-center w-11 h-11 rounded-xl bg-[#58CC02] text-white font-display font-black text-2xl mx-auto">
            d
          </span>
        </button>

        <nav className="flex flex-col gap-1.5 flex-1">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`flex items-center justify-center lg:justify-start gap-4 px-3 lg:px-4 py-3 rounded-xl font-display font-extrabold text-[15px] tracking-[0.04em] uppercase transition-colors cursor-pointer whitespace-nowrap shrink-0 border-2 ${
                  isActive
                    ? 'bg-[#DDF4FF] border-[#84D8FF] text-[#1CB0F6]'
                    : 'bg-transparent border-transparent text-[#777777] hover:bg-[#F7F7F7] hover:text-[#4B4B4B]'
                }`}
              >
                <span style={{ color: isActive ? '#1CB0F6' : item.color }} className="shrink-0">
                  {item.icon}
                </span>
                <span className="hidden lg:inline">{item.label}</span>
              </button>
            );
          })}

          {/* More Menu with UI Language switcher */}
          <div className="relative" ref={moreRef}>
            <button
              onClick={() => setMoreOpen((v) => !v)}
              className={`w-full flex items-center justify-center lg:justify-start gap-4 px-3 lg:px-4 py-3 rounded-xl font-display font-extrabold text-[15px] tracking-[0.04em] uppercase transition-colors cursor-pointer whitespace-nowrap shrink-0 border-2 ${
                moreOpen
                  ? 'bg-[#F7F7F7] border-[#E5E5E5] text-[#4B4B4B]'
                  : 'bg-transparent border-transparent text-[#777777] hover:bg-[#F7F7F7] hover:text-[#4B4B4B]'
              }`}
            >
              <MoreHorizontal className="w-6 h-6 shrink-0 text-[#CE82FF]" strokeWidth={2.5} />
              <span className="hidden lg:inline">{strings.nav.more}</span>
            </button>

            {moreOpen && (
              <div className="absolute left-0 lg:left-2 bottom-full lg:bottom-auto lg:top-full mb-2 lg:mb-0 lg:mt-2 w-64 bg-white border-2 border-[#E5E5E5] rounded-2xl shadow-[0_8px_24px_rgba(0,0,0,0.08)] p-3 z-50 animate-duo-pop">
                <div className="px-2 pb-2 mb-2 border-b-2 border-[#F0F0F0]">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#AFAFAF] mb-2">
                    <Globe className="w-4 h-4" />
                    <span>{strings.moreMenu.uiLanguage}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 bg-[#F7F7F7] p-1 rounded-xl">
                    <button
                      onClick={() => {
                        onChangeUiLanguage('uz');
                        setMoreOpen(false);
                      }}
                      className={`py-2 px-2 rounded-lg text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                        uiLanguage === 'uz'
                          ? 'bg-white text-[#1CB0F6] shadow-sm'
                          : 'text-[#777777] hover:text-[#3C3C3C]'
                      }`}
                    >
                      {strings.moreMenu.uzbek}
                    </button>
                    <button
                      onClick={() => {
                        onChangeUiLanguage('en');
                        setMoreOpen(false);
                      }}
                      className={`py-2 px-2 rounded-lg text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                        uiLanguage === 'en'
                          ? 'bg-white text-[#1CB0F6] shadow-sm'
                          : 'text-[#777777] hover:text-[#3C3C3C]'
                      }`}
                    >
                      {strings.moreMenu.english}
                    </button>
                  </div>
                </div>

                <button
                  onClick={onToggleSound}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-bold text-[#4B4B4B] hover:bg-[#F7F7F7] transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2.5">
                    {soundEnabled ? (
                      <Volume2 className="w-4 h-4 text-[#58CC02]" />
                    ) : (
                      <VolumeX className="w-4 h-4 text-[#AFAFAF]" />
                    )}
                    {strings.moreMenu.soundEffects}
                  </span>
                  <span className="text-xs font-extrabold text-[#777777]">
                    {soundEnabled ? strings.moreMenu.on : strings.moreMenu.off}
                  </span>
                </button>

                <button
                  onClick={() => {
                    setMoreOpen(false);
                    onRequestReset();
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-bold text-[#FF4B4B] hover:bg-[#FFDFE0]/50 transition-colors cursor-pointer mt-1"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{strings.moreMenu.resetProgress}</span>
                </button>
              </div>
            )}
          </div>
        </nav>
      </aside>

      {/* Mobile Bottom Navigation (compact with safe-area inset) */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t-2 border-[#E5E5E5] flex items-center justify-around px-1.5 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] z-40"
        aria-label="Mobile navigation"
      >
        {navItems.slice(0, 5).map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              className={`flex items-center justify-center w-12 h-11 min-w-[44px] min-h-[44px] rounded-xl transition-colors cursor-pointer border-2 ${
                isActive
                  ? 'bg-[#DDF4FF] border-[#84D8FF] text-[#1CB0F6]'
                  : 'border-transparent text-[#AFAFAF]'
              }`}
              aria-label={item.label}
            >
              <span style={{ color: isActive ? '#1CB0F6' : item.color }}>{item.icon}</span>
            </button>
          );
        })}
        <button
          onClick={() => onSelectTab('profile')}
          className={`flex items-center justify-center w-12 h-11 min-w-[44px] min-h-[44px] rounded-xl transition-colors cursor-pointer border-2 ${
            activeTab === 'profile'
              ? 'bg-[#DDF4FF] border-[#84D8FF] text-[#1CB0F6]'
              : 'border-transparent text-[#CE82FF]'
          }`}
          aria-label={strings.nav.profile}
        >
          <User className="w-6 h-6" strokeWidth={2.5} />
        </button>
      </nav>
    </>
  );
};

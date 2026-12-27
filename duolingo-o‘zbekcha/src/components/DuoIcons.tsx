import React from 'react';
import { CourseId } from '../types/duo';

export const UzbekFlagIcon: React.FC<{ className?: string }> = ({ className = 'w-8 h-6' }) => (
  <svg viewBox="0 0 36 24" className={`${className} rounded-[5px] overflow-hidden shrink-0 shadow-[0_1px_0_rgba(0,0,0,0.12)]`} aria-hidden="true">
    <rect width="36" height="8" y="0" fill="#0099B5" />
    <rect width="36" height="0.8" y="7.6" fill="#CE1126" />
    <rect width="36" height="7.6" y="8.2" fill="#FFFFFF" />
    <rect width="36" height="0.8" y="15.8" fill="#CE1126" />
    <rect width="36" height="8" y="16.4" fill="#1EB53A" />
    {/* Crescent */}
    <circle cx="5.2" cy="3.9" r="2.1" fill="#FFFFFF" />
    <circle cx="5.9" cy="3.9" r="1.75" fill="#0099B5" />
    {/* 12 crisp stars (3 rows) */}
    <g fill="#FFFFFF">
      <circle cx="10.8" cy="2.1" r="0.45" />
      <circle cx="12.5" cy="2.1" r="0.45" />
      <circle cx="14.2" cy="2.1" r="0.45" />
      <circle cx="9.1" cy="3.8" r="0.45" />
      <circle cx="10.8" cy="3.8" r="0.45" />
      <circle cx="12.5" cy="3.8" r="0.45" />
      <circle cx="14.2" cy="3.8" r="0.45" />
      <circle cx="7.4" cy="5.5" r="0.45" />
      <circle cx="9.1" cy="5.5" r="0.45" />
      <circle cx="10.8" cy="5.5" r="0.45" />
      <circle cx="12.5" cy="5.5" r="0.45" />
      <circle cx="14.2" cy="5.5" r="0.45" />
    </g>
  </svg>
);

export const EnglishFlagIcon: React.FC<{ className?: string }> = ({ className = 'w-8 h-6' }) => (
  <svg viewBox="0 0 36 24" className={`${className} rounded-[5px] overflow-hidden shrink-0 shadow-[0_1px_0_rgba(0,0,0,0.12)]`} aria-hidden="true">
    <rect width="36" height="24" fill="#1C54B2" />
    <g fill="#FFFFFF">
      <rect y="1.85" width="36" height="1.85" />
      <rect y="5.55" width="36" height="1.85" />
      <rect y="9.25" width="36" height="1.85" />
      <rect y="12.95" width="36" height="1.85" />
      <rect y="16.65" width="36" height="1.85" />
      <rect y="20.35" width="36" height="1.85" />
    </g>
    <g fill="#FF4B4B">
      <rect y="0" width="36" height="1.85" />
      <rect y="3.7" width="36" height="1.85" />
      <rect y="7.4" width="36" height="1.85" />
      <rect y="11.1" width="36" height="1.85" />
      <rect y="14.8" width="36" height="1.85" />
      <rect y="18.5" width="36" height="1.85" />
      <rect y="22.15" width="36" height="1.85" />
    </g>
    <rect width="15" height="12.95" fill="#1F4A9C" />
    <g fill="#FFFFFF">
      <circle cx="3" cy="2.6" r="0.8" />
      <circle cx="7.5" cy="2.6" r="0.8" />
      <circle cx="12" cy="2.6" r="0.8" />
      <circle cx="5.25" cy="5.2" r="0.8" />
      <circle cx="9.75" cy="5.2" r="0.8" />
      <circle cx="3" cy="7.8" r="0.8" />
      <circle cx="7.5" cy="7.8" r="0.8" />
      <circle cx="12" cy="7.8" r="0.8" />
      <circle cx="5.25" cy="10.4" r="0.8" />
      <circle cx="9.75" cy="10.4" r="0.8" />
    </g>
  </svg>
);

export const CourseFlag: React.FC<{ courseId: CourseId; className?: string }> = ({
  courseId,
  className = 'w-8 h-6',
}) => (courseId === 'uz' ? <UzbekFlagIcon className={className} /> : <EnglishFlagIcon className={className} />);

export const DuoOwlMascot: React.FC<{
  mood?: 'idle' | 'happy' | 'sad' | 'wave';
  className?: string;
}> = ({ mood = 'idle', className = 'w-28 h-28' }) => (
  <svg viewBox="0 0 120 120" className={`${className} select-none`} aria-hidden="true">
    {/* Shadow */}
    <ellipse cx="60" cy="106" rx="34" ry="8" fill="#E5E5E5" />
    {/* Feet */}
    <path d="M41 96 L46 105" stroke="#FF9600" strokeWidth="8" strokeLinecap="round" />
    <path d="M79 96 L74 105" stroke="#FF9600" strokeWidth="8" strokeLinecap="round" />

    <g className={mood === 'idle' || mood === 'happy' || mood === 'wave' ? 'animate-duo-owl' : ''}>
      {/* Left wing */}
      <path
        d="M23 50 C10 62, 11 82, 27 83 C32 83, 35 76, 35 66 Z"
        fill="#58CC02"
        className={mood === 'wave' || mood === 'happy' ? 'animate-duo-wing' : ''}
      />
      {/* Right wing */}
      <path d="M97 50 C110 62, 109 82, 93 83 C88 83, 85 76, 85 66 Z" fill="#58CC02" />

      {/* Body with ear tufts */}
      <path
        d="M26 31 C26 22, 34 17, 42 20 C48 22, 54 24, 60 24 C66 24, 72 22, 78 20 C86 17, 94 22, 94 31 L94 67 C94 90, 77 99, 60 99 C43 99, 26 90, 26 67 Z"
        fill="#58CC02"
      />
      {/* Lighter green face mask */}
      <path
        d="M32 45 C32 34, 41 29, 49 32 C54 34, 57 38, 60 38 C63 38, 66 34, 71 32 C79 29, 88 34, 88 45 C88 57, 81 66, 70 66 C65 66, 62 63, 60 61 C58 63, 55 66, 50 66 C39 66, 32 57, 32 45 Z"
        fill="#89E219"
      />
      {/* Belly feathers */}
      <ellipse cx="47" cy="83" rx="6" ry="3" fill="#89E219" />
      <ellipse cx="73" cy="83" rx="6" ry="3" fill="#89E219" />
      <ellipse cx="60" cy="88" rx="7" ry="3" fill="#89E219" />

      {/* Eyes */}
      {mood === 'happy' ? (
        <>
          <path d="M39 48 Q46 39 53 48" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" fill="none" />
          <path d="M67 48 Q74 39 81 48" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" fill="none" />
          <path d="M41 48 Q46 42 51 48" stroke="#3C3C3C" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M69 48 Q74 42 79 48" stroke="#3C3C3C" strokeWidth="4" strokeLinecap="round" fill="none" />
        </>
      ) : (
        <>
          <ellipse cx="46" cy="48" rx="11.5" ry="13.5" fill="#FFFFFF" />
          <ellipse cx="74" cy="48" rx="11.5" ry="13.5" fill="#FFFFFF" />
          <ellipse cx={mood === 'sad' ? 47 : 48} cy={mood === 'sad' ? 51 : 49} rx="5.5" ry="7" fill="#3C3C3C" />
          <ellipse cx={mood === 'sad' ? 73 : 72} cy={mood === 'sad' ? 51 : 49} rx="5.5" ry="7" fill="#3C3C3C" />
          <circle cx="49.5" cy="45.5" r="2.2" fill="#FFFFFF" />
          <circle cx="73.5" cy="45.5" r="2.2" fill="#FFFFFF" />
        </>
      )}

      {/* Eyebrow droop when sad */}
      {mood === 'sad' && (
        <>
          <path d="M37 38 L52 34" stroke="#58A700" strokeWidth="4" strokeLinecap="round" />
          <path d="M83 38 L68 34" stroke="#58A700" strokeWidth="4" strokeLinecap="round" />
        </>
      )}

      {/* Beak */}
      <path d="M52 57 Q60 51 68 57 Q63 66 60 68 Q57 66 52 57 Z" fill="#FFC800" />
      <path d="M55 60 Q60 66 65 60 Q60 72 55 60 Z" fill="#E7A601" opacity="0.55" />
    </g>
  </svg>
);

export const StreakFlameIcon: React.FC<{ active?: boolean; className?: string }> = ({
  active = false,
  className = 'w-6 h-6',
}) => (
  <svg viewBox="0 0 28 32" className={className} aria-hidden="true">
    <path
      d="M15.2 2 C15.2 2 24.5 9.6 24.5 19.2 C24.5 25.5 19.8 30 14 30 C8.2 30 3.5 25.5 3.5 19.2 C3.5 15.2 5.7 11.4 8.2 9 C8.2 12.2 10.1 13.8 11.5 14.3 C10.8 9.7 12.3 5.2 15.2 2 Z"
      fill={active ? '#FF9600' : '#E5E5E5'}
    />
    <path
      d="M14.2 13.5 C16.8 16.5 19 19.2 19 22.3 C19 25.5 16.8 27.6 14 27.6 C11.2 27.6 9 25.5 9 22.3 C9 20.1 10.4 17.8 11.9 16.5 C11.9 18 12.7 18.8 13.5 19 C13.2 17.1 13.5 15.1 14.2 13.5 Z"
      fill={active ? '#FFC800' : '#FFFFFF'}
      opacity={active ? 1 : 0.7}
    />
  </svg>
);

export const GemIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
    <path d="M14 2 L24 10 L14 26 L4 10 Z" fill="#1CB0F6" />
    <path d="M14 2 L24 10 L14 11 Z" fill="#70D6FF" />
    <path d="M14 2 L4 10 L14 11 Z" fill="#46C1FA" />
    <path d="M14 11 L24 10 L14 26 Z" fill="#1899D6" />
    <path d="M14 11 L4 10 L14 26 Z" fill="#1CB0F6" />
  </svg>
);

export const HeartIcon: React.FC<{ filled?: boolean; className?: string }> = ({
  filled = true,
  className = 'w-6 h-6',
}) => (
  <svg viewBox="0 0 28 26" className={className} aria-hidden="true">
    <path
      d="M14 24.2 C14 24.2 2.5 16.9 2.5 8.8 C2.5 4.5 5.8 1.5 9.6 1.5 C11.8 1.5 13.3 2.7 14 4.1 C14.7 2.7 16.2 1.5 18.4 1.5 C22.2 1.5 25.5 4.5 25.5 8.8 C25.5 16.9 14 24.2 14 24.2 Z"
      fill={filled ? '#FF4B4B' : '#E5E5E5'}
    />
    {filled && <circle cx="8.2" cy="7.5" r="2.1" fill="#FF9E9E" />}
  </svg>
);

export const ChestSvg: React.FC<{ opened?: boolean; locked?: boolean; className?: string }> = ({
  opened = false,
  locked = false,
  className = 'w-14 h-12',
}) => (
  <svg viewBox="0 0 64 56" className={className} aria-hidden="true">
    <rect
      x="6"
      y={opened ? '22' : '18'}
      width="52"
      height="30"
      rx="6"
      fill={locked ? '#CFCFCF' : opened ? '#E7A601' : '#CD7900'}
    />
    <rect
      x="6"
      y={opened ? '10' : '12'}
      width="52"
      height={opened ? '14' : '16'}
      rx="6"
      fill={locked ? '#E5E5E5' : '#FFC800'}
    />
    <rect x="6" y="26" width="52" height="5" fill={locked ? '#B5B5B5' : '#A45F00'} />
    <rect x="27" y="20" width="10" height="14" rx="3" fill={locked ? '#AFAFAF' : '#FFF2AA'} />
    <circle cx="32" cy="27" r="2.2" fill={locked ? '#777777' : '#A45F00'} />
  </svg>
);

export const ShieldLockIcon: React.FC<{ className?: string }> = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 56 60" className={className} aria-hidden="true">
    <path
      d="M28 3 L50 11 V28 C50 42 40 52 28 57 C16 52 6 42 6 28 V11 Z"
      fill="#E5E5E5"
    />
    <path
      d="M28 8 L45 14.5 V27.5 C45 38.5 37.5 46.5 28 51 C18.5 46.5 11 38.5 11 27.5 V14.5 Z"
      fill="#D4D4D4"
    />
    <rect x="20" y="27" width="16" height="13" rx="3" fill="#AFAFAF" />
    <path d="M23 27 V22 C23 19.2 25.2 17 28 17 C30.8 17 33 19.2 33 22 V27" stroke="#AFAFAF" strokeWidth="3.5" fill="none" />
  </svg>
);

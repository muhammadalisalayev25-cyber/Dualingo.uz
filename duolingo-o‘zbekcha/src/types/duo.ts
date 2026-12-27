export type UiLanguage = 'uz' | 'en';
export type CourseId = 'uz' | 'en';
export type NavTab = 'learn' | 'sounds' | 'leaderboard' | 'quests' | 'shop' | 'profile';

export type NodeType = 'skill' | 'chest' | 'radio' | 'practice' | 'story' | 'unit_review';

export type ExerciseType = 'word_bank' | 'multiple_choice' | 'match_pairs' | 'fill_blank' | 'listening';

export interface LocalizedText {
  uz: string;
  en: string;
}

export interface WordBankExercise {
  id: string;
  type: 'word_bank';
  prompt: LocalizedText;
  sourceText: string;
  sourceLang: CourseId;
  translationHint?: LocalizedText;
  answer: string[];
  bank: string[];
  acceptedAnswers?: string[][];
}

export interface MultipleChoiceExercise {
  id: string;
  type: 'multiple_choice';
  prompt: LocalizedText;
  questionText: string;
  sourceLang?: CourseId;
  options: {
    id: string;
    label: string;
    sublabel?: string;
    badge?: string;
  }[];
  correctOptionId: string;
}

export interface MatchPairsExercise {
  id: string;
  type: 'match_pairs';
  prompt: LocalizedText;
  pairs: {
    id: string;
    left: string;
    right: string;
  }[];
}

export interface FillBlankExercise {
  id: string;
  type: 'fill_blank';
  prompt: LocalizedText;
  sentenceBefore: string;
  sentenceAfter: string;
  translationHint: LocalizedText;
  options: string[];
  correctAnswer: string;
}

export interface ListeningExercise {
  id: string;
  type: 'listening';
  prompt: LocalizedText;
  audioText: string;
  audioLang: CourseId;
  displaySlow?: boolean;
  answer: string[];
  bank: string[];
  translationNote: LocalizedText;
}

export type Exercise =
  | WordBankExercise
  | MultipleChoiceExercise
  | MatchPairsExercise
  | FillBlankExercise
  | ListeningExercise;

export interface LessonNode {
  id: string;
  unitId: string;
  type: NodeType;
  title: LocalizedText;
  xpReward: number;
  gemReward?: number;
  offsetPx: number;
  marginTopPx: number;
  exercises?: Exercise[];
}

export interface GuidebookPhrase {
  phrase: string;
  pronunciation: string;
  meaning: LocalizedText;
  lang: CourseId;
}

export interface GuidebookTip {
  title: LocalizedText;
  body: LocalizedText;
  examples: { left: string; right: string }[];
}

export interface UnitGuidebook {
  summary: LocalizedText;
  phrases: GuidebookPhrase[];
  tips: GuidebookTip[];
}

export interface CourseUnit {
  id: string;
  sectionNumber: number;
  unitNumber: number;
  color: string;
  colorDark: string;
  bgTint: string;
  title: LocalizedText;
  description: LocalizedText;
  nodes: LessonNode[];
  guidebook: UnitGuidebook;
}

export interface SoundItem {
  letter: string;
  ipa: string;
  name: string;
  exampleWord: string;
  exampleMeaning: LocalizedText;
  category: 'vowel' | 'consonant' | 'digraph';
  tip: LocalizedText;
  audioSample: string;
}

export interface CourseData {
  id: CourseId;
  name: LocalizedText;
  nativeName: string;
  shortLabel: string;
  description: LocalizedText;
  nextSectionTitle: LocalizedText;
  nextSectionUnit: LocalizedText;
  nextSectionDesc: LocalizedText;
  units: CourseUnit[];
  sounds: SoundItem[];
}

export interface DailyQuest {
  id: string;
  title: LocalizedText;
  target: number;
  metric: 'xp' | 'lessons' | 'perfect';
  gemReward: number;
}

export interface UserState {
  uiLanguage: UiLanguage;
  activeCourse: CourseId;
  profileName: string;
  profileHandle: string;
  xp: number;
  todayXp: number;
  todayLessons: number;
  todayPerfectLessons: number;
  streak: number;
  streakFrozen: boolean;
  gems: number;
  hearts: number;
  maxHearts: number;
  doubleXpLessons: number;
  soundEnabled: boolean;
  completedNodeIds: string[];
  claimedChestIds: string[];
  claimedQuestIds: string[];
  lastStudyDate: string;
  section2Unlocked: Record<CourseId, boolean>;
}

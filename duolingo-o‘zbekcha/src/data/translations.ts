import { UiLanguage } from '../types/duo';

export interface UiStrings {
  nav: {
    learn: string;
    sounds: string;
    leaderboard: string;
    quests: string;
    shop: string;
    profile: string;
    more: string;
  };
  moreMenu: {
    uiLanguage: string;
    uzbek: string;
    english: string;
    soundEffects: string;
    on: string;
    off: string;
    resetProgress: string;
  };
  topbar: {
    coursesTitle: string;
    streakTitle: string;
    streakDesc: string;
    streakFrozenBadge: string;
    gemsTitle: string;
    gemsDesc: string;
    goToShop: string;
    heartsTitle: string;
    heartsFull: string;
    heartsMissing: string;
    refillHearts: string;
  };
  rightPanel: {
    unlockLeaderboards: string;
    unlockLeaderboardsDesc: (remaining: number) => string;
    viewLeaderboards: string;
    leaderboardsUnlockedDesc: string;
    dailyQuests: string;
    viewAll: string;
    claim: string;
    claimed: string;
    createProfileTitle: string;
    createProfileBtn: string;
    signInBtn: string;
    savedProfileTitle: string;
    viewProfileBtn: string;
    footer: string[];
  };
  path: {
    section: string;
    unit: string;
    guidebook: string;
    start: string;
    review: string;
    completed: string;
    locked: string;
    jumpHere: string;
    upNext: string;
    chestRewardTitle: string;
    chestRewardDesc: (gems: number) => string;
    chestClaimed: string;
    jumpSuccessTitle: string;
    jumpSuccessDesc: string;
    nodeTypes: {
      skill: string;
      chest: string;
      radio: string;
      practice: string;
      story: string;
      unit_review: string;
    };
    lockedTooltip: string;
  };
  lesson: {
    check: string;
    continue: string;
    skip: string;
    finish: string;
    great: string;
    awesome: string;
    correctAnswerIs: string;
    typeHint: string;
    tapWhatYouHear: string;
    listenBtn: string;
    slowBtn: string;
    matchPromptHint: string;
    noHeartsTitle: string;
    noHeartsDesc: string;
    refillNow: (cost: number) => string;
    leaveLesson: string;
    confirmExitTitle: string;
    confirmExitDesc: string;
    keepLearning: string;
    quit: string;
    completeTitle: string;
    completeSubtitle: string;
    totalXp: string;
    accuracy: string;
    gemsEarned: string;
    doubleXpActive: string;
    notEnoughGems: string;
  };
  guidebook: {
    title: string;
    keyPhrases: string;
    grammarTips: string;
    close: string;
    listen: string;
  };
  sounds: {
    title: string;
    subtitle: string;
    vowels: string;
    consonants: string;
    digraphs: string;
    tapToHear: string;
    example: string;
    practiceTitle: string;
    practiceDesc: string;
    startSoundQuiz: string;
    whichSoundPrompt: string;
    nextLetter: string;
    closeQuiz: string;
  };
  leaderboard: {
    title: string;
    leagueName: string;
    subtitle: string;
    lockedTitle: string;
    lockedDesc: (remaining: number) => string;
    startLessonBtn: string;
    you: string;
    xpUnit: string;
  };
  quests: {
    title: string;
    subtitle: string;
    resetsDaily: string;
    claimReward: string;
    completedLabel: string;
    bonusTitle: string;
    bonusDesc: string;
  };
  shop: {
    title: string;
    subtitle: string;
    balance: string;
    heartRefillTitle: string;
    heartRefillDesc: string;
    heartFull: string;
    streakFreezeTitle: string;
    streakFreezeDesc: string;
    equipped: string;
    doubleXpTitle: string;
    doubleXpDesc: string;
    activeLessons: (count: number) => string;
    buyBtn: (cost: number) => string;
    notEnoughGems: string;
    purchasedToast: string;
  };
  profile: {
    title: string;
    editProfile: string;
    save: string;
    cancel: string;
    nameLabel: string;
    handleLabel: string;
    statsTitle: string;
    dayStreak: string;
    totalXp: string;
    gemsLabel: string;
    lessonsDone: string;
    settingsTitle: string;
    uiLanguageLabel: string;
    uiLanguageDesc: string;
    activeCourseLabel: string;
    coursesTitle: string;
    activeBadge: string;
    switchBtn: string;
    resetTitle: string;
    resetDesc: string;
    resetBtn: string;
    resetConfirmTitle: string;
    resetConfirmDesc: string;
  };
  auth: {
    createTitle: string;
    createSubtitle: string;
    signInTitle: string;
    signInSubtitle: string;
    continueWithGoogle: string;
    signingIn: string;
    alreadyHaveAccount: string;
    noAccountYet: string;
    benefits: string[];
    popupClosedError: string;
    genericError: string;
    signedInToast: string;
    signedOutToast: string;
    signOutBtn: string;
    guestBadge: string;
    syncedLabel: string;
    syncingLabel: string;
    accountCardTitle: string;
    accountCardDesc: string;
  };
}

export const UI_STRINGS: Record<UiLanguage, UiStrings> = {
  uz: {
    nav: {
      learn: 'O‘rganish',
      sounds: 'Tovushlar',
      leaderboard: 'Reyting',
      quests: 'Vazifalar',
      shop: 'Do‘kon',
      profile: 'Profil',
      more: 'Yana',
    },
    moreMenu: {
      uiLanguage: 'Interfeys tili',
      uzbek: 'O‘zbekcha',
      english: 'English',
      soundEffects: 'Ovoz effektlari',
      on: 'Yoqilgan',
      off: 'O‘chirilgan',
      resetProgress: 'Natijalarni tozalash',
    },
    topbar: {
      coursesTitle: 'Kurslarim',
      streakTitle: 'Kunlik ketma-ketlik',
      streakDesc: 'Olovni saqlab qolish uchun har kuni kamida bitta dars bajaring!',
      streakFrozenBadge: 'Muzlatish himoyasi faol',
      gemsTitle: 'Olmoslar',
      gemsDesc: 'Olmoslardan do‘konda yurak to‘ldirish va kuchaytirgichlar uchun foydalaning.',
      goToShop: 'Do‘konga o‘tish',
      heartsTitle: 'Yuraklar',
      heartsFull: 'Sizda barcha yuraklar to‘liq!',
      heartsMissing: 'Xato javoblarda bitta yurak kamayadi.',
      refillHearts: 'Yuraklarni to‘ldirish',
    },
    rightPanel: {
      unlockLeaderboards: 'Reytingni oching!',
      unlockLeaderboardsDesc: (remaining) =>
        `Musobaqani boshlash uchun yana ${remaining} ta dars bajaring`,
      viewLeaderboards: 'Reytingni ko‘rish',
      leaderboardsUnlockedDesc: 'Bronza ligasida raqobatlashyapsiz',
      dailyQuests: 'Kunlik vazifalar',
      viewAll: 'Barchasi',
      claim: 'Olish',
      claimed: 'Olindi',
      createProfileTitle: 'Natijalaringizni saqlash uchun profil yarating!',
      createProfileBtn: 'Profil yaratish',
      signInBtn: 'Kirish',
      savedProfileTitle: 'Sizning profilingiz',
      viewProfileBtn: 'Profilni ochish',
      footer: ['Haqida', 'Blog', 'Do‘kon', 'Samaradorlik', 'Shartlar', 'Maxfiylik'],
    },
    path: {
      section: 'BO‘LIM',
      unit: 'MAVZU',
      guidebook: 'Qo‘llanma',
      start: 'BOSHLASH',
      review: 'TAKRORLASH',
      completed: 'Tugallangan',
      locked: 'Qulflangan',
      jumpHere: 'Bu yerga o‘tish?',
      upNext: 'Keyingisi',
      chestRewardTitle: 'Sandiq ochildi!',
      chestRewardDesc: (gems) => `Tabriklaymiz! Siz ${gems} ta olmos oldingiz.`,
      chestClaimed: 'Olingan',
      jumpSuccessTitle: '2-bo‘lim ochildi!',
      jumpSuccessDesc: 'Yangi mavzularga bemalol o‘tishingiz mumkin.',
      nodeTypes: {
        skill: 'Dars',
        chest: 'Mukofot sandig‘i',
        radio: 'Radio tinglash',
        practice: 'Mashq qilish',
        story: 'Hikoya',
        unit_review: 'Mavzu yakuni',
      },
      lockedTooltip: 'Bu bosqichni ochish uchun oldingi darslarni yakunlang!',
    },
    lesson: {
      check: 'Tekshirish',
      continue: 'Davom etish',
      skip: 'O‘tkazib yuborish',
      finish: 'Yakunlash',
      great: 'Ajoyib!',
      awesome: 'Zo‘r javob!',
      correctAnswerIs: 'To‘g‘ri javob:',
      typeHint: 'So‘zlarni tanlab tarjima tuzing',
      tapWhatYouHear: 'Eshitganingizni yig‘ing',
      listenBtn: 'Tinglash',
      slowBtn: 'Sekin',
      matchPromptHint: 'Mos keladigan juftliklarni bosing',
      noHeartsTitle: 'Yuraklaringiz tugadi!',
      noHeartsDesc: 'Darsni davom ettirish uchun yuraklaringizni olmos evaziga to‘ldiring.',
      refillNow: (cost) => `To‘ldirish (${cost} olmos)`,
      leaveLesson: 'Chiqish',
      confirmExitTitle: 'Darsdan chiqmoqchimisiz?',
      confirmExitDesc: 'Hozir chiqsangiz, ushbu darsdagi natijalar saqlanmaydi.',
      keepLearning: 'Davom etish',
      quit: 'Darsdan chiqish',
      completeTitle: 'Dars yakunlandi!',
      completeSubtitle: 'Har bir kichik qadam katta natijaga olib keladi.',
      totalXp: 'Jami XP',
      accuracy: 'Aniqlik',
      gemsEarned: 'Olmoslar',
      doubleXpActive: '2x XP kuchaytirgich qo‘llandi!',
      notEnoughGems: 'Olmoslar yetarli emas',
    },
    guidebook: {
      title: 'Mavzu qo‘llanmasi',
      keyPhrases: 'Asosiy iboralar',
      grammarTips: 'Grammatika va qoidalar',
      close: 'Yopish',
      listen: 'Tinglash',
    },
    sounds: {
      title: 'Tovushlar va alifbo',
      subtitle: 'Harflarni bosing, talaffuzini tinglang va misollar bilan o‘rganing.',
      vowels: 'Unli tovushlar',
      consonants: 'Undosh tovushlar',
      digraphs: 'Maxsus harf birikmalari',
      tapToHear: 'Tinglash uchun bosing',
      example: 'Misol',
      practiceTitle: 'Talaffuzni sinab ko‘ring',
      practiceDesc: 'Tovushni tinglab, to‘g‘ri harfni toping va eslab qolishni mustahkamlang.',
      startSoundQuiz: 'Mashqni boshlash',
      whichSoundPrompt: 'Qaysi harf yoki tovush aytildi?',
      nextLetter: 'Keyingi',
      closeQuiz: 'Yopish',
    },
    leaderboard: {
      title: 'Bronza ligasi',
      leagueName: 'Bronza ligasi',
      subtitle: 'Eng faol o‘quvchilar orasida yuqoriga ko‘tariling',
      lockedTitle: 'Reytingni ochish uchun dars bajaring',
      lockedDesc: (remaining) =>
        `Boshqa o‘quvchilar bilan musobaqalashish uchun yana ${remaining} ta dars tugating.`,
      startLessonBtn: 'Darslarga qaytish',
      you: 'Siz',
      xpUnit: 'XP',
    },
    quests: {
      title: 'Kunlik vazifalar',
      subtitle: 'Vazifalarni bajarib, qo‘shimcha olmoslarga ega bo‘ling.',
      resetsDaily: 'Har kuni yangilanadi',
      claimReward: 'Mukofotni olish',
      completedLabel: 'Bajarildi',
      bonusTitle: 'Oylik chaqiriq',
      bonusDesc: 'O‘zbek va ingliz tillarini muntazam o‘rganib borib, maqsadingizga erishing.',
    },
    shop: {
      title: 'Do‘kon',
      subtitle: 'Yig‘gan olmoslaringizni foydali kuchaytirgichlarga sarflang.',
      balance: 'Hisobingizda',
      heartRefillTitle: 'Yuraklarni to‘ldirish',
      heartRefillDesc: 'Barcha 5 ta yuragingizni darhol qayta tiklang.',
      heartFull: 'To‘liq',
      streakFreezeTitle: 'Olovni muzlatish',
      streakFreezeDesc: 'Bir kun dars o‘tkazib yuborsangiz ham, ketma-ketlik saqlanadi.',
      equipped: 'Faol',
      doubleXpTitle: '2x XP kuchaytirgich',
      doubleXpDesc: 'Keyingi 2 ta dars uchun ikki barobar ko‘p XP oling.',
      activeLessons: (count) => `${count} ta dars qoldi`,
      buyBtn: (cost) => `${cost} olmos`,
      notEnoughGems: 'Olmoslar yetarli emas',
      purchasedToast: 'Muvaffaqiyatli xarid qilindi!',
    },
    profile: {
      title: 'Profil',
      editProfile: 'Tahrirlash',
      save: 'Saqlash',
      cancel: 'Bekor qilish',
      nameLabel: 'Ismingiz',
      handleLabel: 'Foydalanuvchi nomi',
      statsTitle: 'Statistika',
      dayStreak: 'Kun ketma-ket',
      totalXp: 'Jami XP',
      gemsLabel: 'Olmoslar',
      lessonsDone: 'Bajarilgan darslar',
      settingsTitle: 'Til va sozlamalar',
      uiLanguageLabel: 'Interfeys tili',
      uiLanguageDesc: 'Ilovaning barcha menyu va tugmalar tilini tanlang.',
      activeCourseLabel: 'Hozirgi kurs',
      coursesTitle: 'Kurslar',
      activeBadge: 'Tanlangan',
      switchBtn: 'Tanlash',
      resetTitle: 'Natijalarni boshidan boshlash',
      resetDesc: 'Barcha XP, tugallangan darslar va olmoslar dastlabki holatga qaytadi.',
      resetBtn: 'Tozalash',
      resetConfirmTitle: 'Natijalarni tozalashni tasdiqlaysizmi?',
      resetConfirmDesc: 'Barcha jarayoningiz o‘chirilib, boshidan boshlanadi.',
    },
    auth: {
      createTitle: 'Akaunt ochish',
      createSubtitle: 'Natijalaringiz, XP va kunlik ketma-ketlikni barcha qurilmalarda saqlang.',
      signInTitle: 'Tizimga kirish',
      signInSubtitle: 'Saqlangan profilingiz va darslaringizga qayting.',
      continueWithGoogle: 'Google orqali davom etish',
      signingIn: 'Kirilmoqda...',
      alreadyHaveAccount: 'Akauntingiz bormi?',
      noAccountYet: 'Akauntingiz yo‘qmi?',
      benefits: [
        'Barcha darslar, XP va olmoslar bulutda saqlanadi',
        'Istalgan telefon yoki kompyuterdan davom eting',
        'Shaxsiy profil va kunlik ketma-ketlik himoyasi',
      ],
      popupClosedError: 'Kirish oynasi yopildi. Qayta urinib ko‘ring.',
      genericError: 'Kirishda xatolik yuz berdi. Qayta urinib ko‘ring.',
      signedInToast: 'Akauntga muvaffaqiyatli kirdingiz!',
      signedOutToast: 'Akauntdan chiqdingiz.',
      signOutBtn: 'Chiqish',
      guestBadge: 'Mehmon rejimi',
      syncedLabel: 'Bulutda saqlangan',
      syncingLabel: 'Saqlanmoqda...',
      accountCardTitle: 'Akaunt oching va natijangizni saqlang',
      accountCardDesc: 'Google orqali bir bosishda ro‘yxatdan o‘ting.',
    },
  },
  en: {
    nav: {
      learn: 'Learn',
      sounds: 'Sounds',
      leaderboard: 'Leaderboards',
      quests: 'Quests',
      shop: 'Shop',
      profile: 'Profile',
      more: 'More',
    },
    moreMenu: {
      uiLanguage: 'Interface language',
      uzbek: 'O‘zbekcha',
      english: 'English',
      soundEffects: 'Sound effects',
      on: 'On',
      off: 'Off',
      resetProgress: 'Reset progress',
    },
    topbar: {
      coursesTitle: 'My courses',
      streakTitle: 'Daily streak',
      streakDesc: 'Complete at least one lesson each day to keep your streak alive!',
      streakFrozenBadge: 'Streak Freeze active',
      gemsTitle: 'Gems',
      gemsDesc: 'Spend gems in the shop to refill hearts and unlock power-ups.',
      goToShop: 'Go to Shop',
      heartsTitle: 'Hearts',
      heartsFull: 'You have full hearts!',
      heartsMissing: 'Each mistake costs one heart.',
      refillHearts: 'Refill hearts',
    },
    rightPanel: {
      unlockLeaderboards: 'Unlock Leaderboards!',
      unlockLeaderboardsDesc: (remaining) =>
        `Complete ${remaining} more lesson${remaining === 1 ? '' : 's'} to start competing`,
      viewLeaderboards: 'View Leaderboards',
      leaderboardsUnlockedDesc: 'Competing in the Bronze League',
      dailyQuests: 'Daily Quests',
      viewAll: 'View all',
      claim: 'Claim',
      claimed: 'Claimed',
      createProfileTitle: 'Create a profile to save your progress!',
      createProfileBtn: 'Create a profile',
      signInBtn: 'Sign in',
      savedProfileTitle: 'Your profile',
      viewProfileBtn: 'Open profile',
      footer: ['About', 'Blog', 'Store', 'Efficacy', 'Terms', 'Privacy'],
    },
    path: {
      section: 'SECTION',
      unit: 'UNIT',
      guidebook: 'Guidebook',
      start: 'START',
      review: 'REVIEW',
      completed: 'Completed',
      locked: 'Locked',
      jumpHere: 'Jump here?',
      upNext: 'Up next',
      chestRewardTitle: 'Chest unlocked!',
      chestRewardDesc: (gems) => `Nice work! You earned ${gems} gems.`,
      chestClaimed: 'Opened',
      jumpSuccessTitle: 'Section 2 unlocked!',
      jumpSuccessDesc: 'You can now explore the next chapter of lessons.',
      nodeTypes: {
        skill: 'Lesson',
        chest: 'Treasure chest',
        radio: 'Radio listening',
        practice: 'Practice',
        story: 'Story',
        unit_review: 'Unit Review',
      },
      lockedTooltip: 'Complete the previous lessons to unlock this step!',
    },
    lesson: {
      check: 'Check',
      continue: 'Continue',
      skip: 'Skip',
      finish: 'Finish',
      great: 'Great job!',
      awesome: 'Awesome!',
      correctAnswerIs: 'Correct solution:',
      typeHint: 'Tap the words to build the translation',
      tapWhatYouHear: 'Tap what you hear',
      listenBtn: 'Listen',
      slowBtn: 'Slow',
      matchPromptHint: 'Tap matching pairs',
      noHeartsTitle: 'You ran out of hearts!',
      noHeartsDesc: 'Refill your hearts with gems to keep going with this lesson.',
      refillNow: (cost) => `Refill (${cost} gems)`,
      leaveLesson: 'Exit',
      confirmExitTitle: 'Wait, leave this lesson?',
      confirmExitDesc: 'You will lose progress in this lesson if you quit now.',
      keepLearning: 'Keep learning',
      quit: 'End session',
      completeTitle: 'Lesson complete!',
      completeSubtitle: 'Every small session builds lasting fluency.',
      totalXp: 'Total XP',
      accuracy: 'Accuracy',
      gemsEarned: 'Gems',
      doubleXpActive: '2x XP boost applied!',
      notEnoughGems: 'Not enough gems',
    },
    guidebook: {
      title: 'Unit Guidebook',
      keyPhrases: 'Key phrases',
      grammarTips: 'Grammar tips',
      close: 'Close',
      listen: 'Listen',
    },
    sounds: {
      title: 'Sounds and alphabet',
      subtitle: 'Tap any letter to hear its pronunciation and practice with examples.',
      vowels: 'Vowels',
      consonants: 'Consonants',
      digraphs: 'Special digraphs',
      tapToHear: 'Tap to listen',
      example: 'Example',
      practiceTitle: 'Test your ear',
      practiceDesc: 'Listen to a sound and pick the matching letter to build confidence.',
      startSoundQuiz: 'Start practice',
      whichSoundPrompt: 'Which letter or sound did you hear?',
      nextLetter: 'Next',
      closeQuiz: 'Close',
    },
    leaderboard: {
      title: 'Bronze League',
      leagueName: 'Bronze League',
      subtitle: 'Climb to the top among active learners',
      lockedTitle: 'Complete lessons to unlock',
      lockedDesc: (remaining) =>
        `Finish ${remaining} more lesson${remaining === 1 ? '' : 's'} to join this week's league.`,
      startLessonBtn: 'Back to lessons',
      you: 'You',
      xpUnit: 'XP',
    },
    quests: {
      title: 'Daily Quests',
      subtitle: 'Complete goals every day to earn extra gems.',
      resetsDaily: 'Resets daily',
      claimReward: 'Claim reward',
      completedLabel: 'Completed',
      bonusTitle: 'Learning habit',
      bonusDesc: 'Stay consistent across Uzbek and English courses to build your streak.',
    },
    shop: {
      title: 'Shop',
      subtitle: 'Use your earned gems for helpful power-ups.',
      balance: 'Balance',
      heartRefillTitle: 'Refill Hearts',
      heartRefillDesc: 'Restore all 5 hearts right away.',
      heartFull: 'Full',
      streakFreezeTitle: 'Streak Freeze',
      streakFreezeDesc: 'Protect your streak even if you miss a day.',
      equipped: 'Active',
      doubleXpTitle: '2x XP Boost',
      doubleXpDesc: 'Earn double XP on your next 2 lessons.',
      activeLessons: (count) => `${count} lesson${count === 1 ? '' : 's'} left`,
      buyBtn: (cost) => `${cost} gems`,
      notEnoughGems: 'Not enough gems',
      purchasedToast: 'Purchased successfully!',
    },
    profile: {
      title: 'Profile',
      editProfile: 'Edit',
      save: 'Save',
      cancel: 'Cancel',
      nameLabel: 'Display name',
      handleLabel: 'Username',
      statsTitle: 'Statistics',
      dayStreak: 'Day streak',
      totalXp: 'Total XP',
      gemsLabel: 'Gems',
      lessonsDone: 'Lessons done',
      settingsTitle: 'Language & preferences',
      uiLanguageLabel: 'Interface language',
      uiLanguageDesc: 'Choose the language used across menus and buttons.',
      activeCourseLabel: 'Active course',
      coursesTitle: 'Courses',
      activeBadge: 'Active',
      switchBtn: 'Switch',
      resetTitle: 'Reset all progress',
      resetDesc: 'Reset XP, completed lessons, streak, and gems back to default.',
      resetBtn: 'Reset',
      resetConfirmTitle: 'Reset your progress?',
      resetConfirmDesc: 'This clears your local progress and starts fresh.',
    },
    auth: {
      createTitle: 'Create your account',
      createSubtitle: 'Save your XP, streak, and completed lessons across every device.',
      signInTitle: 'Sign in',
      signInSubtitle: 'Pick up right where you left off.',
      continueWithGoogle: 'Continue with Google',
      signingIn: 'Signing in...',
      alreadyHaveAccount: 'Already have an account?',
      noAccountYet: 'New here?',
      benefits: [
        'All lessons, XP, and gems backed up in the cloud',
        'Continue seamlessly from any phone or computer',
        'Personal profile and protected daily streak',
      ],
      popupClosedError: 'Sign-in window was closed. Please try again.',
      genericError: 'Could not sign in right now. Please try again.',
      signedInToast: 'Signed in successfully!',
      signedOutToast: 'Signed out.',
      signOutBtn: 'Sign out',
      guestBadge: 'Guest mode',
      syncedLabel: 'Saved to cloud',
      syncingLabel: 'Saving...',
      accountCardTitle: 'Create an account to save progress',
      accountCardDesc: 'Sign up in one tap with Google.',
    },
  },
};

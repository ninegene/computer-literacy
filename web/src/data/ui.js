// Add a complete dictionary under a locale code when a language is ready to publish.
export const english = {
  home: 'Home',
  catalog: 'All lessons',
  settings: 'Settings',
  explore: 'Explore lessons',
  skip: 'Skip to content',
  tagline: 'Make sense of the technology around you.',
  free: 'Free to learn. Made for curious minds.',
  source: 'View source',
  allDevices: 'ALL DEVICES',
  lesson: 'LESSON',
  quickQuiz: 'QUICK QUIZ',
  version: 'VERSION',
  read: 'Let’s make sense of it.',
  everyday: 'In everyday life',
  practice: 'Take a moment',
  quizLabel: 'CHECK YOUR UNDERSTANDING',
  quizTitle: 'Check what you learned.',
  retry: 'Take your time. You can try again as often as you like.',
  check: 'Check answers →',
  confirmed: 'I finished this lesson',
  completionHelp:
    'Complete the lesson and get every quiz answer right to mark it complete.',
  progress: 'YOUR PROGRESS',
  ready: 'Ready when you are',
  progressHelp:
    'Finish the lesson and answer every question correctly to complete it.',
  goodToKnow: 'GOOD TO KNOW',
  progressStorage:
    'Your learning is saved in this browser. You can export a backup in Settings.',
  manage: 'Manage progress →',
  complete: 'Lesson complete. Nicely done!',
  completeShort: 'Lesson complete ✓',
  inProgress: 'In progress',
  passed: 'Quiz passed. Confirm you finished the lesson to complete it.',
  confirmedOnly: 'Lesson confirmed. Pass the quiz to complete it.',
  correct: 'Correct.',
  incorrect: 'Not quite.',
  scorePass: 'Quiz passed!',
  scoreRetry: 'Review the explanations and try again.',
  scoreOf: 'correct',
  watch: 'Watch and explore',
  videoIntro:
    'This optional video opens a YouTube player when you choose to load it.',
  loadVideo: 'Load video ↗',
  watchOn: 'Watch on YouTube ↗',
  back: '← Back to all lessons',
  next: 'Next lesson →',
  otherDevice: 'Using another device?',
  current: 'View the current lesson',
  revision: 'You are viewing this revision.',
};
export const localeMessages = { en: english };

export function resolveUi(language, catalog = localeMessages) {
  const candidate = catalog[language];
  if (!candidate)
    return { messages: english, language: 'en', fallback: language !== 'en' };
  for (const key of Object.keys(english)) {
    if (typeof candidate[key] !== 'string' || !candidate[key].trim())
      throw new Error(`Missing interface message ${key} for ${language}`);
  }
  return { messages: candidate, language, fallback: false };
}

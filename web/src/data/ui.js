// Add a complete dictionary under a locale code when a language is ready to publish.
export const english = {
  home: 'Home',
  catalog: 'All lessons',
  settings: 'Settings',
  about: 'About',
  skip: 'Skip to content',
  tagline: 'Make sense of the technology around you.',
  free: 'Free to learn. Made for curious minds.',
  source: 'View source',
  allDevices: 'All devices',
  version: 'Version',
  updated: 'Updated',
  contents: 'In this lesson',
  read: 'How it works',
  everyday: 'In everyday life',
  practice: 'Try it yourself',
  quizTitle: 'Quick quiz',
  retry: 'Take your time. You can try again as often as you like.',
  check: 'Check answers →',
  confirmed: 'I finished this lesson',
  completionHelp:
    'Complete the lesson and get every quiz answer right to mark it complete.',
  progress: 'Your progress',
  ready: 'Not started',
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
  watch: 'Optional video',
  videoIntro:
    'This optional video opens a YouTube player when you choose to load it.',
  loadVideo: 'Load video ↗',
  watchOn: 'Watch on YouTube ↗',
  back: '← Back to all lessons',
  next: 'Next lesson →',
  otherDevice: 'Using another device?',
  current: 'View the current lesson',
  revision: 'You are viewing this revision.',
  termHint:
    'Words with a dotted underline have a short explanation. Tap one to read it, then close it to carry on.',
  termClose: 'Close',
  termBack: 'Back to the lesson',
  termMore: 'Learn more (each link opens in a new window)',
  termEnglish: 'English',
  deeper: 'Go deeper',
  deeperHint:
    'Optional: more ideas and a picture. You do not need it to finish the lesson.',
  deeperEnglish: 'This section is in English.',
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

// Publish a translation only after its lesson text, quiz, and feedback have been reviewed.
// Each entry identifies an existing English revision and supplies translated content.
import { WRONG_COUNT } from './quiz-wrong.js';

export const translations = [];

function validWrong(list) {
  return (
    Array.isArray(list) &&
    list.length === WRONG_COUNT &&
    list.every((item) => typeof item === 'string' && item.trim())
  );
}

export function resolveTranslations(entries, revisions) {
  const seen = new Set();
  return entries.map((entry) => {
    const original = revisions.find(
      (lesson) => lesson.id === entry.id && lesson.version === entry.version,
    );
    if (!original)
      throw new Error(
        `Translation has no matching revision: ${entry.id} v${entry.version}`,
      );
    if (
      !/^[a-z]{2,3}(?:-[A-Z]{2})?$/.test(entry.language) ||
      entry.language === 'en'
    )
      throw new Error(`Invalid translation language: ${entry.language}`);
    const key = `${entry.language}:${entry.id}:${entry.version}`;
    if (seen.has(key)) throw new Error(`Duplicate translation: ${key}`);
    seen.add(key);
    for (const field of [
      'title',
      'body',
      'second',
      'question',
      'answer',
      'explanation',
      'detail',
      'activity',
    ]) {
      if (typeof entry[field] !== 'string' || !entry[field].trim())
        throw new Error(`Missing ${field} in ${entry.id} translation`);
    }
    if (!validWrong(entry.wrong))
      throw new Error(
        `Provide ${WRONG_COUNT} wrong answers in ${entry.id} translation`,
      );
    if (
      !Array.isArray(entry.extraQuestion) ||
      entry.extraQuestion.length !== 4 ||
      [0, 1, 3].some(
        (position) =>
          typeof entry.extraQuestion[position] !== 'string' ||
          !entry.extraQuestion[position].trim(),
      ) ||
      !validWrong(entry.extraQuestion[2])
    ) {
      throw new Error(`Missing second question in ${entry.id} translation`);
    }
    return {
      ...original,
      language: entry.language,
      title: entry.title,
      body: entry.body,
      second: entry.second,
      question: entry.question,
      answer: entry.answer,
      wrong: entry.wrong,
      explanation: entry.explanation,
      detail: entry.detail,
      activity: entry.activity,
      extraQuestion: entry.extraQuestion,
    };
  });
}

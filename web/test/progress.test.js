import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validRecord,
  mergeRecords,
  parseBackup,
} from '../src/scripts/progress.js';
import { lessons, milestones, revisions } from '../src/data/lessons.js';
import { activities } from '../src/data/activities.js';
import { details } from '../src/data/details.js';
import { keyTerms } from '../src/data/key-terms.js';
import { extraQuestions } from '../src/data/quiz-extra.js';
import { platformGuides } from '../src/data/platform-sources.js';

test('the V1 catalog has 49 unique lessons across 37 milestones', () => {
  assert.equal(lessons.length, 49);
  assert.equal(new Set(lessons.map((lesson) => lesson.id)).size, 49);
  assert.equal(milestones.length, 37);
  assert.equal(
    new Set(revisions.map((lesson) => `${lesson.id}:${lesson.version}`)).size,
    revisions.length,
  );
  for (const lesson of lessons) {
    assert.ok(
      lesson.body &&
        lesson.second &&
        lesson.question &&
        lesson.answer &&
        lesson.wrong?.length &&
        lesson.explanation,
    );
    assert.ok(
      activities[lesson.milestone],
      `Missing activity for ${lesson.milestone}`,
    );
    assert.ok(
      details[lesson.milestone],
      `Missing example for ${lesson.milestone}`,
    );
    assert.equal(
      keyTerms[lesson.milestone]?.length,
      2,
      `Missing key term for ${lesson.milestone}`,
    );
    assert.equal(
      extraQuestions[lesson.milestone]?.length,
      4,
      `Missing second question for ${lesson.milestone}`,
    );
    if (lesson.platform)
      assert.ok(
        platformGuides[lesson.milestone]?.[lesson.platform]?.url,
        `Missing vendor source for ${lesson.id}`,
      );
  }
});

test('interface dictionaries fall back transparently and reject incomplete entries', async () => {
  const { resolveUi, english } = await import('../src/data/ui.js');
  assert.deepEqual(resolveUi('es'), {
    messages: english,
    language: 'en',
    fallback: true,
  });
  assert.throws(() => resolveUi('es', { es: { home: 'Inicio' } }));
  assert.equal(
    resolveUi('es', { es: { ...english, home: 'Inicio' } }).messages.home,
    'Inicio',
  );
});

test('merges partial progress only within the same lesson and revision', () => {
  const first = {
    id: 'wifi-and-internet',
    version: 1,
    confirmed: true,
    passed: false,
  };
  const pass = { ...first, confirmed: false, passed: true };
  const next = { ...pass, version: 2 };
  assert.deepEqual(mergeRecords([first], [pass, next, pass]), [
    { ...first, passed: true },
    next,
  ]);
});

test('preserves records for lessons absent from the catalog', () => {
  const unknown = {
    id: 'future-lesson',
    version: 9,
    confirmed: true,
    passed: true,
  };
  assert.deepEqual(mergeRecords([], [unknown]), [unknown]);
  assert.equal(validRecord(unknown), true);
});

test('rejects malformed records', () => {
  assert.equal(
    validRecord({ id: '../bad', version: 1, confirmed: true, passed: true }),
    false,
  );
  assert.equal(
    validRecord({
      id: 'wifi-and-internet',
      version: 0,
      confirmed: true,
      passed: true,
    }),
    false,
  );
  assert.equal(
    validRecord({
      id: 'wifi-and-internet',
      version: 1,
      confirmed: 'true',
      passed: true,
    }),
    false,
  );
});

test('validates backups before merging with existing progress', () => {
  const existing = [
    { id: 'wifi-and-internet', version: 1, confirmed: true, passed: false },
  ];
  const backup = JSON.stringify({
    formatVersion: 1,
    records: [
      { id: 'wifi-and-internet', version: 1, confirmed: false, passed: true },
    ],
  });
  assert.deepEqual(mergeRecords(existing, parseBackup(backup)), [
    { ...existing[0], passed: true },
  ]);
  assert.throws(() => parseBackup('{invalid'));
  assert.throws(() =>
    parseBackup(JSON.stringify({ formatVersion: 2, records: [] })),
  );
  assert.deepEqual(existing, [
    { id: 'wifi-and-internet', version: 1, confirmed: true, passed: false },
  ]);
});

test('translations keep the identity and revision of their source lesson', async () => {
  const { resolveTranslations } = await import('../src/data/translations.js');
  const source = lessons[0];
  const translation = {
    id: source.id,
    version: source.version,
    language: 'es',
    title: 'Título',
    body: 'Texto',
    second: 'Más texto',
    question: 'Pregunta',
    answer: 'Sí',
    wrong: ['No', 'Tal vez', 'Nunca'],
    explanation: 'Explicación',
    detail: 'Ejemplo',
    activity: 'Actividad',
    extraQuestion: [
      'Otra pregunta',
      'Sí',
      ['No', 'Tal vez', 'Nunca'],
      'Explicación',
    ],
  };
  const [localized] = resolveTranslations([translation], revisions);
  assert.equal(localized.id, source.id);
  assert.equal(localized.version, source.version);
  assert.equal(localized.milestone, source.milestone);
  assert.throws(() =>
    resolveTranslations([{ ...translation, version: 999 }], revisions),
  );
  assert.throws(() =>
    resolveTranslations([{ ...translation, question: '' }], revisions),
  );
  assert.throws(() =>
    resolveTranslations([{ ...translation, wrong: 'No' }], revisions),
  );
  assert.throws(() =>
    resolveTranslations(
      [{ ...translation, extraQuestion: ['a', 'b', ['c'], 'd'] }],
      revisions,
    ),
  );
});

test('every quiz question has three distinct wrong answers and its own prompt', async () => {
  const { WRONG_COUNT, lessonWrong, milestoneWrong, platformExplanation } =
    await import('../src/data/quiz-wrong.js');
  const questions = [];
  for (const lesson of lessons) {
    const extra = extraQuestions[lesson.milestone];
    questions.push(
      { id: lesson.id, correct: lesson.answer, wrong: lesson.wrong },
      { id: lesson.milestone, correct: extra[1], wrong: extra[2] },
    );
    assert.notEqual(lesson.question, extra[0], `Repeated prompt: ${lesson.id}`);
    if (lesson.platform)
      assert.ok(platformExplanation[lesson.id], `No explanation: ${lesson.id}`);
  }
  for (const { id, correct, wrong } of questions) {
    assert.equal(wrong.length, WRONG_COUNT, `Wrong answer count: ${id}`);
    assert.equal(new Set(wrong).size, WRONG_COUNT, `Duplicate wrong: ${id}`);
    assert.ok(!wrong.includes(correct), `Correct answer repeated: ${id}`);
  }
  // No leftover entries for lessons or milestones that no longer exist.
  const lessonIds = new Set(lessons.map((lesson) => lesson.id));
  const milestoneIds = new Set(lessons.map((lesson) => lesson.milestone));
  for (const id of Object.keys(lessonWrong)) assert.ok(lessonIds.has(id), id);
  for (const id of Object.keys(milestoneWrong))
    assert.ok(milestoneIds.has(id), id);
  // The correct answer should not give itself away by being the longest.
  const longest = questions.filter(({ correct, wrong }) =>
    wrong.every((item) => correct.length > item.length),
  ).length;
  assert.ok(
    longest / questions.length < 0.4,
    `Correct answer is the longest in ${longest} of ${questions.length} questions`,
  );
});

test('platform lessons have a walkthrough, a common mistake and their own example and practice task', async () => {
  const { lessons } = await import('../src/data/lessons.js');
  for (const lesson of lessons.filter((item) => item.platform)) {
    assert.ok(lesson.steps?.length >= 4, `Too few steps: ${lesson.id}`);
    assert.ok(lesson.mistake, `Missing common mistake: ${lesson.id}`);
    assert.ok(lesson.detail, `Missing own example: ${lesson.id}`);
    assert.ok(lesson.activity, `Missing own practice task: ${lesson.id}`);
  }
});

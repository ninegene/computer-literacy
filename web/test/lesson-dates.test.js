import test from 'node:test';
import assert from 'node:assert/strict';

const root = '../src/data/';
const { lessons } = await import(`${root}lessons.js`);
const { lessonDates } = await import(`${root}lesson-dates.js`);

test('every lesson has a valid, past "updated" date and none is left over', () => {
  const today = new Date().toISOString().slice(0, 10);
  for (const lesson of lessons) {
    const date = lessonDates[lesson.id];
    assert.match(date ?? '', /^\d{4}-\d{2}-\d{2}$/, `date for ${lesson.id}`);
    assert.ok(
      !Number.isNaN(Date.parse(`${date}T00:00:00Z`)) &&
        new Date(`${date}T00:00:00Z`).toISOString().slice(0, 10) === date,
      `${lesson.id} date ${date} is not a real day`,
    );
    assert.ok(date <= today, `${lesson.id} date ${date} is in the future`);
    assert.equal(lesson.updated, date);
  }
  assert.deepEqual(
    Object.keys(lessonDates).sort(),
    lessons.map((lesson) => lesson.id).sort(),
  );
});

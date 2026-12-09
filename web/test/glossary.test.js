import test from 'node:test';
import assert from 'node:assert/strict';

const root = '../src/data/';
const { glossary, glossaryFor, markTerms, termsHtml, popupData } = await import(
  `${root}glossary.js`
);
const { lessons } = await import(`${root}lessons.js`);
const { extraQuestions } = await import(`${root}quiz-extra.js`);
const { details } = await import(`${root}details.js`);
const { activities } = await import(`${root}activities.js`);
const { keyTerms } = await import(`${root}key-terms.js`);

const english = glossaryFor('en');
const termsIn = (text) =>
  markTerms(text, english)
    .filter((part) => part.term)
    .map((part) => part.term);

test('glossary entries are complete and their links are safe', () => {
  const ids = new Set();
  for (const entry of glossary) {
    assert.match(entry.id, /^[a-z0-9-]+$/, entry.id);
    assert.ok(!ids.has(entry.id), `Duplicate id ${entry.id}`);
    ids.add(entry.id);
    assert.ok(entry.term.trim(), `${entry.id} needs a term`);
    assert.ok(
      entry.short.trim() && entry.short.length <= 260,
      `${entry.id} needs a short definition of at most 260 characters`,
    );
    assert.ok(entry.match?.length, `${entry.id} needs match patterns`);
    for (const paragraph of entry.more ?? [])
      assert.ok(paragraph.trim(), `${entry.id} has an empty paragraph`);
    if (entry.image)
      assert.ok(entry.image.src && entry.image.alt, `${entry.id} image`);
    for (const link of entry.links ?? []) {
      assert.ok(link.label?.trim(), `${entry.id} link needs a label`);
      assert.match(link.url, /^https:\/\/[^\s]+$/, `${entry.id} link`);
    }
  }
});

test('every glossary term is used somewhere in the lessons', () => {
  const found = new Set();
  const scan = (text) => termsIn(text).forEach((id) => found.add(id));
  for (const lesson of lessons) {
    const extra = lesson.extraQuestion ?? extraQuestions[lesson.milestone];
    [
      lesson.body,
      lesson.second,
      lesson.mistake,
      lesson.detail ?? details[lesson.milestone],
      lesson.activity ?? activities[lesson.milestone],
      lesson.question,
      lesson.answer,
      extra[0],
      extra[1],
      ...(lesson.steps ?? []),
      ...[].concat(lesson.wrong ?? [], extra[2]),
    ]
      .filter(Boolean)
      .forEach(scan);
  }
  for (const [, definition] of Object.values(keyTerms)) scan(definition);
  for (const entry of glossary)
    assert.ok(found.has(entry.id), `${entry.id} is not used in any lesson`);
});

test('a term is marked once per text, leftmost first, without overlap', () => {
  assert.deepEqual(
    markTerms('Your router uses DNS. A router helps.', english),
    [
      { text: 'Your ' },
      { text: 'router', term: 'router' },
      { text: ' uses ' },
      { text: 'DNS', term: 'dns' },
      { text: '. A router helps.' },
    ],
  );
  const used = new Set(['router']);
  assert.deepEqual(termsIn('Wi-Fi and Ethernet'), ['wifi', 'ethernet']);
  assert.deepEqual(
    markTerms('A router and Wi-Fi', english, used)
      .filter((part) => part.term)
      .map((part) => part.term),
    ['wifi'],
  );
  assert.ok(used.has('wifi'));
});

test('matching respects whole words and case rules', () => {
  assert.deepEqual(termsIn('The ram ran. Add more RAM.'), ['ram']);
  assert.deepEqual(termsIn('Wait a bit. Eight bits make a byte.'), [
    'bit',
    'byte',
  ]);
  assert.deepEqual(termsIn('Open iCloud Drive'), []);
  assert.deepEqual(termsIn('Write a prompt to the tool'), ['prompt']);
  assert.deepEqual(termsIn('An HTTPS page, not HTTP'), ['https']);
  assert.deepEqual(termsIn('Use a router-based setup'), []);
});

test('markup escapes text and never changes the words shown', () => {
  const html = termsHtml('Use <b>DNS</b> & a "router"', english);
  assert.ok(!html.includes('<b>'));
  assert.match(html, /^Use &lt;b&gt;<span class="term" data-term="dns">DNS/);
  for (const lesson of lessons) {
    const extra = lesson.extraQuestion ?? extraQuestions[lesson.milestone];
    for (const text of [
      lesson.answer,
      ...[].concat(lesson.wrong ?? [], extra[2]),
    ]) {
      const plain = termsHtml(text, english)
        .replace(/<[^>]+>/g, '')
        .replaceAll('&amp;', '&')
        .replaceAll('&lt;', '<')
        .replaceAll('&gt;', '>')
        .replaceAll('&quot;', '"');
      assert.equal(plain, text, `${lesson.id}: marking changed the text`);
    }
  }
});

test('popup data only includes the terms that were marked', () => {
  const data = popupData(english, new Set(['router']));
  assert.deepEqual(Object.keys(data), ['router']);
  assert.ok(data.router.short && Array.isArray(data.router.more));
});

test('translated glossaries mark only translated terms and label English fallback', () => {
  const entries = glossaryFor('es', {
    es: { router: { match: ['enrutador(?:es)?'], short: 'Un dispositivo.' } },
  });
  assert.deepEqual(
    entries.map((entry) => entry.id),
    ['router'],
  );
  assert.equal(entries[0].short, 'Un dispositivo.');
  assert.deepEqual(entries[0].lang, { term: 'en', more: 'en' });
  assert.deepEqual(
    markTerms('Router y enrutador', entries).filter((p) => p.term).length,
    1,
  );
  assert.deepEqual(glossaryFor('fr'), []);
});

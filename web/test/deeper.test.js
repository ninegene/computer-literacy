import test from 'node:test';
import assert from 'node:assert/strict';

const root = '../src/data/';
const { deeper } = await import(`${root}deeper.js`);
const { figureIds, figureSvg } = await import(`${root}figures.js`);
const { milestones, lessons } = await import(`${root}lessons.js`);
const { english } = await import(`${root}ui.js`);

// Milestones whose lessons have the "Go deeper" section. Add to this list as batches roll out; the
// test then fails if a lesson in a rolled-out milestone loses its section.
const rolledOut = [
  'what-is-a-computer',
  'bits-and-binary',
  'wifi-and-internet',
  'address-to-server',
  'test-a-model',
  'connection-types',
  'home-network-equipment',
  'browsers-search-https',
  'connection-troubleshooting',
  'spot-a-scam',
  'password-managers',
  'sign-in-and-recovery',
  'app-permissions',
  'security-incident-response',
  'device-navigation',
  'processor-memory-storage',
  'apps-and-updates',
  'cables-and-accessories',
  'basic-troubleshooting',
  'find-downloads',
  'move-learning-progress',
  'sync-and-backups',
  'text-encoding',
  'spreadsheet-basics',
  'email-and-sharing',
  'check-online-claims',
  'digital-footprint',
  'think-in-steps',
  'variables-and-input',
  'conditions-loops-debugging',
  'first-web-page',
  'what-is-ai',
  'chatbots-and-errors',
  'prompt-and-refine',
  'ai-data-privacy',
  'verify-ai-output',
  'how-models-learn',
];

test('every milestone in the rollout has complete "Go deeper" data', () => {
  for (const id of rolledOut) {
    const entry = deeper[id];
    assert.ok(entry, `${id} has no Go deeper entry`);
    assert.ok(
      entry.paragraphs.length >= 2 && entry.paragraphs.length <= 4,
      `${id} needs two to four paragraphs`,
    );
    for (const paragraph of entry.paragraphs)
      assert.ok(paragraph.trim().length > 60, `${id} has a thin paragraph`);
  }
  assert.deepEqual(
    Object.keys(deeper)
      .filter((id) => !rolledOut.includes(id))
      .sort(),
    [],
    'add new milestones to rolledOut in this test',
  );
});

test('entries belong to real milestones and every lesson of one gets the section', () => {
  const known = new Set(milestones.map((milestone) => milestone.id));
  for (const id of Object.keys(deeper)) {
    assert.ok(known.has(id), `${id} is not a milestone`);
    assert.ok(
      lessons.some((lesson) => lesson.milestone === id),
      `${id} has no lesson`,
    );
  }
});

test('every figure has a drawing, real alt text, a caption and no outside image', () => {
  const used = new Set();
  for (const [id, entry] of Object.entries(deeper)) {
    const figure = entry.figure;
    if (!figure) continue;
    assert.ok(figureIds.includes(figure.id), `${id}: unknown figure`);
    used.add(figure.id);
    assert.ok(
      figure.alt.trim().length >= 80,
      `${id}: alt text must describe the figure, not just name it`,
    );
    assert.ok(
      figure.caption.trim().length >= 30,
      `${id}: the caption must say the point`,
    );
    assert.notEqual(figure.alt.trim(), figure.caption.trim());
    const svg = figureSvg(figure.id, figure.alt);
    assert.match(svg, /role="img"/);
    assert.match(svg, /aria-label="[^"]{80,}"/);
    assert.match(svg, /viewBox="0 0 360 \d+"/, `${id}: draw at width 360`);
    assert.doesNotMatch(svg, /<image|href=|src=|https?:/i);
    assert.doesNotMatch(svg, /#[0-9a-f]{3,6}\b/i, 'use CSS variables only');
    for (const step of figure.steps ?? [])
      assert.ok(step.trim(), `${id}: empty step`);
  }
  for (const id of figureIds)
    assert.ok(used.has(id), `figure ${id} is not used by any lesson`);
});

test('reference links are https and have labels', () => {
  for (const [id, entry] of Object.entries(deeper))
    for (const link of entry.links ?? []) {
      assert.match(link.url, /^https:\/\//, `${id}: ${link.url}`);
      assert.ok(link.label.trim().length > 8, `${id}: label`);
    }
});

test('the interface has the Go deeper messages', () => {
  for (const key of ['deeper', 'deeperHint', 'deeperEnglish'])
    assert.ok(english[key]?.trim(), key);
});

test('block icons name known glyphs, and every figure-only glyph is used', async () => {
  const { blockIcons } = await import(`${root}figures.js`);
  const { figureGlyphs, glyphBody } = await import(`${root}icons.js`);
  const names = Object.values(blockIcons).map((v) => [].concat(v)[0]);
  for (const name of names) assert.ok(glyphBody(name), `icon ${name}`);
  for (const name of Object.keys(figureGlyphs))
    assert.ok(names.includes(name), `unused figure glyph ${name}`);
});

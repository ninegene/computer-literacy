import test from 'node:test';
import assert from 'node:assert/strict';
import { categories, lessons, milestones } from '../src/data/lessons.js';
import {
  categoryIcons,
  glyphs,
  iconSvg,
  milestoneIcons,
  platformIcons,
} from '../src/data/icons.js';

test('every category has a known, distinct icon', () => {
  for (const category of categories)
    assert.ok(glyphs[categoryIcons[category.id]], `category ${category.id}`);
  const names = categories.map((category) => categoryIcons[category.id]);
  assert.equal(new Set(names).size, names.length);
  assert.deepEqual(
    Object.keys(categoryIcons).sort(),
    categories.map((c) => c.id).sort(),
  );
});

test('every lesson milestone has a known icon, and no icon is unused or shared', () => {
  for (const milestone of milestones)
    assert.ok(
      glyphs[milestoneIcons[milestone.id]],
      `milestone ${milestone.id}`,
    );
  assert.deepEqual(
    Object.keys(milestoneIcons).sort(),
    milestones.map((milestone) => milestone.id).sort(),
  );
  const names = Object.values(milestoneIcons);
  assert.equal(new Set(names).size, names.length, 'lessons share an icon');
  for (const lesson of lessons)
    assert.ok(milestoneIcons[lesson.milestone], `lesson ${lesson.id}`);
});

test('category and lesson icons do not reuse a glyph', () => {
  const all = [
    ...Object.values(categoryIcons),
    ...Object.values(milestoneIcons),
    ...Object.values(platformIcons),
  ];
  assert.equal(new Set(all).size, all.length);
});

test('every platform has an icon, and every glyph is used', () => {
  for (const platform of new Set(
    lessons.map((l) => l.platform).filter(Boolean),
  ))
    assert.ok(glyphs[platformIcons[platform]], `platform ${platform}`);
  const used = new Set([
    ...Object.values(categoryIcons),
    ...Object.values(milestoneIcons),
    ...Object.values(platformIcons),
  ]);
  for (const name of Object.keys(glyphs))
    assert.ok(used.has(name), `unused glyph ${name}`);
});

test('icons are decorative inline SVG with no external references', () => {
  for (const name of Object.keys(glyphs)) {
    const svg = iconSvg(name);
    assert.match(svg, /aria-hidden="true"/);
    assert.match(svg, /stroke="currentColor"/);
    assert.doesNotMatch(
      svg,
      /http|<image|<script|href|style=|fill="#|stroke="#/i,
    );
  }
  assert.throws(() => iconSvg('missing'));
});

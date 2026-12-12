# Computer Literacy

This public repository is for a free self-paced computer literacy website. Read `README.md` and `docs/project.md` before making changes. Do not commit secrets, private information, or material without appropriate permission.

## Current state

The Astro site contains English lessons, a catalog, quizzes, device preferences, and local progress import/export. Translation infrastructure is in place; additional languages require reviewed content and interface text. The site is live at https://computer-literacy.ninegene.com/ on AWS; see `infra/README.md`.

## Commands

- `just install` installs the pinned tools, npm dependencies, and hooks.
- `just dev` runs the local Astro development server on http://127.0.0.1:4430 (the port is fixed; see the workspace port registry in ninegene/.github).
- `just dev-stop` stops the local development server on port 4430.
- `just check` runs formatting, Astro diagnostics, tests, a production build, infrastructure checks, actionlint, and a working-tree secret scan.
- `just hooks` checks tracked files using the pre-commit hooks.

Weekly Dependabot updates cover npm and GitHub Actions. The scheduled version check covers the pins in `mise.toml`. TypeScript major updates are held below 7 until `@astrojs/check` supports them, checked 2026-12-06.

## Conventions

- Follow the workspace AGENTS.md for reviews, commits, cloud writes, and production approval.
- Source code is MIT; original educational content is CC BY 4.0. Check licenses and attribution for third-party resources.
- Keep lessons accessible, practical, and usable without external accounts. Treat embedded third-party resources as optional enhancements.
- Preserve permanent lesson IDs, revision URLs, and imported progress once these features are implemented.
- Merging a PR to `main` deploys the site to production automatically (`infra/README.md`), so merge only when the user has asked for it. DNS and infrastructure changes require separate explicit approval. The project name is not an approved domain name.

## Term help

Beginners meet words such as Ethernet, IP address and RAM. A glossary gives each a short popup so they can look it up without leaving the lesson. Keep these choices when you change it.

- **Data** is `web/src/data/glossary.js`: id, term, `match` patterns, a short definition, optional `more` paragraphs, an optional `image` (`src`, `alt`, `caption`) and optional `links`. Nothing is marked by hand in lesson text. `termsHtml` marks the first occurrence of each term in each section (read, example, practice) and in each quiz question and answer, so a lesson's data files stay plain text. Use `exact: true` for acronyms (RAM, DNS) so the word "ram" does not match.
- **Wording:** plain and cautious, no invented facts. Every link must exist and say what its label says (MDN glossary, CISA, vendor help, or a video already used on the site). Links open in a new window with `rel="noopener noreferrer"`. A test fails if a term is not used in any lesson, so remove a term when its last use goes.
- **Rendering:** `LessonPage.astro` writes `<span class="term" data-term>` and a JSON block `#glossary-data` with only the terms on that page. `web/src/scripts/term-help.js` turns each span into a `button.term` (dotted underline, not link-blue) and opens one shared modal `<dialog>`: focus moves in, Escape, the × button, "Back to the lesson" and the backdrop close it and return focus to the word, it is a bottom sheet on phones, and the page is not scrolled. Its animation is off under `prefers-reduced-motion`.
- **In quizzes** a term is a plain button inside the answer label. The click handler stops the event, so opening a term never selects an answer, marks a result or reorders options. Marking never changes the words of an answer, so it cannot make the correct answer longer or otherwise stand out; if you add a term, check that it does not appear mainly in the correct answers. Do not mark terms in the result explanation, which appears only after an answer.
- **Translations** may add `glossaryTranslations[language][id]` with `match` and any of `term`, `short`, `more`. A term with no translated `match` is not marked in that language, and a missing field falls back to English and is labelled `lang="en"` in the popup. See `docs/translations.md`.
- **Checking a change:** `web/test/glossary.test.js` and `web/e2e/term-help.spec.js` cover the data, opening, closing, keyboard use and the quiz rule. Also look at a lesson and its quiz at desktop and phone width with a popup open.

## Go deeper

Each lesson can have an optional "Go deeper" section with more ideas and, where it helps, a figure. It is a closed `<details>` after the practice box and before the video and quiz, with its own link in the lesson outline. It is never needed to finish a lesson. Keep these choices when you add to it.

- **Data** is `web/src/data/deeper.js`, keyed by **milestone id**, so the Windows, macOS, iPhone and Android versions of a lesson share one entry. Keep it platform neutral and do not repeat the steps in `platform-lessons.js`. Each entry has two to four short `paragraphs`, an optional `figure` (`id`, `alt`, `caption`, optional `steps`) and optional `links`. A milestone with no entry shows no section and no outline link. Glossary terms in it are marked automatically and open the same popups as the rest of the lesson.
- **Figures** are self-drawn inline SVG in `web/src/data/figures.js` (MIT, like the code). Draw at width 360 so text stays readable on a phone, use only the `.fig-*` classes in `global.css` (they use the site's CSS variables), and never rely on color alone: shapes, dashes, arrows and words carry the meaning. `alt` describes the picture for someone who cannot see it, and `caption` says the point. A sequence or process also gets `steps`, shown as an ordinary numbered list under the figure. No third-party image or hotlink; an outside image needs a license that allows reuse, recorded here with its attribution. **Icons in blocks:** a block can carry a small icon so it is recognised at a glance (a phone block has a phone icon). `blockIcons` in `figures.js` maps a block title to a glyph; a value `[name, minWidth]` sets the narrowest block that has room for it, and blocks not listed have no icon. Glyphs come from `glyphs` in `icons.js`, or from `figureGlyphs` for drawings used only in figures. The icon is decorative (the title still says what the block is), so keep subtitles short enough that text clears the icon at 360px width.
- **Content:** plain, cautious, no invented numbers (for example the DNS figure uses 192.0.2.10 from the block RFC 5737 reserves for examples) and no marketing words. Cite official or reputable sources in `links` only after opening each one; links open in a new window with `rel="noopener noreferrer"`. Keep the text consistent with the lesson and its two quiz questions; if a lesson's meaning changes, update `quiz-wrong.js` and `quiz-extra.js` too. Adding the section alone does not change a lesson's version or revision URLs.
- **Adding it to a lesson:** all current milestones are done; for a new one add it to `deeper` (and a drawing to `figures.js` if it needs one), then add the milestone to `rolledOut` in `web/test/deeper.test.js`. The test fails when an entry lacks paragraphs, a figure lacks alt text or a caption, a drawing is unused, or an entry is not in `rolledOut`.
- **Translations:** the section is English only. A translated lesson shows it with `lang="en"` and a note; the interface strings `deeper`, `deeperHint` and `deeperEnglish` are part of each language's dictionary (see `docs/translations.md`).
- **Checking a change:** `web/test/deeper.test.js` and `web/e2e/deeper.spec.js` cover the data, opening by keyboard, the outline link, terms inside the section and a phone width. Also look at each changed lesson and figure at desktop and phone width.

## Icons

Each category and each lesson has a small icon so lessons are easier to tell apart. Keep these choices when you change them.

- **Data** is `web/src/data/icons.js`: `glyphs` (name to inner SVG markup on a 24x24 grid, stroke only), `categoryIcons` (category id to glyph), `milestoneIcons` (milestone id to glyph) and `platformIcons` (Windows, macOS, iPhone, Android). The Windows, macOS, iPhone and Android versions of a lesson share their milestone's icon and add a small platform icon beside the platform name.
- **License:** all glyphs are drawn for this site and are MIT like the source code. No third-party icon set, font or image is used. If you ever add one, record its name, license and source here and add any required attribution to the site before merging; no hotlinking.
- **Rendering:** `IconTile.astro` (and `iconTile` in `web/src/scripts/app.js` for lists built from progress) draws the icon on a tinted square. The category sets the tint through `data-cat` in `global.css`; related categories share a color family (blue: devices and files; teal/green: internet and life online; red: security; amber: programming; pink and purple: using AI and how AI learns). Icons are decorative (`aria-hidden="true"`): the title is always beside them, and the shapes differ so color is never the only cue. Colors keep at least 4.5:1 contrast. Icons appear on the home page (starter questions, recommended path, topics, completed skills), catalog cards, the lesson breadcrumb (not beside the page title, which looked wrong), and next-lesson links.
- **Adding a lesson or category:** add a new, unused glyph if no existing one fits, then add its id to `milestoneIcons` or `categoryIcons`. For a category, also add a `data-cat` color pair in `global.css`. `web/test/icons.test.js` fails when a category or milestone has no icon, when two share a glyph, or when a glyph is unused.
- **Checking a change:** look at the home page, the catalog and a lesson at desktop and phone width.

## Lesson dates

Each lesson shows "Updated <date>" beside its version, so a learner can see how current it is.

- **Data** is `web/src/data/lesson-dates.js`: lesson id to the commit date (`YYYY-MM-DD`, UTC) of its last content change. `lessons.js` copies it onto each lesson as `updated`, and `LessonPage.astro` shows it in a `<time>` element, formatted for the page language.
- **Keeping it current:** change a lesson's date in the same commit that edits its text, key terms, quiz, activity or Go deeper section, using that commit's date. Changes that only affect looks (styles, icons, layout) do not need a new date. The date is not the version: do not bump `version` for a date change, and never change lesson IDs or revision URLs.
- **Checking a change:** `web/test/lesson-dates.test.js` fails when a lesson has no valid date, a date is not a real day or is in the future, or a date has no lesson. A test cannot tell whether you updated the date after an edit, so check it in review.

## Quiz design

Quizzes are where learners find out whether they understood a lesson, so the design aims at honest feedback, not at passing. Keep these choices when you change quiz content, markup, script or styles.

**Questions** (`web/src/data/quiz-wrong.js`, `lessons.js`, `quiz-extra.js`)

- Each lesson has two questions with four answers: one correct and exactly three wrong (`WRONG_COUNT`). Two answers invite guessing, and retries are unlimited and a 100% score is required.
- Write wrong answers as plausible misconceptions that a real beginner might hold (for example, "Task View" for the Start menu), never jokes or obvious nonsense. Keep them close in length and tone to the correct answer, because the longest answer is a tell. A test fails if the correct answer is the longest in 40% or more of questions.
- Give the two questions different prompts, and make the second apply the idea to a new situation. Give platform lessons their own wrong answers and explanation.
- Every question has an explanation that says why the right answer is right, so it also teaches when the learner was already correct.
- Translations supply `wrong` and the wrong answers in `extraQuestion` as arrays of exactly three, and the build rejects anything else.

**Behavior** (`web/src/scripts/app.js`)

- Answers are shuffled on load. A wrong answer is cleared and its options reshuffled, so a retry means reading again, not clicking through. Do not mark or disable the wrong choice: that turns four options into elimination.
- Changing an answer after a result dims the old message (`is-stale`) rather than removing it. Removing it moves the page under the pointer, and a learner's next click lands on the wrong control.
- Terms in questions and answers open a glossary popup but never choose or reveal an answer (see Term help).
- Results are announced with `aria-live="polite"`. Passing needs every answer right on the same lesson revision, plus the learner's own confirmation. Keep both steps, in either order.

**Result feedback** (`showResult` in `app.js`, `.result` rules in `web/src/styles/global.css`)

- A result is a box with an icon, a bold label and a sentence, never a plain line of text. States: `correct` and `pass` (green, ✓), `incorrect` (red, ✕), `retry` (amber, !). The same box shows the per-question result, the total score and the lesson-complete message.
- Do not rely on color alone. The icon and the label carry the meaning, and colors keep strong contrast (dark text on a light tint, white icon on a solid color). Colors are the `--good`, `--bad` and `--warn` variables.
- Use a short entrance transition (fade and slide, a small nudge for a wrong answer) so a new result is noticed. Switch it off under `prefers-reduced-motion: reduce`, and restart it only when the state or text changes.
- A correct answer also turns its chosen option green with a ✓, and each question gets a colored bar on the left.

**Checking a change**

- Run `just check`. `web/test/progress.test.js` covers question data and `web/e2e/progress.spec.js` covers four answers, the cleared retry and the result states.
- Look at the page in a browser: a wrong answer, a passing quiz, a changed answer and a narrow phone width. Tests do not show whether it reads clearly.

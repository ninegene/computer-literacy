# Computer Literacy

This public repository is for a free self-paced computer literacy website. Read `README.md` and `docs/project.md` before making changes. Do not commit secrets, private information, or material without appropriate permission.

## Current state

The Astro site contains English lessons, a catalog, quizzes, device preferences, and local progress import/export. Translation infrastructure is in place; additional languages require reviewed content and interface text. The site is live at https://computer-literacy.ninegene.com/ on AWS; see `infra/README.md`.

## Commands

- `just install` installs the pinned tools, npm dependencies, and hooks.
- `just dev` runs the local Astro development server.
- `just check` runs formatting, Astro diagnostics, tests, a production build, infrastructure checks, actionlint, and a working-tree secret scan.
- `just hooks` checks tracked files using the pre-commit hooks.

Weekly Dependabot updates cover npm and GitHub Actions. The scheduled version check covers the pins in `mise.toml`. TypeScript major updates are held below 7 until `@astrojs/check` supports them, checked 2026-12-06.

## Conventions

- Follow the workspace AGENTS.md for reviews, commits, cloud writes, and production approval.
- Source code is MIT; original educational content is CC BY 4.0. Check licenses and attribution for third-party resources.
- Keep lessons accessible, practical, and usable without external accounts. Treat embedded third-party resources as optional enhancements.
- Preserve permanent lesson IDs, revision URLs, and imported progress once these features are implemented.
- Production deployment and DNS changes require separate explicit approval. The project name is not an approved domain name.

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
- Results are announced with `aria-live="polite"`. Passing needs every answer right on the same lesson revision, plus the learner's own confirmation. Keep both steps, in either order.

**Result feedback** (`showResult` in `app.js`, `.result` rules in `web/src/styles/global.css`)

- A result is a box with an icon, a bold label and a sentence, never a plain line of text. States: `correct` and `pass` (green, ✓), `incorrect` (red, ✕), `retry` (amber, !). The same box shows the per-question result, the total score and the lesson-complete message.
- Do not rely on color alone. The icon and the label carry the meaning, and colors keep strong contrast (dark text on a light tint, white icon on a solid color). Colors are the `--good`, `--bad` and `--warn` variables.
- Use a short entrance transition (fade and slide, a small nudge for a wrong answer) so a new result is noticed. Switch it off under `prefers-reduced-motion: reduce`, and restart it only when the state or text changes.
- A correct answer also turns its chosen option green with a ✓, and each question gets a colored bar on the left.

**Checking a change**

- Run `just check`. `web/test/progress.test.js` covers question data and `web/e2e/progress.spec.js` covers four answers, the cleared retry and the result states.
- Look at the page in a browser: a wrong answer, a passing quiz, a changed answer and a narrow phone width. Tests do not show whether it reads clearly.

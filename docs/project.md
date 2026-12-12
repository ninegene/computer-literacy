# Project brief

Computer Literacy is a free, self-paced site for nontechnical beginners and anyone refreshing their knowledge of devices, data, the internet, software, security, programming, and AI.

## Implementation status

The Astro site builds 49 English lesson pages across the 37 V1 milestones. Each includes explanations, an everyday example, a practice prompt, key terms, and two questions with feedback. Selected pages include optional videos. Device-specific guides identify their applicable OS versions and link to official documentation reviewed on December 6, 2026. The walkthroughs have not been tested on physical devices.

Technical words in lessons and quizzes, such as Ethernet, IP address and RAM, are highlighted with a dotted underline. Tapping one opens a short definition, and sometimes more detail and reference links, in a popup that closes back to the same place in the lesson. Opening one in a quiz does not select or reveal an answer.

Every lesson has an optional, collapsed "Go deeper" section with more ideas and a self-drawn diagram (see AGENTS.md, Go deeper); it is never required to finish a lesson.

Every category and lesson has a small original icon, and platform lessons add a platform icon, so lessons are easier to tell apart (see AGENTS.md, Icons).

The site includes device settings, recommended lessons, a searchable catalog, revision-specific routes, and local progress export/import. An automated browser test exports progress and imports it into a separate browser profile. Translation routes, language preferences, and English fallback are in place; English is the only published language. Review each translation and its interface when adding it. The site is hosted on AWS and deployed by a workflow that runs after CI passes on `main` (see [hosting notes](../infra/README.md)).

## V1 scope

- Publish 37 guided milestones across 49 English lesson pages. Four milestones have separate Windows, macOS, iPhone, and Android lessons: device navigation, apps and updates, downloads, and app permissions.
- Offer a recommended order and an unrestricted searchable catalog. First-time visitors can choose multiple device types, skip selection, and change preferences in settings. Search and the full catalog include every platform.
- Every lesson has a two-question quiz with four answers each, unlimited retries, and explanatory feedback. Answers are reordered on load, and a wrong answer is cleared and reshuffled before the retry. Wrong answers are plausible misconceptions, not jokes. Completion requires self-confirmation and a 100% quiz score on the same lesson revision. Either step may be completed first.
- On the home page, once a learner has finished a skill, show "Your progress" before the introduction, with a continue link and an expandable list of completed skills grouped by topic. Store progress in the browser without sign-in. Provide JSON export and validated, non-destructive import that merges partial and completed records by lesson ID and revision, preserves unknown records, and handles repeat imports. Explain the workflow and how it works in a lesson using sample data.
- Give every lesson a permanent ID and each substantial revision an exact URL such as `/en/lessons/find-downloads-ios/v1/`. The unversioned lesson URL points to its latest published revision. Preserve earlier revision URLs and show when an update is available. Each lesson also shows the commit date of its last content change (see AGENTS.md, Lesson dates).
- Include an English About page (`/en/about/`, linked from the main navigation and footer, and from "Your progress" on the home page) that says plainly the site is self-education only, with progress kept in the browser on one device and no accounts, syncing, teachers or certificates. Update it if any of that changes.
- Design for translations added lesson by lesson. Equivalent translations share lesson ID, revision, and completion. Start with English and identify missing or outdated translations.
- Use Astro static output and plan for private S3 behind CloudFront. Any infrastructure apply or DNS change requires explicit approval. A merge to `main` deploys to production after CI passes, so merging needs the owner's explicit request.

## Curriculum

The guided order covers devices; files, data and software; networks and the web; security and privacy; life online; programming and web design; using AI; and how AI learns. The [V1 curriculum](curriculum.md) starts with everyday skills in each category. Record the full proposed advanced catalog before implementing those later lessons.

## Follow-up

The site is live. Ask whether to add it to ninegene.com. Do not publish a listing before the owner's approval.

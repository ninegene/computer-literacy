import { validRecord, mergeRecords, parseBackup } from './progress.js';
import { categories, lessons, milestones, revisions } from '../data/lessons.js';
import { iconSvg, milestoneIcons } from '../data/icons.js';
import { translations, resolveTranslations } from '../data/translations.js';

// Same markup as IconTile.astro, for lists the browser builds from progress.
function iconTile(category, milestone, size = 'sm') {
  const tile = document.createElement('span');
  tile.className = `icon-tile icon-tile-${size}`;
  tile.dataset.cat = category;
  tile.setAttribute('aria-hidden', 'true');
  tile.innerHTML = iconSvg(milestoneIcons[milestone]);
  return tile;
}

const translatedLessons = resolveTranslations(translations, revisions);

const PROGRESS_KEY = 'computer-literacy.progress.v1';
const SETTINGS_KEY = 'computer-literacy.settings.v1';
let memoryRecords = [];
let storageAvailable = true;
let memoryUnsaved = false;
let unsavedChanges = [];
let pendingImport = null;
let importSelection = 0;
let pendingWrites = 0;
window.addEventListener('beforeunload', (event) => {
  if (pendingWrites) event.preventDefault();
});

// An IndexedDB write transaction serializes the synchronous localStorage update
// across tabs, including browsers without the Web Locks API.
function withProgressLock(change) {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('computer-literacy.progress-lock', 1);
    request.onupgradeneeded = () => request.result.createObjectStore('lock');
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const db = request.result;
      const transaction = db.transaction('lock', 'readwrite');
      const operation = transaction.objectStore('lock').get('progress');
      let result;
      operation.onsuccess = () => {
        result = change();
      };
      transaction.oncomplete = () => {
        db.close();
        resolve(result);
      };
      transaction.onabort = transaction.onerror = () => {
        db.close();
        reject(transaction.error);
      };
    };
  });
}
async function mutateProgress(change) {
  pendingWrites++;
  unsavedChanges.push(change);
  try {
    return await withProgressLock(() => {
      const value = localStorage.getItem(PROGRESS_KEY);
      const stored = value ? JSON.parse(value) : [];
      if (!Array.isArray(stored) || !stored.every(validRecord))
        throw new Error('Invalid saved progress');
      const changes = unsavedChanges.slice();
      const records = changes.reduce(
        (current, apply) => apply(current),
        stored,
      );
      const saved = saveRecords(records);
      if (saved) unsavedChanges.splice(0, changes.length);
      return saved;
    });
  } catch {
    memoryRecords = change(readRecords());
    memoryUnsaved = true;
    storageAvailable = false;
    return false;
  } finally {
    pendingWrites--;
  }
}

function readRecords() {
  if (memoryUnsaved) return memoryRecords;
  try {
    const value = localStorage.getItem(PROGRESS_KEY);
    if (!value) return memoryRecords;
    const parsed = JSON.parse(value);
    if (!Array.isArray(parsed) || !parsed.every(validRecord))
      throw new Error('Invalid saved progress');
    return parsed;
  } catch {
    storageAvailable = false;
    return memoryRecords;
  }
}
function saveRecords(records) {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(records));
    memoryRecords = records;
    storageAvailable = true;
    memoryUnsaved = false;
    return true;
  } catch {
    storageAvailable = false;
    memoryRecords = records;
    memoryUnsaved = true;
    return false;
  }
}
function settings() {
  try {
    const parsed = JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}');
    return {
      devices: Array.isArray(parsed.devices)
        ? parsed.devices.filter((x) =>
            ['windows', 'macos', 'ios', 'android'].includes(x),
          )
        : [],
      onboarded: parsed.onboarded === true,
      language: typeof parsed.language === 'string' ? parsed.language : 'en',
      versions:
        parsed.versions && typeof parsed.versions === 'object'
          ? parsed.versions
          : {},
    };
  } catch {
    return { devices: [], onboarded: false, language: 'en', versions: {} };
  }
}
function saveSettings(value) {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
function recordFor(id, version, records = readRecords()) {
  return records.find(
    (record) => record.id === id && record.version === Number(version),
  );
}
function earlierCompletion(page, records) {
  return records
    .filter(
      (item) =>
        item.id === page.dataset.lesson &&
        item.version < Number(page.dataset.version) &&
        item.confirmed &&
        item.passed,
    )
    .sort((a, b) => b.version - a.version)[0];
}
function milestoneChoices(milestone, devices, records) {
  const matches = lessons.filter((lesson) => lesson.milestone === milestone.id);
  const choices = matches.filter(
    (lesson) =>
      !lesson.platform || !devices.length || devices.includes(lesson.platform),
  );
  const isFinished = (lesson) => {
    const record = recordFor(lesson.id, lesson.version, records);
    return record?.confirmed && record?.passed;
  };
  const finished =
    devices.length && matches.some((lesson) => lesson.platform)
      ? choices.length > 0 && choices.every(isFinished)
      : matches.some(isFinished);
  return { choices, finished };
}
async function updateRecord(id, version, changes) {
  await mutateProgress((records) => {
    const record = recordFor(id, version, records) || {
      id,
      version: Number(version),
      confirmed: false,
      passed: false,
    };
    const updated = { ...record, ...changes };
    const current = records.filter(
      (item) => !(item.id === id && item.version === Number(version)),
    );
    return [...current, updated];
  });
  render();
}
function renderLesson(records) {
  const page = document.querySelector('[data-lesson]');
  if (!page) return;
  const t = JSON.parse(page.dataset.ui);
  const savedVersion = settings().versions[page.dataset.platform];
  const savedVersionLabel = page.querySelector('[data-saved-version]');
  if (savedVersionLabel && savedVersion) {
    savedVersionLabel.textContent = `Your saved device version: ${savedVersion}. Compare it with the guide above.`;
    savedVersionLabel.hidden = false;
  }
  const record = recordFor(page.dataset.lesson, page.dataset.version, records);
  const earlier = earlierCompletion(page, records);
  const previousMessage = page.querySelector('[data-previous-completion]');
  previousMessage.hidden = !earlier;
  if (earlier)
    previousMessage.textContent = `You completed revision ${earlier.version}. This updated lesson has its own completion and quiz.`;
  page.querySelector('[data-confirm]').checked = !!record?.confirmed;
  const done = record?.confirmed && record?.passed;
  const message = page.querySelector('[data-completion-message]');
  if (done) showResult(message, 'pass', t.complete, '');
  else if (record?.passed) showResult(message, 'retry', t.passed, '');
  else if (record?.confirmed) showResult(message, 'retry', t.confirmedOnly, '');
  else clearResult(message);
  const aside = document.querySelector('[data-aside-status]');
  if (aside)
    aside.textContent = done
      ? t.completeShort
      : record?.passed || record?.confirmed
        ? t.inProgress
        : t.ready;
}
// On the home page, put progress first once the learner has finished a skill, with a way to
// continue and a list of what is done.
function renderProgressSummary(complete, records) {
  const home = document.querySelector('[data-home]');
  if (!home) return;
  const devices = settings().devices;
  const doneIds = new Set(complete.map((milestone) => milestone.id));
  const started = (milestone) =>
    lessons.some((lesson) => {
      if (lesson.milestone !== milestone.id) return false;
      const record = recordFor(lesson.id, lesson.version, records);
      return record?.confirmed || record?.passed;
    });
  const inProgress = milestones.filter(
    (milestone) => !doneIds.has(milestone.id) && started(milestone),
  );
  const note = document.querySelector('[data-in-progress-note]');
  note.textContent = inProgress.length
    ? ` · ${inProgress.length} in progress`
    : '';
  const returning = complete.length > 0;
  if (returning) home.dataset.returning = '';
  else delete home.dataset.returning;
  document.querySelector('[data-progress-more]').hidden = !returning;

  const next =
    inProgress[0] ??
    milestones.find(
      (milestone) =>
        !doneIds.has(milestone.id) &&
        milestoneChoices(milestone, devices, records).choices.length,
    );
  const link = document.querySelector('[data-continue]');
  const choice = next && milestoneChoices(next, devices, records).choices[0];
  link.hidden = !choice;
  if (choice) {
    link.href = `/en/lessons/${choice.id}/`;
    link.textContent = `${inProgress.length ? 'Continue' : 'Next up'}: ${next.title} →`;
  }

  const list = document.querySelector('[data-completed-list]');
  list.replaceChildren();
  for (const category of categories) {
    const inCategory = milestones.filter(
      (milestone) => milestone.category === category.id,
    );
    const done = inCategory.filter((milestone) => doneIds.has(milestone.id));
    if (!done.length) continue;
    const item = document.createElement('li');
    const heading = document.createElement('strong');
    heading.textContent = `${category.title}: ${done.length} of ${inCategory.length}`;
    const skills = document.createElement('ul');
    for (const milestone of done) {
      const skill = document.createElement('li');
      const review = milestoneChoices(milestone, devices, records).choices[0];
      const title = document.createElement('span');
      title.textContent = `✓ ${milestone.title}`;
      skill.append(iconTile(milestone.category, milestone.id, 'xs'), title);
      if (review) {
        const anchor = document.createElement('a');
        anchor.href = `/en/lessons/${review.id}/`;
        anchor.textContent = 'Review';
        anchor.setAttribute('aria-label', `Review ${milestone.title}`);
        skill.append(' ', anchor);
      }
      skills.append(skill);
    }
    item.append(heading, skills);
    list.append(item);
  }
}

function render() {
  const records = readRecords();
  const complete = milestones.filter(
    (milestone) =>
      milestoneChoices(milestone, settings().devices, records).finished,
  );
  document.querySelectorAll('[data-completed-count]').forEach((el) => {
    el.textContent = String(complete.length);
  });
  document.querySelectorAll('[data-progress-bar]').forEach((el) => {
    el.style.width = `${(complete.length / milestones.length) * 100}%`;
  });
  renderProgressSummary(complete, records);
  document.querySelectorAll('[data-lesson-card]').forEach((card) => {
    const record = recordFor(
      card.dataset.lessonId,
      card.dataset.version,
      records,
    );
    const status = card.querySelector('[data-lesson-status]');
    status.textContent =
      record?.confirmed && record?.passed
        ? 'Complete ✓'
        : record?.confirmed || record?.passed
          ? 'In progress'
          : 'Not started';
  });
  renderLesson(records);
  document.querySelectorAll('[data-storage-warning]').forEach((el) => {
    el.hidden = storageAvailable;
  });
}

// Show a result in a colored box: an icon, a short label and a sentence. The icon and label
// carry the meaning too, so it does not depend on color alone.
function showResult(box, state, label, text) {
  const icons = { correct: '✓', pass: '✓', incorrect: '✕', retry: '!' };
  const same =
    box.dataset.state === state &&
    box.querySelector('strong')?.textContent === label &&
    box.querySelector('p')?.lastChild?.textContent === text;
  if (same) return;
  box.replaceChildren();
  const icon = document.createElement('span');
  icon.className = 'result-icon';
  icon.setAttribute('aria-hidden', 'true');
  icon.textContent = icons[state];
  const words = document.createElement('p');
  const strong = document.createElement('strong');
  strong.textContent = label;
  words.append(strong, ' ', text);
  box.append(icon, words);
  box.dataset.state = state;
  // Restart the entrance animation when the same box is shown again.
  box.classList.remove('result-in');
  void box.offsetWidth;
  box.classList.add('result-in');
}

function clearResult(box) {
  box.replaceChildren();
  delete box.dataset.state;
}

// Mark the chosen answer green when it is right.
function markChosen(question, isCorrect) {
  question.querySelectorAll('label').forEach((label) => {
    label.classList.toggle(
      'is-correct',
      isCorrect && label.querySelector('input').checked,
    );
  });
}

// Reorder a question's answers at random and clear the selection.
function shuffleOptions(question) {
  const labels = [...question.querySelectorAll('label')];
  for (let i = labels.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [labels[i], labels[j]] = [labels[j], labels[i]];
  }
  const anchor = question.querySelector('[data-question-feedback]');
  labels.forEach((label) => {
    label.querySelector('input').checked = false;
    question.insertBefore(label, anchor);
  });
}

const page = document.querySelector('[data-lesson]');
if (page) {
  const t = JSON.parse(page.dataset.ui);
  const form = page.querySelector('[data-quiz]');
  form.querySelectorAll('[data-question]').forEach(shuffleOptions);
  // Changing an answer after a result dims the old message instead of removing it, so the
  // page does not jump under the pointer.
  form.addEventListener('change', (event) => {
    const question = event.target.closest('[data-question]');
    if (!question?.dataset.state) return;
    question.classList.add('is-stale');
    markChosen(question, false);
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const responses = new FormData(form);
    const questions = [...form.querySelectorAll('[data-question]')];
    let correct = 0;
    questions.forEach((question, index) => {
      const isCorrect = responses.get(`answer-${index}`) === 'correct';
      if (isCorrect) correct++;
      showResult(
        question.querySelector('[data-question-feedback]'),
        isCorrect ? 'correct' : 'incorrect',
        isCorrect ? t.correct : t.incorrect,
        question.dataset.explanation,
      );
      question.dataset.state = isCorrect ? 'correct' : 'incorrect';
      question.classList.remove('is-stale');
      // A wrong answer gets a fresh order and no selection, so retrying means reading again.
      if (!isCorrect) shuffleOptions(question);
      markChosen(question, isCorrect);
    });
    const feedback = form.querySelector('[data-quiz-feedback]');
    const score = `${correct} / ${questions.length} ${t.scoreOf}.`;
    if (correct === questions.length) {
      updateRecord(page.dataset.lesson, page.dataset.version, { passed: true });
      showResult(feedback, 'pass', t.scorePass, score);
    } else {
      showResult(feedback, 'retry', score, t.scoreRetry);
    }
    // Bring the result into view, gently, unless the reader prefers less motion.
    feedback.scrollIntoView({
      block: 'nearest',
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
    });
  });
  page.querySelector('[data-confirm]').addEventListener('change', (event) =>
    updateRecord(page.dataset.lesson, page.dataset.version, {
      confirmed: event.target.checked,
    }),
  );
}

const deviceInputs = [...document.querySelectorAll('[data-device]')];
if (deviceInputs.length) {
  const saved = settings();
  deviceInputs.forEach((input) => {
    input.checked = saved.devices.includes(input.value);
    input.addEventListener('change', () => {
      const ok = saveSettings({
        ...settings(),
        devices: deviceInputs
          .filter((item) => item.checked)
          .map((item) => item.value),
        onboarded: true,
      });
      document.querySelector('[data-settings-message]').textContent = ok
        ? 'Your preferences are saved.'
        : 'Your browser could not save these preferences.';
    });
  });
}
const languageSelect = document.querySelector('[data-language]');
if (languageSelect) {
  languageSelect.value = [...languageSelect.options].some(
    (option) => option.value === settings().language,
  )
    ? settings().language
    : 'en';
  languageSelect.addEventListener('change', () => {
    const saved = saveSettings({
      ...settings(),
      language: languageSelect.value,
    });
    document.querySelector('[data-language-message]').textContent = saved
      ? 'Your language preference is saved.'
      : 'Your browser could not save this preference.';
  });
}
for (const input of document.querySelectorAll('[data-device-version]')) {
  input.value = settings().versions[input.dataset.deviceVersion] || '';
  input.addEventListener('change', () => {
    const current = settings();
    const ok = saveSettings({
      ...current,
      versions: {
        ...current.versions,
        [input.dataset.deviceVersion]: input.value.trim().slice(0, 40),
      },
    });
    document.querySelector('[data-settings-message]').textContent = ok
      ? 'Your preferences are saved.'
      : 'Your browser could not save these preferences.';
  });
}
const exportButton = document.querySelector('[data-export]');
if (exportButton)
  exportButton.addEventListener('click', () => {
    const file = new Blob(
      [JSON.stringify({ formatVersion: 1, records: readRecords() }, null, 2)],
      { type: 'application/json' },
    );
    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'computer-literacy-progress.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
const importInput = document.querySelector('[data-import]');
if (importInput) {
  const preview = document.querySelector('[data-import-preview]');
  const message = document.querySelector('[data-import-message]');
  importInput.addEventListener('change', async () => {
    const selection = ++importSelection;
    pendingImport = null;
    preview.hidden = true;
    message.textContent = '';
    const file = importInput.files?.[0];
    if (!file) return;
    try {
      const content = await file.text();
      if (selection !== importSelection) return;
      pendingImport = parseBackup(content);
      const before = readRecords();
      const merged = mergeRecords(before, pendingImport);
      const added = merged.filter(
        (item) => !recordFor(item.id, item.version, before),
      ).length;
      const updated = merged.filter((item) => {
        const old = recordFor(item.id, item.version, before);
        return (
          old &&
          ((!old.confirmed && item.confirmed) || (!old.passed && item.passed))
        );
      }).length;
      document.querySelector('[data-import-summary]').textContent =
        `This backup contains ${pendingImport.length} lesson records. It will add ${added} and update ${updated} existing records.`;
      preview.hidden = false;
    } catch (error) {
      if (selection !== importSelection) return;
      message.textContent =
        error instanceof Error ? error.message : 'Could not read this file.';
    }
  });
  document
    .querySelector('[data-import-confirm]')
    .addEventListener('click', async () => {
      if (!pendingImport) return;
      const incoming = pendingImport;
      const selection = importSelection;
      const ok = await mutateProgress((records) =>
        mergeRecords(records, incoming),
      );
      if (selection !== importSelection) {
        render();
        return;
      }
      message.textContent = ok
        ? 'Progress imported successfully.'
        : 'Your browser could not save progress. Try exporting your current progress before leaving.';
      pendingImport = null;
      preview.hidden = true;
      importInput.value = '';
      render();
    });
  document
    .querySelector('[data-import-cancel]')
    .addEventListener('click', () => {
      importSelection++;
      pendingImport = null;
      preview.hidden = true;
      importInput.value = '';
    });
}
const search = document.querySelector('#lesson-search');
if (search) {
  const category = document.querySelector('#category-filter');
  const platform = document.querySelector('#platform-filter');
  const grid = document.querySelector('[data-lesson-grid]');
  const cards = [...grid.querySelectorAll('[data-lesson-card]')];
  const preferred = settings().devices;
  const preferredLanguage = settings().language;
  if (preferredLanguage !== 'en') {
    for (const card of cards) {
      const translated = translatedLessons.find(
        (item) =>
          item.language === preferredLanguage &&
          item.id === card.dataset.lessonId &&
          item.version === Number(card.dataset.version),
      );
      const label = document.createElement('span');
      label.className = 'language-label';
      if (translated) {
        card.href = `/${translated.language}/lessons/${translated.id}/v${translated.version}/`;
        card.querySelector('h2').textContent = translated.title;
        card.querySelector('p').textContent = translated.body;
        card.dataset.search += ` ${translated.title} ${translated.body}`;
        label.textContent = translated.language.toUpperCase();
      } else label.textContent = 'English · Translation unavailable';
      card.querySelector('.lesson-card-meta').append(label);
    }
  }
  const initialCategory = new URLSearchParams(location.search).get('category');
  if ([...category.options].some((option) => option.value === initialCategory))
    category.value = initialCategory;
  if (preferred.length) {
    cards.sort(
      (a, b) =>
        Number(preferred.includes(b.dataset.platform)) -
        Number(preferred.includes(a.dataset.platform)),
    );
    cards.forEach((card) => grid.append(card));
    document.querySelector('[data-recommendation-note]').textContent =
      'Lessons for your selected devices appear first. All devices remain available.';
  }
  function filter() {
    const query = search.value.toLowerCase().trim();
    let count = 0;
    for (const card of cards) {
      const visible =
        (!query ||
          query
            .split(/\s+/)
            .every((term) =>
              card.dataset.search.toLowerCase().includes(term),
            )) &&
        (!category.value || card.dataset.category === category.value) &&
        (!platform.value ||
          card.dataset.platform === platform.value ||
          !card.dataset.platform);
      card.hidden = !visible;
      if (visible) count++;
    }
    document.querySelector('[data-result-count]').textContent = String(count);
    document.querySelector('[data-empty]').hidden = count > 0;
  }
  [search, category, platform].forEach((input) =>
    input.addEventListener('input', filter),
  );
  filter();
}
window.addEventListener('storage', render);
render();

for (const link of document.querySelectorAll('[data-next-platform]')) {
  const devices = settings().devices;
  link.hidden =
    devices.length > 0 && !devices.includes(link.dataset.nextPlatform);
}

const recommended = document.querySelector('[data-recommended]');
if (recommended) {
  function renderRecommended() {
    const records = readRecords();
    const devices = settings().devices;
    recommended.replaceChildren();
    for (const milestone of milestones) {
      const { choices, finished } = milestoneChoices(
        milestone,
        devices,
        records,
      );
      if (finished || !choices.length) continue;
      const row = document.createElement('div');
      row.className = 'recommended-row';
      const title = document.createElement('strong');
      title.textContent = milestone.title;
      const heading = document.createElement('div');
      heading.className = 'recommended-title';
      const topic = document.createElement('small');
      topic.textContent = categories.find(
        (item) => item.id === milestone.category,
      )?.title;
      const text = document.createElement('span');
      text.append(title, topic);
      heading.append(iconTile(milestone.category, milestone.id, 'md'), text);
      row.append(heading);
      const links = document.createElement('div');
      links.className = 'recommended-links';
      for (const lesson of choices) {
        const link = document.createElement('a');
        const language = settings().language;
        const translated = translatedLessons.find(
          (item) =>
            item.language === language &&
            item.id === lesson.id &&
            item.version === lesson.version,
        );
        link.href = translated
          ? `/${language}/lessons/${lesson.id}/v${lesson.version}/`
          : `/en/lessons/${lesson.id}/`;
        link.textContent = lesson.platform
          ? {
              windows: 'Windows',
              macos: 'Mac',
              ios: 'iPhone',
              android: 'Android',
            }[lesson.platform] + ' ↗'
          : 'Start lesson ↗';
        if (language !== 'en' && !translated) link.textContent += ' (English)';
        links.append(link);
      }
      row.append(links);
      recommended.append(row);
      if (recommended.children.length === 5) break;
    }
    if (!recommended.children.length)
      recommended.textContent =
        'You have completed the available skills. Well done!';
  }
  renderRecommended();
  window.addEventListener('storage', renderRecommended);
}
const onboarding = document.querySelector('[data-onboarding]');
if (
  onboarding &&
  !settings().onboarded &&
  typeof onboarding.showModal === 'function'
) {
  onboarding.showModal();
  onboarding
    .querySelector('[data-onboarding-save]')
    .addEventListener('click', () => {
      const devices = [...onboarding.querySelectorAll('input:checked')].map(
        (input) => input.value,
      );
      if (saveSettings({ ...settings(), devices, onboarded: true }))
        location.reload();
      else
        onboarding.querySelector('[data-onboarding-message]').textContent =
          'Your browser could not save your choices. You can continue without them.';
    });
  onboarding
    .querySelector('[data-onboarding-skip]')
    .addEventListener('click', () => {
      saveSettings({ ...settings(), devices: [], onboarded: true });
      onboarding.close();
    });
}

for (const container of document.querySelectorAll('[data-video]')) {
  container.querySelector('[data-load-video]').addEventListener('click', () => {
    const frame = document.createElement('iframe');
    frame.src = `https://www.youtube-nocookie.com/embed/${container.dataset.video}`;
    frame.title = container.dataset.title;
    frame.allow =
      'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    frame.allowFullscreen = true;
    container.replaceChildren(frame);
  });
}
const sampleButton = document.querySelector('[data-try-sample]');
if (sampleButton)
  sampleButton.addEventListener('click', () => {
    const sample = {
      id: 'wifi-and-internet',
      version: 1,
      confirmed: true,
      passed: true,
    };
    const merged = mergeRecords([sample], [sample]);
    document.querySelector('[data-sample-result]').textContent =
      `The sample contains one valid record. Importing it twice produces ${merged.length} record. Your own progress was not changed.`;
  });

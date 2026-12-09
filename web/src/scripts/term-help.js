// Inline term help. The server marks glossary terms as <span class="term" data-term="id"> and
// puts the definitions in a JSON script (#glossary-data). Here each span becomes a button that
// opens one shared modal dialog. Opening a term only reads: it never changes a quiz answer,
// result or order, because a quiz button is not a form control and the click is not passed on
// to the label around it.
const dataElement = document.getElementById('glossary-data');
const page = document.querySelector('[data-lesson]');
if (dataElement && page) {
  const glossary = JSON.parse(dataElement.textContent);
  const t = JSON.parse(page.dataset.ui);
  const pageLanguage = document.documentElement.lang || 'en';

  // Upgrade each marked word to a real button, so it can be focused and used with the keyboard.
  document.querySelectorAll('span.term[data-term]').forEach((span) => {
    if (!glossary[span.dataset.term]) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'term';
    button.dataset.term = span.dataset.term;
    button.setAttribute('aria-haspopup', 'dialog');
    button.textContent = span.textContent;
    span.replaceWith(button);
  });

  const dialog = document.createElement('dialog');
  dialog.className = 'term-dialog';
  dialog.setAttribute('aria-labelledby', 'term-dialog-title');
  dialog.innerHTML = `
    <div class="term-dialog-head">
      <h2 id="term-dialog-title"></h2>
      <button type="button" class="term-close" data-term-close></button>
    </div>
    <div class="term-dialog-body" data-term-body></div>
    <div class="term-dialog-foot">
      <button type="button" class="button button-dark" data-term-close></button>
    </div>`;
  const closeButtons = dialog.querySelectorAll('[data-term-close]');
  closeButtons[0].textContent = '×';
  closeButtons[0].setAttribute('aria-label', t.termClose);
  closeButtons[1].textContent = t.termBack;
  document.body.append(dialog);

  const title = dialog.querySelector('#term-dialog-title');
  const body = dialog.querySelector('[data-term-body]');
  let trigger = null;

  // Text that fell back to English in a translated lesson is labelled as English.
  function tag(element, data, field) {
    if (data.lang?.[field] === 'en' && pageLanguage !== 'en')
      element.lang = 'en';
    return element;
  }

  function fill(data) {
    title.textContent = data.term;
    tag(title, data, 'term');
    body.replaceChildren();
    const short = tag(document.createElement('p'), data, 'short');
    short.className = 'term-short';
    short.textContent = data.short;
    body.append(short);
    for (const paragraph of data.more) {
      const p = tag(document.createElement('p'), data, 'more');
      p.textContent = paragraph;
      body.append(p);
    }
    if (data.image) {
      const figure = document.createElement('figure');
      const img = document.createElement('img');
      img.src = data.image.src;
      img.alt = data.image.alt;
      img.loading = 'lazy';
      figure.append(img);
      if (data.image.caption) {
        const caption = document.createElement('figcaption');
        caption.textContent = data.image.caption;
        figure.append(caption);
      }
      body.append(figure);
    }
    if (data.links.length) {
      const heading = document.createElement('p');
      heading.className = 'term-more-heading';
      heading.textContent = t.termMore;
      const list = document.createElement('ul');
      list.className = 'term-links';
      for (const link of data.links) {
        const item = document.createElement('li');
        const anchor = document.createElement('a');
        anchor.href = link.url;
        anchor.target = '_blank';
        anchor.rel = 'noopener noreferrer';
        anchor.lang = 'en';
        anchor.textContent = `${link.label} ↗`;
        item.append(anchor);
        list.append(item);
      }
      body.append(heading, list);
    }
    body.scrollTop = 0;
  }

  function open(button) {
    const data = glossary[button.dataset.term];
    if (!data) return;
    trigger = button;
    fill(data);
    if (!dialog.open) dialog.showModal();
  }

  function close() {
    if (dialog.open) dialog.close();
  }

  // Terms sit inside quiz labels. Stop the click here so it never reaches the label, which would
  // otherwise select that answer.
  document.addEventListener('click', (event) => {
    const button = event.target.closest?.('button.term');
    if (!button) return;
    event.preventDefault();
    event.stopPropagation();
    open(button);
  });
  dialog.addEventListener('click', (event) => {
    // A click on the dimmed area outside the box lands on the dialog itself.
    if (event.target === dialog || event.target.closest('[data-term-close]'))
      close();
  });
  // Escape, the close buttons and the backdrop all end here: return to the same word.
  dialog.addEventListener('close', () => {
    if (trigger?.isConnected) trigger.focus({ preventScroll: true });
    trigger = null;
  });
}

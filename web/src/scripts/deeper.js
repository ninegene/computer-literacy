// The optional "Go deeper" section is a <details> element, closed by default. A link to #deeper
// (the lesson outline, or a shared address) opens it so the reader lands on its text.
const section = document.querySelector('details[data-deeper]');
if (section) {
  const openIfLinked = () => {
    if (location.hash === '#deeper') section.open = true;
  };
  openIfLinked();
  addEventListener('hashchange', openIfLinked);
  // The outline link can be chosen again when the address already ends in #deeper.
  document.querySelectorAll('a[href="#deeper"]').forEach((link) =>
    link.addEventListener('click', () => {
      section.open = true;
    }),
  );
}

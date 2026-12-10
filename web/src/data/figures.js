// Self-drawn diagrams for the "Go deeper" section. Each is inline SVG that is drawn for this site
// (MIT, like the source code): no third-party image, font or hotlink. Colors, strokes and text sizes
// come from the `.fig-*` rules in global.css, which use the site's CSS variables. Meaning never
// depends on color alone: shapes, dashes, arrows and words carry it.
//
// `figureSvg(id, alt)` wraps a drawing in an <svg role="img"> whose accessible name is the real
// alt text from deeper.js. Draw at a width of 360 so text stays readable on a phone.

const arrow = (id) =>
  `<defs><marker id="arrow-${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="fig-head"/></marker></defs>`;
const line = (id, x1, y1, x2, y2, extra = '') =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="fig-line${extra}" marker-end="url(#arrow-${id})"/>`;
const label = (x, y, text, cls = 'fig-su', anchor = 'middle') =>
  `<text x="${x}" y="${y}" class="${cls}" text-anchor="${anchor}">${text}</text>`;
const box = (x, y, w, h, title, sub, cls = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" class="fig-node ${cls}"/>` +
  label(x + w / 2, y + (sub ? 24 : h / 2 + 6), title, 'fig-ti') +
  (sub ? label(x + w / 2, y + 44, sub) : '');

const drawings = {
  // Input, processing and output in a row, with storage beside processing.
  'computer-cycle': {
    viewBox: '0 0 360 270',
    body: () => {
      const id = 'computer-cycle';
      return (
        arrow(id) +
        box(20, 10, 200, 56, 'Input', 'tap, keyboard, camera') +
        line(id, 120, 68, 120, 104) +
        box(20, 106, 200, 56, 'Processing', 'the processor runs software') +
        line(id, 120, 164, 120, 200) +
        box(20, 202, 200, 56, 'Output', 'screen, speaker, printer') +
        box(250, 106, 100, 56, 'Storage', 'saved files', 'fig-on') +
        `<line x1="224" y1="134" x2="246" y2="134" class="fig-line" marker-start="url(#arrow-${id})" marker-end="url(#arrow-${id})"/>`
      );
    },
  },

  // The links between a phone and a website. Only the first link is measured by Wi-Fi bars.
  'home-network-path': {
    viewBox: '0 0 360 400',
    body: () => {
      const id = 'home-network-path';
      return (
        arrow(id) +
        box(40, 10, 280, 50, 'Your phone') +
        line(id, 70, 62, 70, 118, ' fig-thick') +
        label(90, 86, 'Wi-Fi radio link', 'fig-ti', 'start') +
        label(90, 106, 'Wi-Fi bars describe this link', 'fig-su', 'start') +
        box(40, 120, 280, 50, 'Your router at home') +
        line(id, 70, 172, 70, 228, ' fig-dash') +
        label(90, 196, 'Router to your provider', 'fig-ti', 'start') +
        label(90, 216, 'Bars do not show this link', 'fig-su', 'start') +
        box(40, 230, 280, 50, 'Your internet provider') +
        line(id, 70, 282, 70, 338, ' fig-dash') +
        label(90, 306, 'Provider to the website', 'fig-ti', 'start') +
        label(90, 326, 'Bars do not show this link', 'fig-su', 'start') +
        box(40, 340, 280, 50, 'The website’s server')
      );
    },
  },

  // Place values in binary, using 0101 so that leading zeros are visible.
  'binary-places': {
    viewBox: '0 0 360 250',
    body: () => {
      const places = [8, 4, 2, 1];
      const bits = [0, 1, 0, 1];
      return (
        places
          .map((place, i) => {
            const x = 20 + i * 80;
            const on = bits[i] === 1;
            return (
              label(x + 35, 45, String(place), 'fig-big') +
              `<rect x="${x}" y="52" width="70" height="56" rx="8" class="fig-node ${on ? 'fig-on' : 'fig-off'}"/>` +
              label(x + 35, 91, String(bits[i]), 'fig-big') +
              `<line x1="${x + 35}" y1="112" x2="${x + 35}" y2="130" class="fig-line"/>` +
              label(x + 35, 152, String(bits[i] * place), 'fig-big')
            );
          })
          .join('') +
        label(
          180,
          15,
          'Each place is worth double the one to its right',
          'fig-su',
        ) +
        label(
          180,
          182,
          'Places set to 1 count, places set to 0 add nothing',
          'fig-su',
        ) +
        label(180, 216, '0 + 4 + 0 + 1 = 5', 'fig-big') +
        label(180, 240, 'so 0101 in binary is 5', 'fig-su')
      );
    },
  },

  // A sequence diagram: device, DNS service and website server, with numbered arrows.
  'dns-lookup': {
    viewBox: '0 0 360 230',
    body: () => {
      const id = 'dns-lookup';
      const head = (x, a, b) =>
        `<rect x="${x}" y="8" width="90" height="50" rx="8" class="fig-node"/>` +
        label(x + 45, 28, a, 'fig-ti') +
        label(x + 45, 47, b, 'fig-ti');
      const step = (x, y, n) =>
        `<circle cx="${x}" cy="${y}" r="12" class="fig-dot"/>` +
        label(x, y + 5, String(n), 'fig-num');
      const stem = (x) =>
        `<line x1="${x}" y1="60" x2="${x}" y2="222" class="fig-rail"/>`;
      return (
        arrow(id) +
        stem(55) +
        stem(180) +
        stem(305) +
        head(10, 'Your', 'device') +
        head(135, 'DNS', 'service') +
        head(260, 'Website', 'server') +
        line(id, 58, 92, 176, 92) +
        step(117, 92, 1) +
        line(id, 176, 130, 58, 130, ' fig-dash') +
        step(117, 130, 2) +
        line(id, 58, 172, 301, 172) +
        step(242, 172, 3) +
        line(id, 301, 210, 58, 210, ' fig-dash') +
        step(242, 210, 4)
      );
    },
  },

  // Ten examples split into training and test groups.
  'train-test-split': {
    viewBox: '0 0 360 130',
    body: () => {
      const squares = Array.from({ length: 10 }, (_, i) => {
        const x = 22 + i * 32;
        return `<rect x="${x}" y="14" width="24" height="24" rx="4" class="fig-node ${i < 8 ? 'fig-on' : 'fig-off'}"/>`;
      }).join('');
      return (
        squares +
        `<path d="M22 52v8h248v-8" class="fig-line"/>` +
        `<path d="M278 52v8h56v-8" class="fig-line fig-dash"/>` +
        label(146, 84, 'Training examples', 'fig-ti') +
        label(146, 104, 'the model learns from these', 'fig-su') +
        label(306, 84, 'Test', 'fig-ti') +
        label(306, 104, 'set aside', 'fig-su')
      );
    },
  },

  // How a device reaches a network or an accessory: the line style tells the medium.
  'connection-kinds': {
    viewBox: '0 0 360 320',
    body: () => {
      const rows = [
        ['Wi-Fi', 'Home router', 'joins your local network', ' fig-dash'],
        ['Ethernet', 'Home router', 'joins your local network', ' fig-thick'],
        ['Mobile data', 'Mobile network', 'through your provider', ' fig-dash'],
        ['Bluetooth', 'Headphones', 'nearby, short range', ' fig-dot-line'],
      ];
      return (
        rows
          .map(([name, target, sub, style], i) => {
            const y = 10 + i * 66;
            return (
              box(10, y, 100, 52, name) +
              `<line x1="114" y1="${y + 26}" x2="164" y2="${y + 26}" class="fig-line${style}"/>` +
              box(168, y, 182, 52, target, sub)
            );
          })
          .join('') +
        label(
          10,
          290,
          'Solid line: cable. Dashed line: radio.',
          'fig-su',
          'start',
        ) +
        label(
          10,
          310,
          'Dotted line: a short-range radio link.',
          'fig-su',
          'start',
        )
      );
    },
  },

  // The same three jobs in one box, or in separate boxes.
  'home-equipment': {
    viewBox: '0 0 360 385',
    body: () => {
      const id = 'home-equipment';
      const jobs = [
        ['Modem or fiber terminal', 'connects your home to the provider'],
        ['Router', 'directs traffic between networks'],
        ['Wi-Fi access point', 'lets wireless devices join'],
      ];
      return (
        arrow(id) +
        label(
          10,
          20,
          'Layout 1: one box does all three jobs',
          'fig-ti',
          'start',
        ) +
        `<rect x="10" y="32" width="340" height="108" rx="8" class="fig-node fig-on"/>` +
        label(24, 56, 'Home gateway (one box)', 'fig-ti', 'start') +
        jobs
          .map(([a], i) => label(24, 80 + i * 20, `• ${a}`, 'fig-tx', 'start'))
          .join('') +
        label(10, 170, 'Layout 2: separate boxes', 'fig-ti', 'start') +
        jobs.map(([a, b], i) => box(10, 182 + i * 72, 340, 52, a, b)).join('') +
        line(id, 180, 236, 180, 252) +
        line(id, 180, 308, 180, 324)
      );
    },
  },

  // Two ways to reach a page: type an address, or search.
  'two-ways-to-a-page': {
    viewBox: '0 0 360 310',
    body: () => {
      const id = 'two-ways-to-a-page';
      const column = (x, head, steps) =>
        label(x + 82, 18, head, 'fig-ti') +
        steps
          .map(([a, b, cls], i) =>
            box(x, 32 + i * 70, 165, 52, a, b, cls || ''),
          )
          .join('') +
        steps
          .slice(1)
          .map((_, i) => line(id, x + 82, 86 + i * 70, x + 82, 100 + i * 70))
          .join('');
      return (
        arrow(id) +
        column(10, 'With an address', [
          ['You type', 'the address', ''],
          ['The browser', 'asks that site', ''],
          ['The page', 'opens', ''],
        ]) +
        column(185, 'With a search', [
          ['You type', 'some words', ''],
          ['Search engine', 'lists pages', 'fig-on'],
          ['You choose', 'one result', ''],
          ['The browser', 'opens that page', ''],
        ])
      );
    },
  },

  // A questions-and-answers path from the device outward.
  'troubleshooting-flow': {
    viewBox: '0 0 360 340',
    body: () => {
      const id = 'troubleshooting-flow';
      const text = (x, y, rows) =>
        rows.map((row, i) => label(x, y + i * 18, row, 'fig-tx')).join('');
      return (
        arrow(id) +
        box(10, 10, 170, 40, 'A page will not load') +
        line(id, 95, 52, 100, 72) +
        `<rect x="10" y="74" width="170" height="56" rx="8" class="fig-node fig-on"/>` +
        text(95, 98, ['Do other websites', 'load?']) +
        line(id, 182, 102, 224, 102) +
        label(203, 92, 'Yes', 'fig-ti') +
        `<rect x="226" y="62" width="124" height="80" rx="8" class="fig-node"/>` +
        text(288, 94, ['That one site', 'may be the', 'problem']) +
        line(id, 95, 132, 100, 172) +
        label(107, 158, 'No', 'fig-ti', 'start') +
        `<rect x="10" y="174" width="170" height="56" rx="8" class="fig-node fig-on"/>` +
        text(95, 196, ['Does another device', 'on this network work?']) +
        line(id, 182, 202, 224, 202) +
        label(203, 192, 'Yes', 'fig-ti') +
        `<rect x="226" y="162" width="124" height="80" rx="8" class="fig-node"/>` +
        text(288, 194, ['Check this', 'device’s Wi-Fi', 'and settings']) +
        line(id, 95, 232, 100, 272) +
        label(107, 258, 'No', 'fig-ti', 'start') +
        `<rect x="10" y="274" width="170" height="56" rx="8" class="fig-node"/>` +
        text(95, 298, ['Check the router,', 'then your provider'])
      );
    },
  },
};

export const figureIds = Object.keys(drawings);

// The full <svg> for a figure. `alt` is the accessible name (a description, not a title).
export function figureSvg(id, alt) {
  const drawing = drawings[id];
  if (!drawing) throw new Error(`Unknown figure: ${id}`);
  const escaped = alt.replaceAll('&', '&amp;').replaceAll('"', '&quot;');
  return `<svg class="fig" viewBox="${drawing.viewBox}" role="img" aria-label="${escaped}" focusable="false">${drawing.body()}</svg>`;
}

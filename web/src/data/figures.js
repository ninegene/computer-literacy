// Self-drawn diagrams for the "Go deeper" section. Each is inline SVG that is drawn for this site
// (MIT, like the source code): no third-party image, font or hotlink. Colors, strokes and text sizes
// come from the `.fig-*` rules in global.css, which use the site's CSS variables. Meaning never
// depends on color alone: shapes, dashes, arrows and words carry it.
//
// `figureSvg(id, alt)` wraps a drawing in an <svg role="img"> whose accessible name is the real
// alt text from deeper.js. Draw at a width of 360 so text stays readable on a phone.

import { glyphBody } from './icons.js';

const arrow = (id) =>
  `<defs><marker id="arrow-${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="fig-head"/></marker></defs>`;
const line = (id, x1, y1, x2, y2, extra = '') =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="fig-line${extra}" marker-end="url(#arrow-${id})"/>`;
const label = (x, y, text, cls = 'fig-su', anchor = 'middle') =>
  `<text x="${x}" y="${y}" class="${cls}" text-anchor="${anchor}">${text}</text>`;
// A small icon at the left of a block, chosen by the block's title. A value is a glyph name, or
// [name, smallest block width that has room for it]. Blocks that are not listed have no icon. The
// icon only helps recognition: the title still says what the block is.
export const blockIcons = {
  Input: 'input',
  Processing: 'chip',
  Output: 'monitor',
  Storage: ['drive', 150],
  'Your phone': 'iphone',
  'Your router at home': 'router',
  'Your internet provider': 'network',
  'The website’s server': 'server',
  'Home router': 'router',
  'Mobile network': 'signal',
  Headphones: 'headphones',
  'Modem or fiber terminal': 'globe',
  Router: 'router',
  'Wi-Fi access point': 'wifi',
  'You type': 'input',
  'The browser': 'browser',
  'The page': 'file',
  'Search engine': 'search',
  'You choose': 'check-circle',
  'Unexpected message': 'mail',
  Email: ['mail', 200],
  Bank: ['bank', 200],
  Shop: ['cart', 200],
  'Password or passkey': 'key',
  'Second factor': 'iphone',
  Recovery: 'lifebuoy',
  'An app asks for access': 'apps',
  'Secure the account': 'lock',
  'Check recovery details': 'search-check',
  'Change reused passwords': 'key',
  'Tell the bank or provider': 'bank',
  'Search for its name': 'search',
  'Search inside Settings': 'toggles',
  'Go back to the start': 'laptop',
  Processor: 'chip',
  'RAM (memory)': 'apps',
  'The computer’s port': 'laptop',
  'The cable': 'plug',
  'The monitor': 'monitor',
  'Describe it': 'pencil',
  'Try one safe step': ['lifebuoy', 200],
  'Do not open it': 'warning',
  'Who published it first?': 'search',
  'The claim you saw': 'chat-alert',
  'This browser': 'browser',
  'A JSON file': 'file',
  'The other browser': 'browser',
  Phone: 'iphone',
  Online: 'cloud',
  Laptop: 'laptop',
  'The letter A': 'letter',
  'The number 65': 'binary',
  'A copy': ['file', 200],
  'Later edits': ['pencil', 200],
  'One file': ['folder', 200],
  'Settings decide': ['toggles', 200],
  'Before you send': 'mail',
  'Your digital footprint': 'pin',
  You: ['person', 200],
  'Fixed rule': 'bell',
  'Predictive model': 'trend',
  'Generative AI': 'sparkle',
  'A person': 'person',
  'Your question': 'input',
  'Language model': 'robot',
  'A fluent answer': 'chat-alert',
  'A short prompt': 'pencil',
  Look: 'search',
  Swap: 'swap',
  Check: 'toggles',
  'Then paste': 'check-circle',
  'A labelled example': 'file',
  'The model predicts': 'robot',
  Compare: 'target',
  'Adjust the model': 'toggles',
};

const ICON_SIZE = 26;
const icon = (name, x, y) =>
  `<svg x="${x}" y="${y}" width="${ICON_SIZE}" height="${ICON_SIZE}" viewBox="0 0 24 24" class="fig-ico" aria-hidden="true" focusable="false">${glyphBody(name)}</svg>`;

const box = (x, y, w, h, title, sub, cls = '') => {
  const [name, minWidth = 100] = [].concat(blockIcons[title] ?? []);
  const shift = name && w >= minWidth ? 18 : 0;
  return (
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" class="fig-node ${cls}"/>` +
    (shift ? icon(name, x + 10, y + (h - ICON_SIZE) / 2) : '') +
    label(x + w / 2 + shift, y + (sub ? 24 : h / 2 + 6), title, 'fig-ti') +
    (sub ? label(x + w / 2 + shift, y + 44, sub) : '')
  );
};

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
        box(20, 106, 200, 56, 'Processing', 'processor runs software') +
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
        ['Wi-Fi', 'Home router', 'joins your network', ' fig-dash'],
        ['Ethernet', 'Home router', 'joins your network', ' fig-thick'],
        ['Mobile data', 'Mobile network', 'via your provider', ' fig-dash'],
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

  // Two routes after an unexpected message: use its link or number, or use your own.
  'scam-routes': {
    viewBox: '0 0 360 235',
    body: () => {
      const id = 'scam-routes';
      const text = (x, y, rows) =>
        rows.map((row, i) => label(x, y + i * 18, row, 'fig-tx')).join('');
      return (
        arrow(id) +
        box(50, 10, 260, 52, 'Unexpected message', 'asks you to act now') +
        line(id, 130, 64, 90, 108) +
        line(id, 230, 64, 270, 108) +
        `<rect x="10" y="110" width="160" height="116" rx="8" class="fig-node fig-off"/>` +
        label(90, 134, '✕ Not this', 'fig-ti') +
        text(90, 156, [
          'Reply, or use the',
          'link or number',
          'in the message',
        ]) +
        label(90, 216, 'May be the scammer', 'fig-su') +
        `<rect x="190" y="110" width="160" height="116" rx="8" class="fig-node fig-on"/>` +
        label(270, 134, '✓ Do this', 'fig-ti') +
        text(270, 156, [
          'Open your own app,',
          'or call a number',
          'you already know',
        ]) +
        label(270, 216, 'Reaches the real one', 'fig-su')
      );
    },
  },

  // A reused password exposes every account that shares it; unique ones do not.
  'password-reuse': {
    viewBox: '0 0 360 285',
    body: () => {
      const accounts = ['Email', 'Bank', 'Shop'];
      const column = (x, head, passwords, shared) =>
        label(x + 82, 18, head, 'fig-ti') +
        accounts
          .map((name, i) => {
            const leaked = i === 2;
            const cls = leaked ? 'fig-on' : shared ? 'fig-off' : '';
            const sub = leaked ? `${passwords[i]}, leaked` : passwords[i];
            return box(x, 32 + i * 66, 165, 56, name, sub, cls);
          })
          .join('') +
        (shared
          ? [0, 1]
              .map(
                (i) =>
                  `<line x1="${x + 82}" y1="${88 + i * 66}" x2="${x + 82}" y2="${98 + i * 66}" class="fig-line fig-dash"/>`,
              )
              .join('')
          : '');
      return (
        column(
          10,
          'One password',
          ['password A', 'password A', 'password A'],
          true,
        ) +
        column(
          185,
          'Unique passwords',
          ['password B', 'password C', 'password D'],
          false,
        ) +
        label(92, 250, 'The Shop leak also puts', 'fig-su') +
        label(92, 268, 'Email and Bank at risk', 'fig-su') +
        label(267, 250, 'The Shop leak affects', 'fig-su') +
        label(267, 268, 'only the Shop account', 'fig-su')
      );
    },
  },

  // Layers of sign-in protection, with recovery as the way back in.
  'account-layers': {
    viewBox: '0 0 360 265',
    body: () => {
      const id = 'account-layers';
      const dot = (y, n) =>
        `<circle cx="26" cy="${y}" r="12" class="fig-dot"/>` +
        label(26, y + 5, String(n), 'fig-num');
      return (
        arrow(id) +
        box(50, 10, 300, 56, 'Password or passkey', 'the first check') +
        dot(38, 1) +
        line(id, 200, 68, 200, 84) +
        box(50, 86, 300, 56, 'Second factor', 'an app, security key or code') +
        dot(114, 2) +
        line(id, 200, 144, 200, 160) +
        box(
          50,
          162,
          300,
          56,
          'Recovery',
          'backup codes, recovery email or phone',
          'fig-off',
        ) +
        dot(190, 3) +
        label(180, 244, 'Set up recovery before you lose access', 'fig-su')
      );
    },
  },

  // An app asks, you decide, and you can change your mind.
  'permission-choices': {
    viewBox: '0 0 360 300',
    body: () => {
      const id = 'permission-choices';
      return (
        arrow(id) +
        box(
          50,
          10,
          260,
          52,
          'An app asks for access',
          'camera, microphone, location',
        ) +
        line(id, 180, 64, 180, 90) +
        box(110, 92, 140, 44, 'You decide', '', 'fig-on') +
        line(id, 150, 138, 64, 170) +
        line(id, 180, 138, 180, 170) +
        line(id, 210, 138, 296, 170) +
        box(10, 172, 108, 52, 'Allow', 'every time') +
        box(126, 172, 108, 52, 'Allow', 'while using') +
        box(242, 172, 108, 52, 'Don’t', 'allow') +
        box(
          10,
          246,
          340,
          44,
          'You can change it later in Settings',
          '',
          'fig-off',
        )
      );
    },
  },

  // Order of steps after a suspected account break-in.
  'incident-steps': {
    viewBox: '0 0 360 335',
    body: () => {
      const id = 'incident-steps';
      const steps = [
        ['Secure the account', 'trusted device, official site'],
        ['Check recovery details', 'recovery email, phone, sessions'],
        ['Change reused passwords', 'any account sharing that password'],
        ['Tell the bank or provider', 'if money or identity may be involved'],
      ];
      return (
        arrow(id) +
        steps
          .map(
            ([a, b], i) =>
              box(50, 10 + i * 80, 300, 56, a, b) +
              `<circle cx="26" cy="${38 + i * 80}" r="12" class="fig-dot"/>` +
              label(26, 43 + i * 80, String(i + 1), 'fig-num'),
          )
          .join('') +
        [0, 1, 2]
          .map((i) => line(id, 200, 68 + i * 80, 200, 88 + i * 80))
          .join('')
      );
    },
  },

  // Three places to look when a setting or app is not where a guide says.
  'find-it': {
    viewBox: '0 0 360 250',
    body: () => {
      const id = 'find-it';
      return (
        arrow(id) +
        box(
          20,
          10,
          320,
          56,
          'Search for its name',
          'the quickest way on most devices',
          'fig-on',
        ) +
        line(id, 180, 68, 180, 90) +
        label(196, 84, 'not found', 'fig-su', 'start') +
        box(
          20,
          92,
          320,
          56,
          'Search inside Settings',
          'Settings usually has its own search',
        ) +
        line(id, 180, 150, 180, 172) +
        label(196, 166, 'still lost', 'fig-su', 'start') +
        box(
          20,
          174,
          320,
          56,
          'Go back to the start',
          'home screen or desktop, then try again',
        )
      );
    },
  },

  // The desk and filing cabinet picture of processor, memory and storage.
  'memory-desk': {
    viewBox: '0 0 360 275',
    body: () => {
      const id = 'memory-desk';
      const both = (x, y1, y2) =>
        `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" class="fig-line" marker-start="url(#arrow-${id})" marker-end="url(#arrow-${id})"/>`;
      return (
        arrow(id) +
        box(
          30,
          10,
          300,
          56,
          'Processor',
          'like a worker who follows instructions',
        ) +
        both(180, 68, 100) +
        label(196, 90, 'uses what is in RAM', 'fig-su', 'start') +
        box(
          30,
          102,
          300,
          56,
          'RAM (memory)',
          'like a desk: what you are using now',
          'fig-on',
        ) +
        both(180, 160, 192) +
        label(196, 182, 'open and save', 'fig-su', 'start') +
        box(
          30,
          194,
          300,
          56,
          'Storage',
          'like a filing cabinet: kept when off',
        ) +
        label(180, 268, 'A simplified picture, not a real layout', 'fig-su')
      );
    },
  },

  // What happens between an update appearing and it being active.
  'update-steps': {
    viewBox: '0 0 360 335',
    body: () => {
      const id = 'update-steps';
      const steps = [
        ['Update available', 'the device downloads it'],
        ['Save your work', 'then choose a convenient time'],
        ['Restart', 'many updates finish installing here'],
        ['New version active', 'the fix or feature now works'],
      ];
      return (
        arrow(id) +
        steps
          .map(
            ([a, b], i) =>
              box(50, 10 + i * 80, 300, 56, a, b, i === 2 ? 'fig-on' : '') +
              `<circle cx="26" cy="${38 + i * 80}" r="12" class="fig-dot"/>` +
              label(26, 43 + i * 80, String(i + 1), 'fig-num'),
          )
          .join('') +
        [0, 1, 2]
          .map((i) => line(id, 200, 68 + i * 80, 200, 88 + i * 80))
          .join('')
      );
    },
  },

  // A chain of links between a computer and a monitor; each must support the job.
  'cable-chain': {
    viewBox: '0 0 360 265',
    body: () => {
      const id = 'cable-chain';
      return (
        arrow(id) +
        box(
          30,
          10,
          300,
          56,
          'The computer’s port',
          'does it support video output?',
        ) +
        line(id, 180, 68, 180, 90) +
        box(
          30,
          92,
          300,
          56,
          'The cable',
          'supports video, seated at both ends?',
          'fig-on',
        ) +
        line(id, 180, 150, 180, 172) +
        box(30, 174, 300, 56, 'The monitor', 'set to the right input?') +
        label(180, 254, 'Change one link at a time', 'fig-su')
      );
    },
  },

  // A repeating cycle: describe, try one safe step, check, then note or undo.
  'troubleshoot-loop': {
    viewBox: '0 0 360 330',
    body: () => {
      const id = 'troubleshoot-loop';
      const text = (x, y, rows) =>
        rows.map((row, i) => label(x, y + i * 18, row, 'fig-tx')).join('');
      return (
        arrow(id) +
        box(30, 10, 170, 56, 'Describe it', 'what went wrong') +
        line(id, 115, 68, 115, 88) +
        box(30, 90, 170, 56, 'Try one safe step', 'simplest first') +
        line(id, 115, 148, 115, 168) +
        `<rect x="30" y="170" width="170" height="56" rx="8" class="fig-node fig-on"/>` +
        label(115, 204, 'Did it help?', 'fig-ti') +
        line(id, 202, 198, 228, 198) +
        label(215, 190, 'Yes', 'fig-ti') +
        `<rect x="230" y="170" width="120" height="56" rx="8" class="fig-node"/>` +
        text(290, 194, ['Note what', 'fixed it']) +
        line(id, 115, 228, 115, 258) +
        label(127, 248, 'No', 'fig-ti', 'start') +
        `<rect x="30" y="260" width="170" height="56" rx="8" class="fig-node"/>` +
        text(115, 284, ['Undo it, then try', 'the next step']) +
        `<path d="M28 288H12V118H28" class="fig-line fig-dash" marker-end="url(#arrow-${id})"/>`
      );
    },
  },

  // Questions to ask before opening a download.
  'download-check': {
    viewBox: '0 0 360 335',
    body: () => {
      const id = 'download-check';
      const qs = [
        ['Did you ask for it?', 'an unexpected file is a warning sign'],
        ['Do the name and type match?', 'what you expected, such as .pdf'],
        ['Do you know where it came from?', 'the sender or the site'],
      ];
      return (
        arrow(id) +
        qs.map(([a, b], i) => box(20, 10 + i * 76, 320, 56, a, b)).join('') +
        [0, 1]
          .map((i) => line(id, 180, 68 + i * 76, 180, 84 + i * 76))
          .join('') +
        label(196, 238, 'any “no” leads to', 'fig-su', 'start') +
        line(id, 180, 222, 180, 250) +
        box(
          20,
          252,
          320,
          70,
          'Do not open it',
          'delete it, or ask the sender',
          'fig-on',
        )
      );
    },
  },

  // Export from one browser, a JSON file, then import into another.
  'progress-move': {
    viewBox: '0 0 360 330',
    body: () => {
      const id = 'progress-move';
      return (
        arrow(id) +
        box(30, 10, 300, 56, 'This browser', 'your progress is saved here') +
        line(id, 180, 68, 180, 90) +
        label(196, 84, 'Export progress', 'fig-su', 'start') +
        box(
          30,
          92,
          300,
          56,
          'A JSON file',
          'structured text: IDs, completion',
          'fig-on',
        ) +
        line(id, 180, 150, 180, 172) +
        label(196, 166, 'move it, then Import', 'fig-su', 'start') +
        box(
          30,
          174,
          300,
          70,
          'The other browser',
          'previews, then merges progress',
        ) +
        label(180, 270, 'Importing the same file twice', 'fig-su') +
        label(180, 288, 'does not duplicate progress', 'fig-su')
      );
    },
  },

  // Sync keeps copies in step, so a deletion spreads; a backup stays separate.
  'sync-backup': {
    viewBox: '0 0 360 290',
    body: () => {
      const id = 'sync-backup';
      const both = (x1, x2, y) =>
        `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" class="fig-line" marker-start="url(#arrow-${id})" marker-end="url(#arrow-${id})"/>`;
      return (
        arrow(id) +
        label(180, 20, 'Sync: copies kept in step', 'fig-ti') +
        box(10, 32, 100, 56, 'Phone') +
        box(130, 32, 100, 56, 'Online', 'account') +
        box(250, 32, 100, 56, 'Laptop') +
        both(112, 128, 60) +
        both(232, 248, 60) +
        line(id, 180, 90, 180, 130) +
        label(196, 116, 'copied on a schedule', 'fig-su', 'start') +
        `<rect x="70" y="132" width="220" height="56" rx="8" class="fig-node fig-off"/>` +
        label(180, 156, 'Backup copy', 'fig-ti') +
        label(180, 176, 'kept separately', 'fig-su') +
        label(180, 214, 'A deletion can spread through sync.', 'fig-su') +
        label(180, 234, 'A backup is a separate copy for recovery.', 'fig-su') +
        label(180, 254, 'Test it by opening a file from it.', 'fig-su')
      );
    },
  },

  // A letter becomes a number, then a byte; the wrong encoding gives strange symbols.
  'text-bytes': {
    viewBox: '0 0 360 345',
    body: () => {
      const id = 'text-bytes';
      return (
        arrow(id) +
        box(30, 10, 300, 56, 'The letter A') +
        line(id, 180, 68, 180, 88) +
        box(
          30,
          90,
          300,
          56,
          'The number 65',
          'ASCII and UTF-8 agree for this letter',
        ) +
        line(id, 180, 148, 180, 168) +
        box(30, 170, 300, 56, 'One byte: 01000001', '65 written in binary') +
        line(id, 100, 228, 100, 258) +
        line(id, 260, 228, 260, 258) +
        box(10, 260, 170, 62, 'Same encoding', 'read back as A', 'fig-on') +
        box(190, 260, 160, 62, 'Different one', 'strange symbols', 'fig-off')
      );
    },
  },

  // A small table with a range and a SUM formula.
  'spreadsheet-sum': {
    viewBox: '0 0 360 300',
    body: () => {
      const rows = [
        ['Mon', '10'],
        ['Tue', '20'],
        ['Wed', '15'],
      ];
      const cell = (x, y, w, text, cls = '') =>
        `<rect x="${x}" y="${y}" width="${w}" height="34" class="fig-node ${cls}"/>` +
        label(x + w / 2, y + 23, text, 'fig-tx');
      return (
        label(105, 20, 'A', 'fig-ti') +
        label(245, 20, 'B', 'fig-ti') +
        [1, 2, 3, 4]
          .map((n, i) => label(22, 52 + i * 36, String(n), 'fig-ti'))
          .join('') +
        rows
          .map(
            ([a, b], i) =>
              cell(40, 30 + i * 36 + 0, 130, a) +
              cell(180, 30 + i * 36, 130, b, 'fig-on'),
          )
          .join('') +
        cell(40, 138, 130, 'Total') +
        cell(180, 138, 130, '=SUM(B1:B3)') +
        label(180, 196, 'B1:B3 is the range: a block of cells.', 'fig-su') +
        label(180, 216, 'The formula shows 45 and recalculates', 'fig-su') +
        label(180, 236, 'if a number in the range changes.', 'fig-su') +
        label(180, 262, 'Numbers are examples only.', 'fig-su')
      );
    },
  },

  // An attachment is a copy; a link points to one file with access settings.
  'attachment-link': {
    viewBox: '0 0 360 285',
    body: () => {
      const id = 'attachment-link';
      return (
        label(92, 18, 'Attachment', 'fig-ti') +
        label(267, 18, 'Link', 'fig-ti') +
        box(10, 32, 165, 56, 'A copy', 'goes with the email') +
        line(id, 92, 90, 92, 106) +
        box(10, 108, 165, 56, 'Later edits', 'do not reach it') +
        box(185, 32, 165, 56, 'One file', 'stays where stored') +
        line(id, 267, 90, 267, 106) +
        box(185, 108, 165, 56, 'Settings decide', 'view, comment, edit') +
        `<path d="M92 166v14h88M267 166v14h-87" class="fig-line"/>` +
        line(id, 180, 180, 180, 198) +
        box(
          20,
          200,
          320,
          56,
          'Before you send',
          'who can open it, and can they edit?',
          'fig-on',
        )
      );
    },
  },

  // Follow a claim back to where it started and check it against other sources.
  'claim-trace': {
    viewBox: '0 0 360 335',
    body: () => {
      const id = 'claim-trace';
      const steps = [
        [
          'Do independent sources agree?',
          'separate reports, not copies',
          'fig-on',
        ],
        ['What does the original say?', 'compare it with the message', ''],
        ['Who published it first?', 'the author and the date', ''],
        ['The claim you saw', 'a post or a screenshot', ''],
      ];
      return (
        arrow(id) +
        label(180, 14, 'Follow it back', 'fig-su') +
        steps
          .map(([a, b, c], i) => box(20, 22 + i * 76, 320, 56, a, b, c))
          .join('') +
        [0, 1, 2]
          .map((i) => line(id, 180, 98 + i * 76, 180, 80 + i * 76))
          .join('')
      );
    },
  },

  // Three sources of a digital footprint feed into one picture of you.
  'footprint-sources': {
    viewBox: '0 0 360 235',
    body: () => {
      const id = 'footprint-sources';
      return (
        arrow(id) +
        box(8, 10, 108, 60, 'You', 'post and share') +
        box(126, 10, 108, 60, 'Others', 'post about you') +
        box(244, 10, 108, 60, 'Services', 'log activity') +
        line(id, 62, 72, 150, 108) +
        line(id, 180, 72, 180, 108) +
        line(id, 298, 72, 210, 108) +
        box(
          40,
          110,
          280,
          56,
          'Your digital footprint',
          'some of it you can change',
          'fig-on',
        ) +
        label(180, 198, 'Active: you create it.', 'fig-su') +
        label(180, 218, 'Passive: it is recorded about you.', 'fig-su')
      );
    },
  },

  // A robot on a strip of squares: exact steps with a start, a direction and a stop.
  'robot-steps': {
    viewBox: '0 0 360 275',
    body: () => {
      const id = 'robot-steps';
      return (
        arrow(id) +
        box(30, 10, 120, 60, 'Goal', 'stop here', 'fig-on') +
        line(id, 90, 108, 90, 74) +
        label(110, 96, 'move forward', 'fig-su', 'start') +
        box(30, 110, 120, 60, '', '') +
        line(id, 90, 208, 90, 174) +
        label(110, 196, 'move forward', 'fig-su', 'start') +
        box(30, 210, 120, 60, 'Start', '▲ facing north')
      );
    },
  },

  // A name holds a value; the same steps give a different result for a different value.
  'variable-flow': {
    viewBox: '0 0 360 335',
    body: () => {
      const id = 'variable-flow';
      return (
        arrow(id) +
        box(30, 10, 300, 56, 'Input', 'the person types: Sam') +
        line(id, 180, 68, 180, 88) +
        box(
          30,
          90,
          300,
          56,
          'Variable',
          'name holds the text "Sam"',
          'fig-on',
        ) +
        line(id, 180, 148, 180, 168) +
        box(30, 170, 300, 56, 'Output', 'the program shows: Hello, Sam') +
        `<rect x="30" y="248" width="300" height="76" rx="8" class="fig-node fig-off"/>` +
        label(180, 274, 'Type Lee instead', 'fig-ti') +
        label(180, 296, 'Same steps, new value:', 'fig-su') +
        label(180, 314, 'Hello, Lee', 'fig-su')
      );
    },
  },

  // A loop with a counter: set it, test it, act, and stop when the test fails.
  'loop-counter': {
    viewBox: '0 0 360 265',
    body: () => {
      const id = 'loop-counter';
      const text = (x, y, rows) =>
        rows.map((row, i) => label(x, y + i * 18, row, 'fig-tx')).join('');
      return (
        arrow(id) +
        box(10, 10, 130, 40, 'Counter = 0') +
        line(id, 75, 52, 75, 72) +
        `<rect x="10" y="74" width="170" height="56" rx="8" class="fig-node fig-on"/>` +
        text(95, 98, ['Is the counter', 'below 3?']) +
        line(id, 182, 102, 224, 102) +
        label(203, 94, 'Yes', 'fig-ti') +
        `<rect x="226" y="62" width="124" height="80" rx="8" class="fig-node"/>` +
        text(288, 92, ['Move forward,', 'then add 1', 'to the counter']) +
        `<path d="M288 60V40H160V72" class="fig-line fig-dash" marker-end="url(#arrow-${id})"/>` +
        line(id, 95, 132, 95, 160) +
        label(107, 152, 'No', 'fig-ti', 'start') +
        box(10, 162, 170, 40, 'Stop') +
        label(190, 232, 'Starts at 0 and stops at 3: three moves.', 'fig-su') +
        label(190, 252, '“At most 3” would give a fourth move.', 'fig-su')
      );
    },
  },

  // The three jobs of a web page, and which one to suspect for which problem.
  'page-jobs': {
    viewBox: '0 0 360 250',
    body: () => {
      const id = 'page-jobs';
      const rows = [
        ['HTML', 'content and structure', 'Wrong words?'],
        ['CSS', 'color and spacing', 'Wrong spacing?'],
        ['JavaScript', 'behavior', 'Button does nothing?'],
      ];
      return (
        arrow(id) +
        rows
          .map(
            ([a, b, c], i) =>
              box(10, 10 + i * 70, 170, 56, a, b) +
              line(id, 184, 38 + i * 70, 198, 38 + i * 70) +
              label(206, 43 + i * 70, c, 'fig-tx', 'start'),
          )
          .join('') +
        label(180, 236, 'Start with the matching job.', 'fig-su')
      );
    },
  },

  // Three kinds of tool people call AI, and the person who stays responsible.
  'ai-kinds': {
    viewBox: '0 0 360 300',
    body: () => {
      const id = 'ai-kinds';
      return (
        arrow(id) +
        label(180, 16, 'Three kinds of tool', 'fig-su') +
        box(30, 26, 300, 56, 'Fixed rule', 'a timer: at 7:00, ring') +
        box(
          30,
          92,
          300,
          56,
          'Predictive model',
          'a spam filter: estimates a label',
        ) +
        box(
          30,
          158,
          300,
          56,
          'Generative AI',
          'a drafting tool: makes new text',
        ) +
        line(id, 180, 216, 180, 232) +
        box(
          30,
          234,
          300,
          56,
          'A person',
          'sets the goal and reviews the result',
          'fig-on',
        )
      );
    },
  },

  // A language model continues text from patterns; the reader checks the claims.
  'chatbot-path': {
    viewBox: '0 0 360 345',
    body: () => {
      const id = 'chatbot-path';
      return (
        arrow(id) +
        box(30, 10, 300, 56, 'Your question', 'and any context you give') +
        line(id, 180, 68, 180, 88) +
        box(
          30,
          90,
          300,
          56,
          'Language model',
          'continues text using learned patterns',
        ) +
        line(id, 180, 148, 180, 168) +
        box(
          30,
          170,
          300,
          56,
          'A fluent answer',
          'may include an invented fact',
        ) +
        line(id, 180, 228, 180, 248) +
        box(30, 250, 300, 66, 'You', 'open the source and check it', 'fig-on') +
        label(180, 336, 'Fluent does not mean true.', 'fig-su')
      );
    },
  },

  // A short prompt plus a goal, context and format becomes a clearer prompt.
  'prompt-parts': {
    viewBox: '0 0 360 320',
    body: () => {
      const id = 'prompt-parts';
      const text = (x, y, rows) =>
        rows.map((row, i) => label(x, y + i * 18, row, 'fig-tx')).join('');
      return (
        arrow(id) +
        box(30, 10, 300, 56, 'A short prompt', '“explain Wi-Fi”') +
        line(id, 180, 68, 180, 86) +
        label(196, 82, 'add', 'fig-su', 'start') +
        box(10, 88, 108, 56, 'Goal', 'what you want') +
        box(126, 88, 108, 56, 'Context', 'who it is for') +
        box(242, 88, 108, 56, 'Format', 'length, style') +
        `<path d="M64 146v14h116M296 146v14h-116" class="fig-line"/>` +
        line(id, 180, 160, 180, 178) +
        `<rect x="30" y="180" width="300" height="82" rx="8" class="fig-node fig-on"/>` +
        label(180, 204, 'A clearer prompt', 'fig-ti') +
        text(180, 224, [
          '“Explain Wi-Fi to a beginner in',
          'three sentences, with a home example.”',
        ]) +
        label(180, 290, 'Then check the answer and refine again.', 'fig-su')
      );
    },
  },

  // Three checks before pasting something into an AI tool.
  'paste-check': {
    viewBox: '0 0 360 335',
    body: () => {
      const id = 'paste-check';
      const steps = [
        ['Look', 'private data, passwords, secrets?'],
        ['Swap', 'use a made-up example, same shape'],
        ['Check', 'the tool’s settings and your rules'],
      ];
      return (
        arrow(id) +
        steps
          .map(
            ([a, b], i) =>
              box(50, 10 + i * 80, 300, 56, a, b, i === 1 ? 'fig-on' : '') +
              `<circle cx="26" cy="${38 + i * 80}" r="12" class="fig-dot"/>` +
              label(26, 43 + i * 80, String(i + 1), 'fig-num'),
          )
          .join('') +
        [0, 1]
          .map((i) => line(id, 200, 68 + i * 80, 200, 88 + i * 80))
          .join('') +
        line(id, 200, 228, 200, 248) +
        box(50, 250, 300, 56, 'Then paste', 'only what is safe to share') +
        label(180, 326, 'When in doubt, leave it out.', 'fig-su')
      );
    },
  },

  // The more serious the consequence, the more checking an answer deserves.
  'checking-scale': {
    viewBox: '0 0 360 290',
    body: () => {
      const id = 'checking-scale';
      return (
        arrow(id) +
        box(
          20,
          10,
          320,
          56,
          'Serious consequences',
          'check carefully, ask a qualified person',
          'fig-on',
        ) +
        box(
          50,
          78,
          260,
          56,
          'Shared or acted on',
          'check the source, then another',
        ) +
        box(80, 146, 200, 56, 'Low stakes', 'a quick second look') +
        label(180, 226, 'The more that depends on the answer,', 'fig-su') +
        label(180, 246, 'the more checking it deserves.', 'fig-su')
      );
    },
  },

  // The training loop, and using a trained model as a separate step.
  'training-loop': {
    viewBox: '0 0 360 365',
    body: () => {
      const id = 'training-loop';
      const steps = [
        ['A labelled example', 'a photo and its correct label'],
        ['The model predicts', 'its best guess at the label'],
        ['Compare', 'how far is it from the correct label?'],
        ['Adjust the model', 'so it does a little better'],
      ];
      return (
        arrow(id) +
        steps
          .map(([a, b], i) =>
            box(44, 10 + i * 72, 296, 52, a, b, i === 3 ? 'fig-on' : ''),
          )
          .join('') +
        [0, 1, 2]
          .map((i) => line(id, 192, 64 + i * 72, 192, 80 + i * 72))
          .join('') +
        `<path d="M44 252H16V36H42" class="fig-line fig-dash" marker-end="url(#arrow-${id})"/>` +
        label(192, 306, 'Repeated over many examples', 'fig-su') +
        `<rect x="44" y="314" width="296" height="44" rx="8" class="fig-node fig-off"/>` +
        label(192, 341, 'Later: label a new photo (no change)', 'fig-tx')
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

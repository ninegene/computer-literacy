// Original line icons drawn for this site (MIT, same as the source code). Every glyph is
// drawn on a 24x24 grid with a stroke, so it takes its colour from CSS (`currentColor`).
// Icons are decorative: the title always sits next to them, so they are `aria-hidden`.
// To add an icon, see "Icons" in AGENTS.md.
export const glyphs = {
  // categories
  laptop:
    '<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',
  folder:
    '<path d="M3 7a1 1 0 0 1 1-1h5l2 2.5h8a1 1 0 0 1 1 1V18a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/>',
  globe:
    '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  shield: '<path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z"/>',
  users:
    '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14c2.5 0 4 2 4 5"/>',
  brackets: '<path d="M8 6l-6 6 6 6M16 6l6 6-6 6M14 4l-4 16"/>',
  sparkle:
    '<path d="M11 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/><path d="M19 3v4M17 5h4"/>',
  network:
    '<circle cx="5" cy="6" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="8" r="2"/><circle cx="19" cy="17" r="2"/><path d="M7 6.5l3.2 4M7 17.5l3.2-4M14 11l3.3-2M14 13l3.3 3"/>',
  // devices
  chip: '<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
  drive:
    '<rect x="3" y="7" width="18" height="10" rx="2"/><path d="M7 14h5"/><circle cx="17" cy="14" r="0.8"/>',
  apps: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  plug: '<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"/>',
  lifebuoy:
    '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M5.6 5.6l3.5 3.5M14.9 14.9l3.5 3.5M18.4 5.6l-3.5 3.5M9.1 14.9l-3.5 3.5"/>',
  // files and data
  download: '<path d="M12 4v11M7 11l5 5 5-5M4 20h16"/>',
  swap: '<path d="M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4"/>',
  cloud:
    '<path d="M7 18a4.5 4.5 0 0 1-.5-9A6 6 0 0 1 18 9.5 4 4 0 0 1 17.5 18z"/>',
  binary:
    '<ellipse cx="6.5" cy="7" rx="2.5" ry="3.5"/><path d="M15 5l2-1.5V10.5M6 15.5l2-1.5V20"/><ellipse cx="17" cy="17" rx="2.5" ry="3.5"/>',
  letter: '<path d="M4 20L10 5l6 15M6.5 15h7M18 11h3M19.5 9v6"/>',
  table:
    '<rect x="3" y="4" width="18" height="16" rx="1.5"/><path d="M3 9h18M3 14h18M9 4v16"/>',
  // internet
  wifi: '<path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',
  signal: '<path d="M5 20v-4M10 20v-8M15 20V8M20 20V4"/>',
  router:
    '<rect x="3" y="13" width="18" height="6" rx="1.5"/><path d="M7 16h.01M11 16h.01M7 13V6M17 13V6"/>',
  server:
    '<rect x="4" y="4" width="16" height="6" rx="1.5"/><rect x="4" y="14" width="16" height="6" rx="1.5"/><path d="M8 7h.01M8 17h.01M12 10v4"/>',
  browser:
    '<rect x="3" y="4" width="18" height="16" rx="1.5"/><path d="M3 9h18M6 6.5h.01M9 6.5h.01"/><circle cx="12" cy="14.5" r="2.5"/><path d="M14 16.5l2 2"/>',
  fork: '<path d="M12 21v-8M12 13L6 7M12 13l6-6M4 9l2-4 4 2M20 9l-2-4-4 2" transform="translate(0 0)"/>',
  // security
  warning: '<path d="M12 3l10 17H2z"/><path d="M12 10v5M12 17.5v.01"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3M14 9l2 2"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3M12 15v2"/>',
  toggles:
    '<rect x="3" y="4" width="18" height="6" rx="3"/><circle cx="7" cy="7" r="1.5"/><rect x="3" y="14" width="18" height="6" rx="3"/><circle cx="17" cy="17" r="1.5"/>',
  bell: '<path d="M6 17V11a6 6 0 0 1 12 0v6l2 2H4zM10 21h4"/>',
  // life online
  mail: '<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M3 7l9 7 9-7"/>',
  'check-circle': '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>',
  pin: '<path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>',
  // programming
  steps: '<path d="M3 20h5v-5h5v-5h5V5h3"/>',
  input:
    '<rect x="3" y="7" width="18" height="10" rx="1.5"/><path d="M7 10.500v3"/>',
  bug: '<rect x="8" y="8" width="8" height="12" rx="4"/><path d="M9 8a3 3 0 0 1 6 0M12 12v8M4 12h4M16 12h4M5 6l3 2.500M19 6l-3 2.500M5 19l3-2.500M19 19l-3-2.500"/>',
  page: '<path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5M10 13l-2 2 2 2M14 13l2 2-2 2"/>',
  // using AI
  robot:
    '<rect x="4" y="8" width="16" height="11" rx="2.500"/><path d="M12 4v4M9 13h.01M15 13h.01M9 16.500h6"/><circle cx="12" cy="3.500" r="0.800"/>',
  'chat-alert':
    '<path d="M4 5h16v11H11l-5 4v-4H4z"/><path d="M12 8.500v3M12 13.500v.01"/>',
  pencil: '<path d="M4 20l1-4L16 5l3 3L8 19zM14 7l3 3"/>',
  'eye-off':
    '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM3 3l18 18"/>',
  'search-check':
    '<circle cx="10.500" cy="10.500" r="6.500"/><path d="M21 21l-5.500-5.500M8 10.500l2 2 3.500-4"/>',
  // how AI learns
  trend: '<path d="M3 4v16h18M6 15l4-4 3 3 6-7"/>',
  target:
    '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  // platform badges
  windows:
    '<path d="M3 5.500l8-1.200v7H3zM13 4l8-1.500v9h-8zM3 13h8v7l-8-1.200zM13 13h8v9l-8-1.500z"/>',
  command:
    '<path d="M9 9V6.500A2.500 2.500 0 1 0 6.500 9H9zM9 9h6M15 9V6.500A2.500 2.500 0 1 1 17.500 9H15zM9 9v6M15 9v6M9 15v2.500A2.500 2.500 0 1 1 6.500 15H9zM15 15v2.500a2.500 2.500 0 1 0 2.500-2.500H15zM9 15h6"/>',
  iphone:
    '<rect x="7" y="2.500" width="10" height="19" rx="2.500"/><path d="M10.500 5.500h3M10.500 18.500h3"/>',
  android:
    '<rect x="7" y="2.500" width="10" height="19" rx="2"/><path d="M10 17.500l2-2 2 2z"/>',
};

// Drawings used only inside the "Go deeper" figures (see `blockIcons` in figures.js). They are kept
// apart from `glyphs` so the lesson, category and platform icons stay one-to-one.
export const figureGlyphs = {
  monitor:
    '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M9 20h6M12 16v4"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M21 21l-5.5-5.5"/>',
  person:
    '<circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.5-6.5 8-6.5s8 2.5 8 6.5"/>',
  file: '<path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
  bank: '<path d="M3 9l9-5 9 5zM5 10v8M10 10v8M14 10v8M19 10v8M3 20h18"/>',
  cart: '<path d="M3 4h3l2 11h10l2-8H7"/><circle cx="9" cy="19" r="1.200"/><circle cx="17" cy="19" r="1.200"/>',
  headphones:
    '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6" rx="1.500"/><rect x="17" y="14" width="4" height="6" rx="1.500"/>',
};

// The inner markup of a glyph from either set, for drawing inside a figure.
export const glyphBody = (name) => {
  const body = glyphs[name] ?? figureGlyphs[name];
  if (!body) throw new Error(`Unknown icon: ${name}`);
  return body;
};

/** @type {Record<string, string>} */
export const categoryIcons = {
  devices: 'laptop',
  data: 'folder',
  internet: 'globe',
  security: 'shield',
  online: 'users',
  code: 'brackets',
  ai: 'sparkle',
  'machine-learning': 'network',
};

// One icon for each lesson milestone. Platform lessons share their milestone's icon.
/** @type {Record<string, string>} */
export const milestoneIcons = {
  'what-is-a-computer': 'chip',
  'device-navigation': 'compass',
  'processor-memory-storage': 'drive',
  'apps-and-updates': 'apps',
  'cables-and-accessories': 'plug',
  'basic-troubleshooting': 'lifebuoy',
  'find-downloads': 'download',
  'move-learning-progress': 'swap',
  'sync-and-backups': 'cloud',
  'bits-and-binary': 'binary',
  'text-encoding': 'letter',
  'spreadsheet-basics': 'table',
  'wifi-and-internet': 'wifi',
  'connection-types': 'signal',
  'home-network-equipment': 'router',
  'address-to-server': 'server',
  'browsers-search-https': 'browser',
  'connection-troubleshooting': 'fork',
  'spot-a-scam': 'warning',
  'password-managers': 'key',
  'sign-in-and-recovery': 'lock',
  'app-permissions': 'toggles',
  'security-incident-response': 'bell',
  'email-and-sharing': 'mail',
  'check-online-claims': 'check-circle',
  'digital-footprint': 'pin',
  'think-in-steps': 'steps',
  'variables-and-input': 'input',
  'conditions-loops-debugging': 'bug',
  'first-web-page': 'page',
  'what-is-ai': 'robot',
  'chatbots-and-errors': 'chat-alert',
  'prompt-and-refine': 'pencil',
  'ai-data-privacy': 'eye-off',
  'verify-ai-output': 'search-check',
  'how-models-learn': 'trend',
  'test-a-model': 'target',
};

/** @type {Record<string, string>} */
export const platformIcons = {
  windows: 'windows',
  macos: 'command',
  ios: 'iphone',
  android: 'android',
};

const attributes =
  'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"';

export function iconSvg(name, className = 'icon') {
  const body = glyphs[name];
  if (!body) throw new Error(`Unknown icon: ${name}`);
  return `<svg class="${className}" ${attributes}>${body}</svg>`;
}
export const categoryIcon = (id, className) =>
  iconSvg(categoryIcons[id], className);
export const milestoneIcon = (id, className) =>
  iconSvg(milestoneIcons[id], className);
export const platformIcon = (platform, className) =>
  iconSvg(platformIcons[platform], className);

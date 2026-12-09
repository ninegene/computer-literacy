// Glossary for inline term help. A term in lesson or quiz text is not marked by hand: the first
// occurrence of any `match` pattern in each section, and in each quiz question or answer, becomes
// a tappable term that opens a short popup. See `markTerms` below and `docs/translations.md`.
//
// Each entry has:
//   id      Stable identifier. Never reuse or rename an id once published.
//   term    The name shown as the popup title.
//   match   Regular-expression sources matched against lesson text (whole words only).
//           Matching ignores case unless `exact: true` (use it for acronyms such as RAM or DNS).
//   short   A one- or two-sentence definition for a nontechnical beginner.
//   more    Optional extra paragraphs.
//   image   Optional { src, alt, caption }: a picture that we have the right to publish.
//   links   Optional reference links, { label, url, kind?: 'video' }. They open in a new window.
//           Cite only pages that exist and say what the label says; check them again when adding.
// Keep wording plain and cautious. Say "usually" or "often" rather than overstating.

const mdn = (name, label = name) => ({
  label: `MDN Web Docs: ${label}`,
  url: `https://developer.mozilla.org/en-US/docs/Glossary/${name}`,
});
const video = (label, id) => ({
  label,
  url: `https://www.youtube.com/watch?v=${id}`,
  kind: 'video',
});

export const glossary = [
  // Devices
  {
    id: 'processor',
    term: 'Processor (CPU)',
    match: ['processors?', 'CPU'],
    short: 'The part of a computer that carries out instructions.',
    more: [
      'The processor does the calculating. It works together with memory (RAM), which holds data while apps run, and storage, which keeps files.',
    ],
    links: [
      video('Video: CPU, Memory, Input & Output (Code.org)', 'DKGZlaPlVLY'),
    ],
  },
  {
    id: 'ram',
    term: 'RAM',
    match: ['RAM'],
    exact: true,
    short:
      'Working memory that a device uses while apps are running. It is different from the storage that keeps your files.',
    more: [
      'Restarting a device generally clears RAM, while saved files stay in storage.',
    ],
    links: [
      video('Video: CPU, Memory, Input & Output (Code.org)', 'DKGZlaPlVLY'),
    ],
  },
  {
    id: 'operating-system',
    term: 'Operating system',
    match: ['operating systems?'],
    short:
      'The software that manages a device and provides services that apps use.',
    more: [
      'Windows, macOS, iOS and Android are examples. The operating system and its version decide how menus and settings look.',
    ],
  },
  {
    id: 'taskbar',
    term: 'Taskbar',
    match: ['taskbar'],
    short:
      'In Windows, the bar along the edge of the screen (by default the bottom) that holds the Start button, Search and the apps you have pinned or open.',
  },
  {
    id: 'bluetooth',
    term: 'Bluetooth',
    match: ['Bluetooth'],
    short:
      'A short-range wireless technology that connects nearby accessories, such as headphones, speakers and keyboards, to a device.',
  },
  // Data and encoding
  {
    id: 'bit',
    term: 'Bit',
    match: ['bits?(?= (?:make|give|can|are)\\b|[,.;:)]|$)'],
    short:
      'The smallest unit of digital information. A bit has one of two values, commonly written 0 or 1.',
    more: ['Eight bits make a byte.'],
    links: [video('Video: Binary & Data (Code.org)', 'USCBCmwMCDA')],
  },
  {
    id: 'byte',
    term: 'Byte',
    match: ['bytes?'],
    short:
      'A group of eight bits. File sizes are counted in bytes and in larger units made from them, such as kilobytes and megabytes.',
    links: [video('Video: Binary & Data (Code.org)', 'USCBCmwMCDA')],
  },
  {
    id: 'binary',
    term: 'Binary',
    match: ['binary'],
    short:
      'A way of writing numbers with only two digits, 0 and 1. Computers use it because electronic parts can be in one of two states, such as on and off.',
    links: [video('Video: Binary & Data (Code.org)', 'USCBCmwMCDA')],
  },
  {
    id: 'encoding',
    term: 'Encoding',
    match: ['encoding'],
    short:
      'A set of rules for representing information in another form, such as turning text into bytes.',
    more: [
      'Sender and reader must use the same encoding, or text can appear as strange symbols.',
    ],
    links: [mdn('Character_encoding', 'Character encoding')],
  },
  {
    id: 'ascii',
    term: 'ASCII',
    match: ['ASCII'],
    exact: true,
    short:
      'An older, small standard that gives numbers to basic English letters, digits and symbols.',
    links: [mdn('ASCII')],
  },
  {
    id: 'unicode',
    term: 'Unicode',
    match: ['Unicode'],
    short:
      'A much larger standard that gives numbers to letters, digits, symbols and emoji from many writing systems, so different devices can show the same text.',
    links: [mdn('Unicode')],
  },
  {
    id: 'file-extension',
    term: 'File extension',
    match: ['file extensions?'],
    short:
      'The part of a filename, often after the last dot, that commonly shows its format, such as .pdf or .jpg.',
  },
  {
    id: 'backup',
    term: 'Backup',
    match: ['backups?'],
    short:
      'A separate copy kept so information can be recovered after loss or damage.',
    more: [
      'A copy is only a backup if it is stored apart from the original, for example on an external drive or in a different service. If both copies are in the same place, one failure can lose both.',
    ],
  },
  {
    id: 'sync',
    term: 'Sync',
    match: ['sync(?:s|ed|ing)?'],
    short:
      'Keeping the same files or settings up to date across more than one device or service.',
    more: [
      'Syncing is not the same as a backup: a change or deletion on one device can be copied to the others.',
    ],
  },
  {
    id: 'cloud',
    term: 'Cloud',
    match: ['cloud'],
    short:
      'Storage or services that run on a company’s computers on the internet, rather than only on your own device.',
  },
  // Networks and the web
  {
    id: 'wifi',
    term: 'Wi-Fi',
    match: ['Wi-Fi'],
    short: 'A wireless connection between a device and a local network.',
    more: [
      'Wi-Fi usually connects your device to a router. Being connected to Wi-Fi does not guarantee that the internet is working, because the router has to be connected onward too.',
    ],
  },
  {
    id: 'ethernet',
    term: 'Ethernet',
    match: ['Ethernet'],
    short:
      'A common way to connect a computer or other device to a network using a cable.',
    more: [
      'An Ethernet cable plugs into a port on your device and a port on a router or similar equipment. A cable can be steadier than Wi-Fi, but it limits where you can put the device.',
    ],
    links: [
      video('Video: Connecting to the Internet (LearnFree)', '93-3zmVvCGU'),
    ],
  },
  {
    id: 'router',
    term: 'Router',
    match: ['routers?'],
    short:
      'A device that passes data between networks, for example between the devices in your home and your internet provider.',
    more: [
      'Many home routers also include Wi-Fi, so people often call that one box “the router”.',
    ],
    links: [
      mdn('Router'),
      video('Video: Connecting to the Internet (LearnFree)', '93-3zmVvCGU'),
    ],
  },
  {
    id: 'modem',
    term: 'Modem',
    match: ['modems?'],
    short:
      'A device that connects your home network to your internet provider’s line or cable.',
    more: ['Some providers supply one box that is both a modem and a router.'],
  },
  {
    id: 'ip-address',
    term: 'IP address',
    match: ['IP address(?:es)?'],
    exact: true,
    short:
      'A number that identifies a device or network so that data can be sent to the right place.',
    more: [
      'It works a little like a postal address for data. People rarely type one: DNS lets you use a name such as example.org instead.',
    ],
    links: [
      mdn('IP_address', 'IP address'),
      video('Video: IP Addresses & DNS (Code.org)', '5o8CwafCxnU'),
    ],
  },
  {
    id: 'dns',
    term: 'DNS',
    match: ['DNS'],
    exact: true,
    short:
      'The domain name system. It helps devices look up the network address that belongs to a domain name.',
    more: [
      'When you type example.org, DNS helps your device find where to send the request. It works a little like looking up a name in a phone book.',
    ],
    links: [
      mdn('DNS'),
      video('Video: IP Addresses & DNS (Code.org)', '5o8CwafCxnU'),
    ],
  },
  {
    id: 'domain-name',
    term: 'Domain name',
    match: ['domain names?'],
    short: 'The readable name of a website or service, such as example.org.',
    links: [mdn('Domain_name', 'Domain name')],
  },
  {
    id: 'url',
    term: 'URL',
    match: ['URLs?'],
    exact: true,
    short:
      'A web address, such as https://example.org/help, that identifies a page or file.',
    links: [mdn('URL')],
  },
  {
    id: 'https',
    term: 'HTTPS',
    match: ['HTTPS'],
    exact: true,
    short:
      'The version of the web protocol that protects data travelling between your browser and a website.',
    more: [
      'It helps stop other people on the network from reading or changing that data, and helps your browser check which domain it reached. It does not prove that a site is honest or safe: scam sites can use HTTPS too.',
    ],
    links: [mdn('HTTPS')],
  },
  {
    id: 'browser',
    term: 'Browser',
    match: ['browsers?'],
    short:
      'The app you use to visit websites, such as Chrome, Safari, Edge or Firefox.',
    links: [mdn('Browser')],
  },
  {
    id: 'server',
    term: 'Server',
    match: ['servers?'],
    short:
      'A computer that stores a website or service and responds when another device asks for it.',
    links: [mdn('Server')],
  },
  {
    id: 'packet',
    term: 'Packet',
    match: ['packets?'],
    short:
      'A small piece of data sent across a network. A larger message is split into packets and put back together at the other end.',
    links: [mdn('Packet')],
  },
  // Security and privacy
  {
    id: 'spam',
    term: 'Spam',
    match: ['spam'],
    short: 'Unwanted messages sent in bulk, such as junk email.',
  },
  {
    id: 'password-manager',
    term: 'Password manager',
    match: ['password managers?'],
    short:
      'A tool that stores your passwords and can create a different, hard-to-guess password for each account.',
    links: [
      {
        label: 'CISA: Use Strong Passwords',
        url: 'https://www.cisa.gov/secure-our-world/use-strong-passwords',
      },
    ],
  },
  {
    id: 'passkey',
    term: 'Passkey',
    match: ['passkeys?'],
    short:
      'A way to sign in without typing a password. You approve the sign-in with your device’s unlock method, such as a fingerprint, face scan or screen-lock code.',
    links: [
      {
        label: 'Google Account Help: Sign in with a passkey',
        url: 'https://support.google.com/accounts/answer/13548313',
      },
      {
        label: 'Apple Support: About the security of passkeys',
        url: 'https://support.apple.com/en-us/102195',
      },
    ],
  },
  {
    id: 'encryption',
    term: 'Encryption',
    match: ['encryption', 'encrypted'],
    short:
      'Scrambling information so that only someone with the right key can read it.',
    links: [mdn('Encryption')],
  },
  {
    id: 'permission',
    term: 'Permission',
    match: ['permissions?'],
    short:
      'A control that lets an app use a feature or information, such as the camera, microphone or your location.',
  },
  // Programming
  {
    id: 'algorithm',
    term: 'Algorithm',
    match: ['algorithms?'],
    short: 'A sequence of instructions for doing a task or solving a problem.',
    links: [mdn('Algorithm')],
  },
  {
    id: 'variable',
    term: 'Variable',
    match: ['variables?'],
    short: 'A name that a program uses to refer to a value.',
    links: [mdn('Variable')],
  },
  {
    id: 'loop',
    term: 'Loop',
    match: ['loops?'],
    short: 'A part of a program that repeats steps until a rule says to stop.',
    links: [mdn('Loop')],
  },
  {
    id: 'html',
    term: 'HTML',
    match: ['HTML'],
    exact: true,
    short:
      'The markup language that describes the structure and content of a web page.',
    links: [mdn('HTML')],
  },
  {
    id: 'css',
    term: 'CSS',
    match: ['CSS'],
    exact: true,
    short:
      'The language that controls how a web page looks, such as its colors, fonts and layout.',
    links: [mdn('CSS')],
  },
  {
    id: 'json',
    term: 'JSON',
    match: ['JSON'],
    exact: true,
    short: 'A text format for structured data, such as lists and named values.',
    links: [mdn('JSON')],
  },
  // AI
  {
    id: 'generative-ai',
    term: 'Generative AI',
    match: ['generative AI'],
    short:
      'A kind of AI system that produces new content, such as text, images or audio.',
  },
  {
    id: 'language-model',
    term: 'Language model',
    match: ['(?:large )?language models?'],
    short:
      'A model trained on a large amount of text that can produce text in response to an input.',
  },
  {
    id: 'prompt',
    term: 'Prompt',
    match: [
      'prompts?(?= (?:an|the|your|to|and|is|can|should|that|with|more|clearly)\\b)',
    ],
    short: 'The instruction or question you give to an AI tool.',
  },
  {
    id: 'machine-learning',
    term: 'Machine learning',
    match: ['machine learning'],
    short:
      'A way of building software that finds patterns in examples, instead of following only rules a person wrote by hand.',
  },
  {
    id: 'training-data',
    term: 'Training data',
    match: ['training data'],
    short: 'The examples used to adjust, or train, a model.',
  },
  {
    id: 'bias',
    term: 'Bias',
    match: ['bias(?:es)?'],
    short: 'A systematic tendency that can lead to unfair or uneven results.',
  },
];

const compiled = new Map();
function patternFor(entry, matches = entry.match) {
  const key = `${entry.id}:${matches.join('|')}`;
  if (!compiled.has(key))
    compiled.set(
      key,
      new RegExp(
        `(?<![\\w-])(?:${matches.join('|')})(?![\\w-])`,
        entry.exact ? 'u' : 'iu',
      ),
    );
  return compiled.get(key);
}

// Translated glossary entries, by language code then term id. A translation supplies `match`
// (so the term can be found in translated text) and any of `term`, `short` and `more`. A field
// left out falls back to English and is marked as English in the popup. A term with no
// translated `match` is not marked in translated text.
export const glossaryTranslations = {};

export function findEntry(id) {
  return glossary.find((entry) => entry.id === id);
}

// The entries to use for a language: English, or English merged with that language's overrides.
export function glossaryFor(
  language = 'en',
  translations = glossaryTranslations,
) {
  if (language === 'en')
    return glossary.map((entry) => ({ ...entry, lang: {} }));
  const overrides = translations[language] ?? {};
  return glossary
    .filter((entry) => overrides[entry.id]?.match?.length)
    .map((entry) => {
      const own = overrides[entry.id];
      const lang = {};
      for (const field of ['term', 'short', 'more']) {
        if (!own[field]) lang[field] = 'en';
      }
      return {
        ...entry,
        term: own.term ?? entry.term,
        short: own.short ?? entry.short,
        more: own.more ?? entry.more,
        match: own.match,
        exact: own.exact ?? false,
        lang,
      };
    });
}

function escapeHtml(text) {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

// Return the segments of `text` with the first occurrence of each glossary term marked:
// [{ text }, { text, term: id }, ...]. Ids in `used` are skipped, and each id marked is added
// to it, so one set can be shared by a whole section to mark a term only once there. Terms
// never overlap: the leftmost match wins, and the longest one on a tie.
export function markTerms(text, entries, used = new Set()) {
  const segments = [];
  let rest = text;
  const taken = new Set();
  while (rest) {
    let best = null;
    for (const entry of entries) {
      if (used.has(entry.id) || taken.has(entry.id)) continue;
      const found = patternFor(entry, entry.match).exec(rest);
      if (
        found &&
        (!best ||
          found.index < best.index ||
          (found.index === best.index && found[0].length > best.text.length))
      )
        best = { id: entry.id, index: found.index, text: found[0] };
    }
    if (!best) break;
    if (best.index) segments.push({ text: rest.slice(0, best.index) });
    segments.push({ text: best.text, term: best.id });
    taken.add(best.id);
    used.add(best.id);
    rest = rest.slice(best.index + best.text.length);
  }
  if (rest) segments.push({ text: rest });
  return segments;
}

// The same, as an HTML string for Astro's `set:html`. Terms are spans that the browser script
// upgrades to buttons, so the text reads normally without JavaScript.
export function termsHtml(text, entries, used) {
  return markTerms(text, entries, used)
    .map((part) =>
      part.term
        ? `<span class="term" data-term="${part.term}">${escapeHtml(part.text)}</span>`
        : escapeHtml(part.text),
    )
    .join('');
}

// The data the popup needs for the terms used on a page, keyed by id.
export function popupData(entries, ids) {
  return Object.fromEntries(
    entries
      .filter((entry) => ids.has(entry.id))
      .map(({ id, term, short, more = [], image, links = [], lang }) => [
        id,
        { term, short, more, image, links, lang },
      ]),
  );
}

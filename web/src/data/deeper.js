// The optional "Go deeper" section of a lesson: a few short paragraphs that add ideas beyond the main
// reading, an optional figure and optional reference links. It is keyed by milestone id, so the
// Windows, macOS, iPhone and Android versions of a lesson share it; keep it platform neutral and do
// not repeat the steps in platform-lessons.js. A lesson with no entry shows no section. It is never
// needed to finish a lesson, and nothing in it may be needed to answer the quiz.
//
// Each entry has:
//   paragraphs  Two to four short paragraphs of plain text. Glossary terms are marked automatically.
//   figure      Optional { id, alt, caption, steps? }. `id` names a drawing in figures.js. `alt` is
//               a real description for people who cannot see it. `caption` says the point of the
//               figure. `steps` is an optional ordered list shown under it as ordinary text.
//   links       Optional [{ label, url }]. Cite only pages that exist and say what the label says;
//               open each one before adding it and record the date in the pull request.
//
// Keep it consistent with the lesson text and its two quiz questions. See AGENTS.md ("Go deeper").

export const deeper = {
  'what-is-a-computer': {
    paragraphs: [
      'Input, processing, storage and output are a way to understand any device, not a list of separate boxes. In a phone they sit close together inside one case. A desktop computer spreads them out, with a separate screen, keyboard and speakers. When you meet an unfamiliar device, ask what goes in, what it does with it, what it keeps and what comes out.',
      'Memory and storage are easy to mix up. Storage keeps your files, including when the device is off. Memory holds what the device is working with right now, and restarting generally clears it. The next lesson looks at both.',
      'A computer follows instructions exactly, but it does not understand them the way a person does. That is why one device can act as a camera, a map or a calculator: the instructions change, not the parts.',
    ],
    figure: {
      id: 'computer-cycle',
      alt: 'Diagram of four boxes. Input, with the examples tap, keyboard and camera, has an arrow down to Processing, where the processor runs software. Processing has an arrow down to Output, with the examples screen, speaker and printer. A separate Storage box, for saved files, sits beside Processing with an arrow in each direction between them.',
      caption:
        'Information goes in, is processed and comes out. Storage sits beside processing because the device saves data to it and reads data back from it.',
    },
    links: [
      {
        label: 'Wikipedia: Computer (overview of what a computer is)',
        url: 'https://en.wikipedia.org/wiki/Computer',
      },
    ],
  },

  'bits-and-binary': {
    paragraphs: [
      'Binary place values work like the ones you already use, with one change. In everyday numbers each place is worth ten times the place to its right. In binary each place is worth two times the place to its right, so from the right the places are worth 1, 2, 4, 8, 16 and so on. A 1 means the place counts and a 0 means it does not. Add up the places that count.',
      'Leading zeros do not change the value, just as 007 and 7 are the same number. Computers often write a whole byte, so five can appear as 00000101.',
      'Binary only describes how a pattern of bits is written. What the pattern means depends on the program that reads it. The same eight bits could be a small number, part of a letter or one piece of a picture. The next lesson on text shows how letters are turned into numbers.',
    ],
    figure: {
      id: 'binary-places',
      alt: 'Diagram of four boxes in a row with the place values 8, 4, 2 and 1 above them. The boxes hold the bits 0, 1, 0 and 1. The two boxes holding 1 have solid outlines and the two holding 0 have dashed outlines. Below the boxes are the amounts that count, 0, 4, 0 and 1, which add up to 5.',
      caption:
        'The binary pattern 0101 is five: the 4 place and the 1 place are on.',
    },
    links: [
      {
        label: 'Wikipedia: Binary number (place values and examples)',
        url: 'https://en.wikipedia.org/wiki/Binary_number',
      },
    ],
  },

  'wifi-and-internet': {
    paragraphs: [
      'Think of getting to a website as a chain of links. Your phone talks to your router by radio. The router connects to your internet provider. The provider connects onward to the many networks that host websites. Each link can work or fail on its own.',
      'Wi-Fi bars mostly show how strong the radio signal from your router is. They cannot show whether the router can reach your provider, or whether the website itself is working. When a page does not load, a useful question is which link in the chain you can check.',
      'Changing one thing at a time narrows it down. If other websites and other devices work, the problem is probably that one website. If nothing loads on any device, look at the router and the provider. Your provider’s support page or phone line can tell you whether there is an outage.',
    ],
    figure: {
      id: 'home-network-path',
      alt: 'Diagram of four boxes stacked from top to bottom: your phone, your router at home, your internet provider and the website’s server, joined by three arrows. The first arrow, from the phone to the router, is thick and labelled Wi-Fi radio link, with the note that Wi-Fi bars describe this link. The other two arrows are dashed and labelled router to your provider and provider to the website, each with the note that bars do not show this link.',
      caption:
        'Wi-Fi bars describe only the first link. The links after the router can fail even when the bars are full.',
    },
    links: [
      {
        label: 'MDN Web Docs: How does the Internet work?',
        url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/How_does_the_Internet_work',
      },
    ],
  },

  'address-to-server': {
    paragraphs: [
      'Computers find each other by IP address, which is a number, but people remember names. DNS connects the two, a little like the contacts list on a phone: you choose a name and the phone uses the number stored with it.',
      'Your device usually asks a DNS service run by your internet provider or another provider, and this is often set up for you automatically. Answers are commonly kept for a while so that visiting the same site again is quicker.',
      'The lookup comes first. Only then does your browser send its request to the address it was given, and the server replies with a page or an error. That is why an error about not finding a website can appear even though your Wi-Fi works: the name could not be looked up, or the server could not be reached. Error wording varies by browser.',
    ],
    figure: {
      id: 'dns-lookup',
      alt: 'Diagram with three columns: your device, a DNS service and a website server. Four numbered arrows run between them. Arrow 1 goes from your device to the DNS service. Arrow 2, dashed, comes back from the DNS service to your device. Arrow 3 goes from your device across to the website server. Arrow 4, dashed, comes back from the website server to your device. The four steps are also listed under the diagram.',
      caption:
        'A DNS lookup happens before the request to the website. Solid arrows are requests and dashed arrows are replies.',
      steps: [
        'Your device asks a DNS service for the IP address that belongs to example.org.',
        'The DNS service answers with an address, such as 192.0.2.10. That number is reserved for use in examples, so it does not lead to a real website.',
        'Your device sends its request to that address.',
        'The website’s server replies with the page, or with an error.',
      ],
    },
    links: [
      {
        label: 'MDN Web Docs: DNS',
        url: 'https://developer.mozilla.org/en-US/docs/Glossary/DNS',
      },
      {
        label: 'RFC 5737: IPv4 address blocks reserved for documentation',
        url: 'https://www.rfc-editor.org/rfc/rfc5737',
      },
    ],
  },

  'test-a-model': {
    paragraphs: [
      'Before training starts, the examples are divided into groups. The model learns from the training examples. The test examples are set aside, and the model sees them only at the end, when its answers are compared with the known correct answers. Many projects also keep a third group for adjusting the model along the way. This lesson keeps to the two groups that matter most to a beginner.',
      'Keeping them apart matters because a model can fit its training examples very closely and still do poorly on new ones. Test examples it has never seen show whether it learned something that works beyond the examples it studied. If test examples leak into the training group, the score looks better than the real performance.',
      'One score can still hide problems. Look at results for different groups and conditions, such as dim photos, and ask whether the test examples resemble what the model will meet in real use.',
    ],
    figure: {
      id: 'train-test-split',
      alt: 'Diagram of a row of ten squares. The first eight have solid outlines and are grouped under the label training examples, the model learns from these. The last two have dashed outlines and are grouped under the label test, set aside. Four steps are listed under the diagram.',
      caption:
        'An example split of ten examples: eight for training and two for testing. Real projects choose their own split.',
      steps: [
        'Set some examples aside before training starts.',
        'Train the model on the rest.',
        'Ask the model to answer the test examples it has never seen.',
        'Compare its answers with the known answers to see how well it handles new cases.',
      ],
    },
    links: [
      {
        label:
          'Google Machine Learning Crash Course: Datasets, dividing the original dataset',
        url: 'https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets',
      },
    ],
  },

  'connection-types': {
    paragraphs: [
      'The four connections differ in what they reach. Wi-Fi and Ethernet join your device to a local network, usually through a router. Mobile data joins your phone to your provider’s mobile network. Bluetooth joins your device to a nearby accessory. Only some of these lead to the internet, and a local network still needs a connection through a provider to reach the wider internet.',
      'A cable is usually less affected by walls and distance than a radio signal, which is why Ethernet is often steadier than Wi-Fi. Real speeds depend on your equipment and your plan, so compare by testing rather than by assuming.',
      'A phone can switch between Wi-Fi and mobile data by itself, depending on its settings. Sharing your phone’s mobile data with another device uses your plan’s data, so check its limits first.',
    ],
    figure: {
      id: 'connection-kinds',
      alt: 'Diagram of four rows. Each row has a connection on the left joined by a line to what it reaches on the right. Wi-Fi, a dashed line for radio, reaches a home router and joins your local network. Ethernet, a thick solid line for a cable, reaches a home router and joins your local network. Mobile data, a dashed line for radio, reaches a mobile network through your provider. Bluetooth, a dotted line for a short-range radio link, reaches headphones that are nearby.',
      caption:
        'Each connection reaches something different. Wi-Fi, Ethernet and mobile data can lead to the internet; Bluetooth links to a nearby accessory.',
    },
    links: [
      {
        label: 'Wikipedia: Ethernet',
        url: 'https://en.wikipedia.org/wiki/Ethernet',
      },
      { label: 'Wikipedia: Wi-Fi', url: 'https://en.wikipedia.org/wiki/Wi-Fi' },
    ],
  },

  'home-network-equipment': {
    paragraphs: [
      'These devices are easiest to understand by their jobs, not their shapes. One job is connecting your home to your provider, done by a modem or a fiber terminal. Another is directing traffic between your home network and other networks, done by a router. A third is giving wireless devices a way onto your home network, done by a Wi-Fi access point. A home may have each job in its own box, or all three in one.',
      'To find out which jobs each box does, look at its label or at your provider’s documentation or account page. Names vary between providers, and people often say “router” for a whole combined box.',
      'Extra Wi-Fi units in other rooms are usually more access points joined to the same network. They widen Wi-Fi coverage but do not add a second connection to your provider.',
    ],
    figure: {
      id: 'home-equipment',
      alt: 'Diagram of two layouts for the same three jobs. Layout 1 is one box, a home gateway, that lists all three jobs: modem or fiber terminal, router and Wi-Fi access point. Layout 2 shows three separate boxes from top to bottom joined by arrows: a modem or fiber terminal that connects your home to the provider, a router that directs traffic between networks, and a Wi-Fi access point that lets wireless devices join.',
      caption:
        'The same jobs can sit in one box or in three. The jobs stay the same; only the number of boxes changes.',
    },
    links: [
      {
        label: 'Wikipedia: Residential gateway',
        url: 'https://en.wikipedia.org/wiki/Residential_gateway',
      },
      {
        label: 'Wikipedia: Wireless access point',
        url: 'https://en.wikipedia.org/wiki/Wireless_access_point',
      },
    ],
  },

  'browsers-search-https': {
    paragraphs: [
      'There are two ways to reach a page. If you know its address, you can type it into the browser and the browser asks that site for the page. If you only know the topic, you type words into a search engine, which gives you a list of pages to choose from, and the browser opens the one you pick. The browser and the search engine are different things, even when they share one box on the screen.',
      'A list of search results is not a list of pages that someone has checked for you. Some results are adverts, which are usually labelled, and a result that looks right can still lead to a site made to imitate another. Check the address in the result before you choose it, and the address in the address bar after the page opens.',
      'HTTPS protects the connection between your browser and the site. It does not show that the site is honest. Browsers commonly show a lock-style symbol or a warning, but the symbol varies by browser and version, so rely on the address: is the domain the one you expect?',
    ],
    figure: {
      id: 'two-ways-to-a-page',
      alt: 'Diagram with two columns of boxes joined by downward arrows. The first column, with an address, has three boxes: you type the address, the browser asks that site, the page opens. The second column, with a search, has four boxes: you type some words, a search engine lists pages, you choose one result, the browser opens that page. The search engine box has a thicker outline.',
      caption:
        'With an address, the browser goes straight to the site. With a search, the search engine gives you a list and you choose.',
    },
    links: [
      {
        label: 'MDN Web Docs: What is a URL?',
        url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL',
      },
      {
        label: 'MDN Web Docs: HTTPS',
        url: 'https://developer.mozilla.org/en-US/docs/Glossary/HTTPS',
      },
    ],
  },

  'connection-troubleshooting': {
    paragraphs: [
      'Troubleshooting is narrowing down. Each check rules out some of the places a problem could be. Start with what is in front of you and work outward: this device, the network it is on, the router, then the provider and the website. A result is a clue, not proof, so look for more than one sign before you decide.',
      'Change one thing at a time and note what happened. If you restart something and the problem goes away, you may not learn why, but you have learned it was probably a temporary fault. If it comes back, tell your provider or whoever helps you what you tried.',
      'Mobile data is a useful second path. If a site loads over mobile data but not over your home Wi-Fi, the site is probably working and the problem is on the home side. If it fails on both, the site itself, or a problem looking up its address, becomes more likely.',
    ],
    figure: {
      id: 'troubleshooting-flow',
      alt: 'Flow diagram starting with a page will not load. First question: do other websites load? If yes, that one site may be the problem. If no, the second question: does another device on this network work? If yes, check this device’s Wi-Fi and settings. If no, check the router, then your provider.',
      caption:
        'Work from the device outward. Each answer points to the next place to look.',
    },
  },
};

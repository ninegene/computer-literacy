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

  'spot-a-scam': {
    paragraphs: [
      'Scams work by getting you to act before you think. Common signs are a message you did not expect, a deadline or a threat, and a request for a code, money, a password or a click. One sign alone is not proof, but several together are a good reason to stop.',
      'A message can copy a real logo, name or even a phone number, so how it looks is not a reliable test. What you can control is the route. Reach the organization yourself, through an app or a number you already know, instead of the link or number in the message.',
      'A one-time sign-in code exists to prove that it is you. A real service does not need you to read it out to them, so anyone who asks for it is a warning sign. If you have already shared one, treat the account as at risk and follow the lesson on what to do when something goes wrong.',
    ],
    figure: {
      id: 'scam-routes',
      alt: 'Diagram starting with a box, unexpected message that asks you to act now, with two arrows down. The left box, with a dashed outline, is marked not this: reply, or use the link or number in the message, which may reach the scammer. The right box, with a solid thicker outline, is marked do this: open your own app, or call a number you already know, which reaches the real organization.',
      caption:
        'The safer route is the one you choose yourself, not the one the message gives you.',
    },
    links: [
      {
        label: 'CISA: Recognize and Report Phishing',
        url: 'https://www.cisa.gov/secure-our-world/recognize-and-report-phishing',
      },
    ],
  },

  'password-managers': {
    paragraphs: [
      'People reuse passwords because remembering many is hard. The risk is that when one service leaks, someone can try the same email and password at other services. A unique password for each account keeps a leak limited to that one account.',
      'A password manager does the remembering. It can create long random passwords and fill them in on the matching site, so you remember one primary password instead of many. Some browsers include one, and separate apps exist too. Choose one you understand and can recover.',
      'Because one primary password now protects many others, it deserves extra care. Make it long, and set up the manager’s recovery option, since losing access to the manager can affect many accounts. Where the manager offers a second sign-in step, turn it on.',
    ],
    figure: {
      id: 'password-reuse',
      alt: 'Diagram with two columns, each with three boxes for an email, a bank and a shop account. In the left column, one password, all three boxes show password A and are joined by dashed lines. The shop box has a thick outline and says leaked, and the email and bank boxes have dashed outlines. In the right column, unique passwords, the boxes show passwords B, C and D with no links between them. Only the shop box has a thick outline and says leaked. Captions say the shop leak also puts email and bank at risk on the left, and affects only the shop account on the right.',
      caption:
        'With one shared password, a leak at one service puts the others at risk. With unique passwords, it stays with that one service.',
    },
    links: [
      {
        label: 'CISA: Use Strong Passwords',
        url: 'https://www.cisa.gov/secure-our-world/use-strong-passwords',
      },
    ],
  },

  'sign-in-and-recovery': {
    paragraphs: [
      'Think of signing in as layers. The first check is a password or a passkey. A second factor adds another check, such as a code from an authenticator app, a security key, or a code sent to you. Recovery is the way back in if you lose a device or forget a password.',
      'A passkey lets you sign in by unlocking your device with its screen lock, so there is no password to type or to be tricked into giving away. Which services accept passkeys, and where they are kept, depends on the service and your device.',
      'Recovery options are easy to forget until you need them. Keep your recovery email address and phone number current, and keep backup codes where you can reach them without your phone, for example printed and stored somewhere safe. Backup codes are usually used once each, so check how your service describes them.',
    ],
    figure: {
      id: 'account-layers',
      alt: 'Diagram of three numbered boxes stacked from top to bottom, joined by arrows. Box 1 is a password or passkey, the first check. Box 2 is a second factor, an app, security key or code. Box 3, with a dashed outline, is recovery: backup codes, a recovery email or a phone. Under the boxes is the note: set up recovery before you lose access.',
      caption:
        'Each layer is a separate check. Recovery matters most on the day another layer is unavailable.',
    },
    links: [
      {
        label: 'CISA: Turn On MFA',
        url: 'https://www.cisa.gov/secure-our-world/turn-mfa',
      },
      {
        label: 'Google Account Help: Sign in with a passkey',
        url: 'https://support.google.com/accounts/answer/13548313',
      },
    ],
  },

  'app-permissions': {
    paragraphs: [
      'An app asks for a permission when it wants to use something on your device, such as the camera, microphone, location or contacts. The useful question is whether the access matches what you want the app to do. A video-call app needs the microphone and camera to work. A simple game may not need your contacts.',
      'Choices usually range from allowing access, to allowing it only while you use the app, to not allowing it. The wording and the options depend on your device and its version. Saying no does not delete the app. It only withholds that access, and a feature that needs it may stop working until you change your mind.',
      'You can change a permission later in Settings, and it is worth reviewing them now and then, especially for apps you no longer use. What an app does with the information it gets is described in its own privacy information, so take extra care with apps from sources you do not know.',
    ],
    figure: {
      id: 'permission-choices',
      alt: 'Diagram starting with a box, an app asks for access, such as camera, microphone or location. An arrow leads to a box, you decide, which has three arrows to three choices: allow every time, allow while using, and don’t allow. Below is a dashed box: you can change it later in Settings.',
      caption:
        'You choose each time an app asks, and you can change the choice later. Wording and options vary by device and version.',
    },
  },

  'security-incident-response': {
    paragraphs: [
      'The order matters: secure the account first, then clean up. Change the password from a device you trust, because a device that is already affected could also capture a new password.',
      'Someone who gets into one account can try the same password elsewhere, and a changed recovery email or phone number could let them back in later. So after changing the password, check the recovery details and sign out the other sessions.',
      'Keep a short note of what happened and when: which account, what you saw and what you did. It helps a bank or provider help you. If money may be involved, contact the bank through the number on your card or its own app, not through a link in a message.',
    ],
    figure: {
      id: 'incident-steps',
      alt: 'Diagram of four numbered boxes stacked from top to bottom, joined by arrows. 1, secure the account, using a trusted device and the official site. 2, check recovery details: recovery email, phone and signed-in sessions. 3, change reused passwords on any account sharing that password. 4, tell the bank or provider if money or identity may be involved.',
      caption:
        'Work through the steps in order. The first two stop the problem; the last two limit the damage.',
    },
    links: [
      {
        label: 'CISA: Recognize and Report Phishing',
        url: 'https://www.cisa.gov/secure-our-world/recognize-and-report-phishing',
      },
    ],
  },

  'device-navigation': {
    paragraphs: [
      'Every device has the same few places to look: somewhere to see your apps, a way to switch between what is open, and a Settings area. The names and positions change between Windows, macOS, iPhone and Android, and between versions, but the jobs stay the same.',
      'When a step in a guide does not match your screen, search for the name instead of following the path. Most devices can search for apps and settings, and Settings usually has a search box of its own.',
      'Closing a window and quitting an app are not always the same thing, and a phone may keep an app ready in the background. If an app misbehaves, how to stop it fully depends on the device, so look in your device’s own help.',
    ],
    figure: {
      id: 'find-it',
      alt: 'Diagram of three boxes stacked from top to bottom, joined by arrows. The first, with a thicker outline, is search for its name, the quickest way on most devices. If it is not found, the arrow leads to search inside Settings. If you are still lost, the arrow leads to go back to the start: the home screen or desktop, then try again.',
      caption:
        'Searching for the name is usually quicker than following a menu path from a guide.',
    },
  },

  'processor-memory-storage': {
    paragraphs: [
      'A desk and a filing cabinet give a simple picture. The processor is the worker. Memory (RAM) is the desk, holding what you are working on right now. Storage is the filing cabinet, keeping everything else even when the power is off. Opening a file copies it from storage into memory so the processor can work on it, and saving copies your changes back.',
      'This is why unsaved work can be lost if the power fails or the device restarts: it was only in memory. It is also why a full storage and a busy memory are different problems. One means there is no room to save, the other means too much is open at once.',
      'Memory and storage are listed separately in a device’s settings or specifications, and storage is usually much larger than memory. Check which of the two a number refers to before you compare devices.',
    ],
    figure: {
      id: 'memory-desk',
      alt: 'Diagram of three boxes stacked from top to bottom with two-way arrows between them. Processor, like a worker who follows instructions. RAM, memory, like a desk holding what you are using now, with a thicker outline. Storage, like a filing cabinet that keeps files when the device is off. The arrow between processor and RAM is labelled uses what is in RAM, and the arrow between RAM and storage is labelled open and save.',
      caption:
        'A simplified picture: files are copied from storage into memory to be used, and saved back when you save.',
    },
    links: [
      {
        label: 'Wikipedia: Computer data storage',
        url: 'https://en.wikipedia.org/wiki/Computer_data_storage',
      },
    ],
  },

  'apps-and-updates': {
    paragraphs: [
      'An update replaces part of the software on your device with a newer version. Some updates add features. Others fix errors or close security problems, which is why it helps not to postpone them for long.',
      'Many updates download in the background and finish installing only after a restart. Until then the old version may still be running, so the fix you wanted may not be active yet. Save your work before restarting, and expect a short wait while the device finishes.',
      'The operating system and your apps are updated separately. Updating one does not update the other, and each has its own place to check. Use the update settings and the store your device’s maker provides.',
    ],
    figure: {
      id: 'update-steps',
      alt: 'Diagram of four numbered boxes stacked from top to bottom, joined by arrows. 1, update available: the device downloads it. 2, save your work, then choose a convenient time. 3, restart, with a thicker outline: many updates finish installing here. 4, new version active: the fix or feature now works.',
      caption:
        'The restart is the step people skip. Until it happens, the update may not be active.',
    },
    links: [
      {
        label: 'CISA: Update Software',
        url: 'https://www.cisa.gov/secure-our-world/update-software',
      },
    ],
  },

  'cables-and-accessories': {
    paragraphs: [
      'A connector’s shape tells you whether it fits, not what it can do. USB-C, for example, is a shape. Devices and cables that use it can differ in how much power they carry, how fast they move data and whether they carry video.',
      'When something does not work, think of the connection as a chain of links: the port on the device, the cable, and the port or setting at the other end. Every link must support the job. Changing one link at a time shows which one is at fault.',
      'Bluetooth removes the cable but adds its own checks. Both devices must be nearby, switched on and paired, and a wireless accessory also needs charge in its battery, which is a common reason one stops working.',
    ],
    figure: {
      id: 'cable-chain',
      alt: 'Diagram of three boxes stacked from top to bottom, joined by arrows, forming a chain from a computer to a monitor. The computer’s port: does it support video output? The cable, with a thicker outline: does it support video and is it seated at both ends? The monitor: is it set to the right input? Under the boxes: change one link at a time.',
      caption:
        'A picture on the screen needs every link in the chain to support video.',
    },
    links: [
      { label: 'Wikipedia: USB-C', url: 'https://en.wikipedia.org/wiki/USB-C' },
    ],
  },

  'basic-troubleshooting': {
    paragraphs: [
      'The aim is to find out where the problem is, not only to make it go away. Start with a clear description: what you expected, what happened instead, any message on screen, and when it started. A good description often points to the cause, and it is what anyone helping you will ask for.',
      'Start with the simplest, least risky step and change one thing at a time. If you change several things and the problem disappears, you will not know which one fixed it, and you may not be able to fix it again. If a step does not help, undo it where you can.',
      'Comparisons narrow the problem: try another app, another account or another device. Notice patterns too, such as whether it happens every time or only after an update. Write down what you tried, so you do not repeat steps and can tell a helper.',
    ],
    figure: {
      id: 'troubleshoot-loop',
      alt: 'Flow diagram. Describe it, what went wrong, leads down to try one safe step, simplest first, which leads to the question did it help? If yes, the arrow leads to note what fixed it. If no, the arrow leads to undo it, then try the next step, and a dashed arrow returns from that box to try one safe step.',
      caption:
        'Each pass changes one thing, so you always know what helped or did not.',
    },
  },

  'find-downloads': {
    paragraphs: [
      'A download is a file saved to your device, usually in a folder called Downloads. Where it lands depends on your browser’s settings, so the browser’s own downloads list is the dependable place to look.',
      'A file name ends with an extension, such as .pdf or .jpg, which tells apps what kind of file it is. Some settings hide extensions, so a name can look harmless. A file that claims to be one kind of document but ends in something else deserves a second look.',
      'Before opening an unexpected download, ask three questions: did you ask for it, do the name and type match what you expected, and do you know where it came from? If the answer to any of them is no, do not open it. Delete it, or check with the sender by a route you already trust.',
    ],
    figure: {
      id: 'download-check',
      alt: 'Diagram of three question boxes stacked from top to bottom, joined by arrows: did you ask for it, do the name and type match, and do you know where it came from. Below them, with a thicker outline, an arrow labelled any no leads to a box: do not open it; delete it, or ask the sender.',
      caption:
        'Three quick questions before you open a file. A single “no” is enough to stop.',
    },
    links: [
      {
        label: 'CISA: Recognize and Report Phishing',
        url: 'https://www.cisa.gov/secure-our-world/recognize-and-report-phishing',
      },
    ],
  },

  'move-learning-progress': {
    paragraphs: [
      'Your progress is kept in the browser you used, not in an account. That keeps the site simple and private, but a different browser or device starts empty until you bring your progress across.',
      'A backup file is a copy from the moment you exported it. Progress you make afterwards is not in it, so export again just before you move. Import reads the file in your browser, shows what it would change and then merges. Matching lessons are combined and nothing is removed, so importing twice is safe.',
      'A JSON file is plain text. You can open it in a text editor to see what it holds: lesson IDs, versions and whether each lesson is confirmed and passed. It is your learning record, and it contains nothing like a password.',
    ],
    figure: {
      id: 'progress-move',
      alt: 'Diagram of three boxes stacked from top to bottom, joined by arrows. This browser, where your progress is saved. An arrow labelled export progress leads to a JSON file, structured text with lesson IDs and completion, with a thicker outline. An arrow labelled move it, then import leads to the other browser, which previews and then merges with its own progress. A note says importing the same file twice does not duplicate progress.',
      caption:
        'Export makes a file, you move it, and import merges it into the other browser.',
    },
  },

  'sync-and-backups': {
    paragraphs: [
      'Sync and backup sound alike but do different jobs. Sync keeps the same files in step across your devices, so a change on one appears on the others. A backup is a separate copy kept for recovery, and it does not change when the original does.',
      'That difference is why a deletion can spread through sync. Some services keep deleted files in a bin for a limited time, and the time varies, so do not rely on it as your only safety net.',
      'A useful habit is to keep important files in more than one place and to open a file from your backup now and then. A backup you have never tested may not work when you need it.',
    ],
    figure: {
      id: 'sync-backup',
      alt: 'Diagram. Under the heading sync, copies kept in step, three boxes in a row, phone, online account and laptop, are joined by two-way arrows. An arrow from the online account, labelled copied on a schedule, leads to a box with a dashed outline: backup copy, kept separately. Notes say a deletion can spread through sync, a backup is a separate copy for recovery, and you can test it by opening a file from it.',
      caption:
        'Sync keeps everything matching, including mistakes. A backup is the copy that stays behind.',
    },
  },

  'text-encoding': {
    paragraphs: [
      'Text is stored as numbers. Each character, such as the capital letter A, has a number, and that number is stored as bytes. Capital A is 65, which is 01000001 in one byte.',
      'ASCII covers a small set of English letters, digits and symbols. Unicode is a much larger collection that includes many writing systems, and UTF-8 is a common way to store Unicode text as bytes. In UTF-8 the first 128 characters use the same single bytes as ASCII, and other characters use more than one byte.',
      'Strange symbols appear when software reads bytes using a different encoding from the one used to write them. The bytes are fine; the reading is wrong. Opening the file with the correct encoding, or in a program that detects it, usually fixes it. Burmese text written in the older Zawgyi system, which is not Unicode, can look wrong when it is read as Unicode for the same reason.',
    ],
    figure: {
      id: 'text-bytes',
      alt: 'Diagram of three boxes stacked from top to bottom, joined by arrows: the letter A, the number 65 where ASCII and UTF-8 agree for this letter, and one byte, 01000001, which is 65 written in binary. From the last box two arrows lead to two boxes side by side. The left box, with a thick outline, is same encoding: read back as A. The right box, with a dashed outline, is different one: strange symbols.',
      caption:
        'The same byte can be read back correctly or wrongly. What matters is which encoding the reader uses.',
    },
    links: [
      {
        label: 'W3C: Character encodings, essential concepts',
        url: 'https://www.w3.org/International/articles/definitions-characters/',
      },
      { label: 'Wikipedia: UTF-8', url: 'https://en.wikipedia.org/wiki/UTF-8' },
      {
        label: 'Wikipedia: Zawgyi font',
        url: 'https://en.wikipedia.org/wiki/Zawgyi_font',
      },
    ],
  },

  'spreadsheet-basics': {
    paragraphs: [
      'A spreadsheet is a table in which every cell has an address made from its column letter and row number, such as B2. A range such as B1:B3 names a block of cells, and a formula such as =SUM(B1:B3) works on all of them.',
      'A formula holds an instruction, not a fixed answer. Change a number in the range and the result is recalculated. That is also how mistakes happen: if a new row sits outside the range, the total leaves it out, and the answer still looks confident.',
      'Checking with a rough estimate is a good habit. Add the numbers in your head, and if the total is far off, look at the range and at the cells themselves. Keep a copy before sorting or deleting in a large table.',
    ],
    figure: {
      id: 'spreadsheet-sum',
      alt: 'Diagram of a small table with columns A and B and rows 1 to 4. Column A holds the days Mon, Tue and Wed and then the word Total. Column B holds the numbers 10, 20 and 15 in cells B1 to B3, which have a thicker outline, and the formula =SUM(B1:B3) in the fourth row. A note says B1:B3 is the range, the formula shows 45 and recalculates if a number in the range changes, and the numbers are examples only.',
      caption:
        'The formula reads the cells in its range, so its answer follows them.',
    },
    links: [
      {
        label: 'Google Docs Editors Help: SUM',
        url: 'https://support.google.com/docs/answer/3093669',
      },
      {
        label: 'Microsoft Support: SUM function',
        url: 'https://support.microsoft.com/en-us/office/sum-function-043e1c7d-7726-4e80-8f32-07b23e057f89',
      },
    ],
  },

  'email-and-sharing': {
    paragraphs: [
      'An attachment and a link share a file in different ways. An attachment sends a copy: the recipient gets their own, and later changes you make do not reach it. A link points to one file that stays where it is stored, so everyone with access sees the same current version.',
      'A link has settings. It may be limited to named people or open to anyone who has it, and it may allow viewing, commenting or editing. Choose the least access that does the job. A link set to “anyone with the link” can be forwarded by whoever receives it, so use it only for things you would be comfortable with others seeing.',
      'Access does not end when you stop thinking about it. Revisit shared files from time to time and remove access that is no longer needed. Before sending, check the recipient’s address, because a similar-looking address or the wrong suggestion in autocomplete can send a file to the wrong person.',
    ],
    figure: {
      id: 'attachment-link',
      alt: 'Diagram with two columns. The attachment column has a box, a copy that goes with the email, with an arrow down to a box, later edits do not reach it. The link column has a box, one file that stays where it is stored, with an arrow down to a box, settings decide: view, comment or edit. Both columns lead to a box with a thicker outline at the bottom: before you send, who can open it, and can they edit?',
      caption:
        'An attachment is a separate copy. A link points to one file, and its settings decide who can do what.',
    },
    links: [
      {
        label:
          'Google Drive Help: Share and manage access to files and folders',
        url: 'https://support.google.com/drive/answer/2494822',
      },
    ],
  },

  'check-online-claims': {
    paragraphs: [
      'Checking a claim means following it back, step by step, to where it started. A screenshot or a forwarded message is a copy of a copy, and the original source shows the context that the copy left out.',
      'Real material can be used for a false story. A genuine photo from another year or place can be shared as if it showed something new, so check the date and place as well as whether the picture is real.',
      'No single check settles it. Look for independent sources that reach the same facts separately, not several copies of one report. If you cannot confirm a surprising claim, pause before forwarding it, because sharing it spreads it either way.',
    ],
    figure: {
      id: 'claim-trace',
      alt: 'Diagram of four boxes stacked, with arrows pointing upward from the bottom box to the top box under the heading follow it back. The bottom box is the claim you saw, a post or a screenshot. Above it, who published it first: the author and the date. Above that, what does the original say: compare it with the message. At the top, with a thicker outline, do independent sources agree: separate reports, not copies.',
      caption:
        'Work upward from the copy you saw to the original, then compare it with other sources.',
    },
    links: [
      {
        label: 'Mike Caulfield: SIFT (The Four Moves)',
        url: 'https://hapgood.us/2019/06/19/sift-the-four-moves/',
      },
    ],
  },

  'digital-footprint': {
    paragraphs: [
      'Your footprint has three sources: what you post, what other people post or share about you, and what services record, such as the pages you visit or roughly where you are. You have the most control over the first, some over the second, and control the third mainly through settings.',
      'Once something is shared, you cannot be sure every copy is gone. Deleting a post may not remove copies that others saved, so the best moment to decide is before you share.',
      'Learning what is visible helps. You can search your own name, look at what a public profile shows to someone who is not signed in, and review which apps can see your location. Ask before posting another person’s information or photo.',
    ],
    figure: {
      id: 'footprint-sources',
      alt: 'Diagram of three boxes in a row: you, who post and share; others, who post about you; and services, which log activity. Arrows from each lead to a box with a thicker outline below them: your digital footprint, some of which you can change. A note says active means you create it and passive means it is recorded about you.',
      caption:
        'Your footprint is made by you, by other people and by the services you use.',
    },
  },

  'think-in-steps': {
    paragraphs: [
      'An algorithm is a list of steps precise enough that someone who does not share your intention could follow it. “Go over there” leaves out where you are, which way to face and where to stop. “Start facing north, move forward, move forward, stop” leaves nothing to guess.',
      'Computers follow instructions literally, so precision matters more than cleverness. A good test is to give your steps to someone who does not know what you meant and watch where they end up.',
      'The starting position and direction belong in the instructions, because the same “turn left” ends up in different places from different starting directions. Breaking a task into small steps also lets you test each one.',
    ],
    figure: {
      id: 'robot-steps',
      alt: 'Diagram of three squares stacked from bottom to top. The bottom square is the start, with a triangle and the words facing north. An arrow labelled move forward leads up to an empty middle square, and a second arrow labelled move forward leads up to the top square, which is the goal, with a thicker outline, where the robot stops.',
      caption:
        'Exact steps name where to start, which way to face, each move and where to stop.',
    },
    links: [
      {
        label: 'Wikipedia: Algorithm',
        url: 'https://en.wikipedia.org/wiki/Algorithm',
      },
    ],
  },

  'variables-and-input': {
    paragraphs: [
      'A variable is a name for a value, so a program can work with a value that is not known in advance. The program says “show Hello, then the name”, and what appears depends on what the name holds when it runs.',
      'Values have types, which decide what you can do with them. The text "5" and the number 5 look alike, but joining two pieces of text gives "55", while adding two numbers gives 10. Many bugs come from a value of one type being used as if it were another.',
      'Programs get input from people, and people leave fields empty or type something unexpected, so a careful program checks input before using it. When you read code, ask what each variable holds at that moment.',
    ],
    figure: {
      id: 'variable-flow',
      alt: 'Diagram of three boxes stacked from top to bottom, joined by arrows. Input: the person types Sam. Variable, with a thicker outline: name holds the text Sam. Output: the program shows Hello, Sam. Below them a dashed box says type Lee instead: same steps, new value, Hello, Lee.',
      caption:
        'The steps stay the same. Only the value stored in the variable changes, and so does the output.',
    },
    links: [
      {
        label: 'MDN Web Docs: Storing the information you need, variables',
        url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Variables',
      },
    ],
  },

  'conditions-loops-debugging': {
    paragraphs: [
      'A condition picks a path: if something is true, do this, otherwise do that, and exactly one path runs each time. A loop repeats steps, and it needs a way to stop, such as a counter reaching a limit. Without one it can run forever.',
      'Mistakes that are off by one step are common. A counter that starts at 0 and stops when it reaches 3 runs the loop three times, but a condition of “at most 3” runs it a fourth time. When a loop runs one time too many or too few, look at its starting value and its stopping condition first.',
      'Debugging is finding out why a program does something unexpected. Compare what you expected with what happened, test a small case, change one thing and test again. Reading the steps aloud, or writing down each variable’s value after each step, often shows where it went wrong.',
    ],
    figure: {
      id: 'loop-counter',
      alt: 'Flow diagram. Counter equals 0 leads to the question: is the counter below 3? If yes, an arrow leads to a box, move forward then add 1 to the counter, and a dashed arrow returns from that box to the question. If no, an arrow leads to stop. A note says the counter starts at 0 and stops at 3, which gives three moves, and that at most 3 would give a fourth move.',
      caption:
        'The loop repeats while the test is true. A wrong starting value or stopping test changes how many times it runs.',
    },
    links: [
      {
        label: 'MDN Web Docs: Looping code',
        url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Loops',
      },
      {
        label: 'MDN Web Docs: Making decisions in your code, conditionals',
        url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Conditionals',
      },
    ],
  },

  'first-web-page': {
    paragraphs: [
      'A web page is built from three jobs that are kept apart. HTML says what is on the page and how it is structured, such as a heading or a paragraph. CSS says how it looks. JavaScript can make it respond, for example when someone clicks a button.',
      'Keeping them apart makes pages easier to fix. Wrong words are an HTML problem, wrong spacing or color is usually CSS, and a button that does nothing is often a script problem. A CSS rule such as h1 { color: darkgreen; } changes how a heading looks, not what it means.',
      'You can try edits safely. Most browsers have developer tools that let you change a page on your own screen. The change is not saved and does not alter the real site, and reloading brings the original back. Check your browser’s help for how to open them.',
    ],
    figure: {
      id: 'page-jobs',
      alt: 'Diagram of three boxes stacked from top to bottom, each with an arrow to a question. HTML, content and structure, points to wrong words. CSS, color and spacing, points to wrong spacing. JavaScript, behavior, points to a button that does nothing. A note says start with the matching job.',
      caption:
        'Each part of a page has one job, so each kind of problem points to one place to look first.',
    },
    links: [
      {
        label: 'MDN Web Docs: Basic HTML syntax',
        url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Basic_HTML_syntax',
      },
      {
        label: 'MDN Web Docs: What is CSS?',
        url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/What_is_CSS',
      },
    ],
  },

  'what-is-ai': {
    paragraphs: [
      '“AI” covers many different tools, so the useful question is what a tool does. A fixed rule, such as a timer that rings at 7:00, always does the same thing. A predictive model estimates an outcome from data, such as whether a message is probably spam. A generative tool produces new content, such as a draft reply or an image.',
      'What a tool produces depends on the data and design behind it, so tools of the same kind can behave very differently. A spam filter can flag a message you wanted, and a drafting tool can write something that sounds right and is not.',
      'People still set the goal, review the result and take responsibility for what is done with it. Treat AI output as a starting point that you decide about.',
    ],
    figure: {
      id: 'ai-kinds',
      alt: 'Diagram titled three kinds of tool. Three boxes are stacked: fixed rule, a timer that rings at 7:00; predictive model, a spam filter that estimates a label; and generative AI, a drafting tool that makes new text. An arrow leads down from them to a box with a thicker outline: a person, who sets the goal and reviews the result.',
      caption:
        'Different tools do different jobs, and in each case a person decides what to do with the result.',
    },
    links: [
      {
        label: 'Wikipedia: Artificial intelligence',
        url: 'https://en.wikipedia.org/wiki/Artificial_intelligence',
      },
      {
        label: 'Wikipedia: Generative AI',
        url: 'https://en.wikipedia.org/wiki/Generative_artificial_intelligence',
      },
    ],
  },

  'chatbots-and-errors': {
    paragraphs: [
      'A language model produces text by continuing what it has been given, using patterns learned from a very large amount of text during training. It is built to produce likely, fluent wording, and that is a different goal from being accurate.',
      'This is why an answer can include an invented fact, a quote nobody said or a reference that looks real but does not exist. A real source can also be described wrongly. Fluent writing is not evidence that a statement is true.',
      'Treat sources a chatbot gives you as leads. Open the source, confirm its author and date, and check that it supports the specific claim. The more important the answer, the more checking it deserves.',
    ],
    figure: {
      id: 'chatbot-path',
      alt: 'Diagram of four boxes stacked from top to bottom, joined by arrows. Your question and any context you give. A language model, which continues the text using learned patterns. A fluent answer, which may include an invented fact. You, in a box with a thicker outline, who open the source and check it. A note says fluent does not mean true.',
      caption:
        'The model produces fluent text. Checking whether it is true is your step.',
    },
    links: [
      {
        label: 'Wikipedia: Hallucination (artificial intelligence)',
        url: 'https://en.wikipedia.org/wiki/Hallucination_(artificial_intelligence)',
      },
    ],
  },

  'prompt-and-refine': {
    paragraphs: [
      'A prompt is the instruction you give. A short prompt leaves the tool to guess your audience, length and purpose. Adding a goal, some context and the format you want gives it less to guess.',
      'Refining is a conversation. Read the answer, then ask for what is missing: shorter, simpler, an example, a different order. Changing one request at a time shows which change helped.',
      'A better prompt makes an answer more suitable, not more accurate, so check facts in the answer yourself. Do not put private details into a prompt; the next lesson covers what to share with an AI tool.',
    ],
    figure: {
      id: 'prompt-parts',
      alt: 'Diagram. A box, a short prompt, explain Wi-Fi, has an arrow labelled add leading to three boxes in a row: goal, what you want; context, who it is for; and format, length and style. Lines from them lead to a box with a thicker outline: a clearer prompt, explain Wi-Fi to a beginner in three sentences, with a home example. A note says then check the answer and refine again.',
      caption:
        'A goal, some context and a format turn a short request into one the tool can answer more usefully.',
    },
  },

  'ai-data-privacy': {
    paragraphs: [
      'Before you type something into an AI tool, ask whether it includes someone’s private data, a password or confidential work. Some tools may keep or review what you submit, and settings and policies differ between tools and between work and personal accounts, so check before you paste.',
      'Details that seem harmless can identify someone when they are combined: a job title, a small town and a date might point to one person. Removing a name does not always make a person impossible to identify.',
      'A fictional example that keeps the structure of the problem but not the real details usually gets you the same help. If your school or employer has rules about AI tools, follow them. When in doubt, leave identifying details out or ask the person responsible for the data.',
    ],
    figure: {
      id: 'paste-check',
      alt: 'Diagram of four boxes stacked from top to bottom, joined by arrows. Step 1, look: private data, passwords or confidential work? Step 2, swap, with a thicker outline: use a fictional example with the same structure. Step 3, check: the tool’s settings and your rules. Then a box, paste only what is safe to share. A note says when in doubt, leave it out.',
      caption:
        'Three checks before you paste. Swapping in a fictional example keeps the help and drops the real details.',
    },
  },

  'verify-ai-output': {
    paragraphs: [
      'AI output can sound confident whether or not it is correct, and it can repeat biases from its training data. So decide how much checking an answer needs by what is at stake if it is wrong.',
      'A quick second look may be enough for a casual question. For health, money, legal or safety matters, check carefully and ask a qualified person. Ask what would change your mind: a second reliable source, the original document or an expert you trust.',
      'Images and audio can be edited or generated too. A fake often spreads because it matches what people expect or fear. Look for the original source and the earliest posting, and see whether trusted outlets report the same event. No single check is perfect, so use more than one.',
    ],
    figure: {
      id: 'checking-scale',
      alt: 'Diagram of three boxes stacked from top to bottom, each narrower than the one above. The widest, with a thicker outline, is serious consequences: check carefully, ask a qualified person. The middle one is shared or acted on: check the source, then another. The narrowest is low stakes: a quick second look. A note says the more that depends on the answer, the more checking it deserves.',
      caption:
        'The width of each box stands for how much checking is needed, which grows with the stakes.',
    },
    links: [
      {
        label: 'Mike Caulfield: SIFT (The Four Moves)',
        url: 'https://hapgood.us/2019/06/19/sift-the-four-moves/',
      },
    ],
  },

  'how-models-learn': {
    paragraphs: [
      'Training is a loop. The model looks at an example, makes a prediction, the difference from the correct label is measured, and the model is adjusted to do a little better. Repeating this over many examples is what “learning” means here.',
      'Using a trained model is a separate step. Asking it to label a new picture does not usually change it, unless its makers train it again. A prediction is a best guess based on patterns, not a fact.',
      'The examples shape the result. A model trained only on red apples may struggle with green ones, and wrong labels teach wrong patterns. Varied, correctly labelled examples matter as much as the method.',
    ],
    figure: {
      id: 'training-loop',
      alt: 'Diagram of four boxes stacked from top to bottom, joined by arrows, with a dashed arrow returning from the last box to the first. A labelled example, a photo and its correct label. The model predicts its best guess at the label. Compare: how far is it from the correct label? Adjust the model, with a thicker outline, so it does a little better. A note says this is repeated over many examples. A separate dashed box below says later: label a new photo, with no change to the model.',
      caption:
        'Training repeats the loop. Using the trained model on a new photo is a separate step that does not change it.',
    },
    links: [
      {
        label: 'Google for Developers: Introduction to Machine Learning',
        url: 'https://developers.google.com/machine-learning/intro-to-ml',
      },
    ],
  },
};

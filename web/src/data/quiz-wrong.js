// Plausible wrong answers for each question, so a guess is unlikely to pass and a
// wrong choice usually points at a real misconception. Every question has exactly three.
// Keep them similar in length and tone to the correct answer, and never absurd.
export const WRONG_COUNT = 3;

// First question of each lesson, by lesson ID.
export const lessonWrong = {
  'what-is-a-computer': ['A touchscreen', 'A charging cable', 'A battery'],
  'device-navigation-windows': [
    'The Recycle Bin',
    'The clock in the notification area',
    'Task View',
  ],
  'device-navigation-macos': [
    'Mission Control',
    'The Trash',
    'The Finder Go menu',
  ],
  'device-navigation-ios': ['The Photos app', 'The Clock app', 'The App Store'],
  'device-navigation-android': [
    'The Gallery app',
    'The Clock app',
    'The Play Store',
  ],
  'processor-memory-storage': ['RAM', 'The processor', 'The screen'],
  'apps-and-updates-windows': [
    'The Recycle Bin',
    'Task Manager’s Performance tab',
    'File Explorer’s Quick access',
  ],
  'apps-and-updates-macos': [
    'The Finder View menu',
    'The Safari History menu',
    'The Trash',
  ],
  'apps-and-updates-ios': [
    'The App Store’s Updates tab',
    'The Photos app’s Info panel',
    'Control Center',
  ],
  'apps-and-updates-android': [
    'The Play Store’s list of installed apps',
    'The Gallery app’s details',
    'The Clock app',
  ],
  'cables-and-accessories': [
    'Whether the monitor’s brightness is at maximum',
    'Whether your device password is correct',
    'Whether the cable is the same color as the screen',
  ],
  'basic-troubleshooting': [
    'It guarantees the problem cannot return',
    'It makes every fix permanent',
    'It lets you skip testing between steps',
  ],
  'find-downloads-windows': [
    'The Recycle Bin',
    'Windows Update in Settings',
    'Task Manager',
  ],
  'find-downloads-macos': [
    'The Trash',
    'Software Update in System Settings',
    'Activity Monitor',
  ],
  'find-downloads-ios': ['Settings', 'Notes', 'Clock'],
  'find-downloads-android': [
    'The Clock app',
    'The Battery page in Settings',
    'The Camera app',
  ],
  'move-learning-progress': [
    'Existing progress is erased',
    'Each lesson appears twice in your progress',
    'The second import fails and corrupts the first',
  ],
  'sync-and-backups': [
    'Making files open faster',
    'Keeping devices in step as you edit',
    'Freeing up storage space',
  ],
  'bits-and-binary': ['Four', 'Ten', 'Sixteen'],
  'text-encoding': [
    'Encrypts text with a password',
    'Compresses a photo to save space',
    'Checks spelling in a document',
  ],
  'spreadsheet-basics': [
    'The color of the cells',
    'The number of cells in the range',
    'The larger of the two values',
  ],
  'wifi-and-internet': [
    'Every website on the internet is working',
    'Your internet provider has no outage',
    'Your device has a fast connection to the website',
  ],
  'connection-types': ['Ethernet', 'DNS', 'An IP address'],
  'home-network-equipment': [
    'Stores all websites for your phone',
    'Translates domain names into pages',
    'Protects a device from every virus',
  ],
  'address-to-server': ['Bluetooth', 'HTTPS', 'A router’s Wi-Fi password'],
  'browsers-search-https': [
    'Yes, every HTTPS site is trustworthy',
    'Yes, because HTTPS checks the owner’s honesty',
    'No, because HTTPS does not encrypt anything',
  ],
  'connection-troubleshooting': [
    'Your whole internet connection is down',
    'The router is switched off',
    'Every website is blocked',
  ],
  'spot-a-scam': [
    'Read the code aloud to prove who you are',
    'Read the code if the caller knows your name',
    'Send the code in a text so there is a record',
  ],
  'password-managers': [
    'It lets one login open every account',
    'It removes the need for second factors',
    'It makes passwords easier to remember without a tool',
  ],
  'sign-in-and-recovery': [
    'Only after every other method has failed',
    'Only after someone else signs in',
    'Never, because recovery options are unsafe',
  ],
  'app-permissions-windows': [
    'The Recycle Bin',
    'Windows Update',
    'Task Manager',
  ],
  'app-permissions-macos': [
    'Activity Monitor’s CPU tab',
    'The Finder View menu',
    'The Trash',
  ],
  'app-permissions-ios': [
    'The App Store’s Updates tab',
    'The Photos app',
    'Control Center’s Wi-Fi tile',
  ],
  'app-permissions-android': [
    'The Play Store’s update list',
    'The Gallery app',
    'The Clock app',
  ],
  'security-incident-response': [
    'Send your password to the message sender',
    'Reply asking whether the message is real',
    'Ignore it unless money is taken',
  ],
  'email-and-sharing': [
    'Only the file name',
    'Only the size of the document',
    'Only whether it has images',
  ],
  'check-online-claims': [
    'Forwarding it quickly to many people',
    'Counting how many people shared it',
    'Trusting it because it matches your opinion',
  ],
  'digital-footprint': [
    'Only files printed on paper',
    'Only passwords you have deleted',
    'Only things you intentionally publish',
  ],
  'think-in-steps': [
    'Turn left, then turn left again',
    'Move forward once, then stop',
    'Move backward twice',
  ],
  'variables-and-input': [
    'A step that repeats',
    'A rule that picks between two paths',
    'An error message',
  ],
  'conditions-loops-debugging': [
    'Chooses between two paths',
    'Stores a value with a name',
    'Fixes errors automatically',
  ],
  'first-web-page': ['CSS', 'JPEG', 'HTTPS'],
  'what-is-ai': [
    'A fixed countdown timer',
    'A calculator showing 2 + 2',
    'A light switch',
  ],
  'chatbots-and-errors': [
    'Assume fluent wording proves it is true',
    'Ask the chatbot to confirm itself',
    'Trust it because it sounds confident',
  ],
  'prompt-and-refine': [
    'Adding unrelated private passwords',
    'Making the request as short as possible',
    'Repeating the same words in capital letters',
  ],
  'ai-data-privacy': [
    'Paste a password to make the example realistic',
    'Use a coworker’s real details',
    'Use your own home address',
  ],
  'verify-ai-output': [
    'Share it immediately because AI produced it',
    'Believe it if it sounds detailed',
    'Assume AI cannot be wrong',
  ],
  'how-models-learn': [
    'Every answer is written by hand in advance',
    'The model is switched off and stored',
    'The model only copies its first example',
  ],
  'test-a-model': [
    'To guarantee that all decisions are fair',
    'To make the training data larger',
    'To avoid ever needing human review',
  ],
};

// Explanations for the four platform lessons of a milestone, by lesson ID.
export const platformExplanation = {
  'device-navigation-windows':
    'Start lists installed apps and opens Settings. Task View only shows windows that are already open.',
  'device-navigation-macos':
    'System Settings opens from the Apple menu. Mission Control arranges open windows, and the Trash holds deleted items.',
  'device-navigation-ios':
    'Accessibility options are in the Settings app. The other apps do different jobs.',
  'device-navigation-android':
    'Accessibility options are in Settings. The other apps do different jobs.',
  'apps-and-updates-windows':
    'Windows Update in Settings checks for and installs system updates. The other places do not manage updates.',
  'apps-and-updates-macos':
    'About This Mac, in the Apple menu, shows the macOS version. The other menus are for browsing, history or deleted items.',
  'apps-and-updates-ios':
    'Settings, General, About shows the iOS version. The App Store’s Updates tab lists app updates, not the system version.',
  'apps-and-updates-android':
    'About phone in Settings shows the Android version. The Play Store lists app updates.',
  'find-downloads-windows':
    'Downloaded files usually go to the Downloads folder, which you can open in File Explorer.',
  'find-downloads-macos':
    'Downloaded files usually go to the Downloads folder, which you can open in Finder.',
  'find-downloads-ios':
    'The Files app lets you browse files saved on the device or in cloud storage.',
  'find-downloads-android':
    'The Files app shows the Downloads folder, where browsers usually save files.',
  'app-permissions-windows':
    'Privacy & security in Settings lists which apps can use the camera, microphone and other data, and lets you change access.',
  'app-permissions-macos':
    'Privacy & Security in System Settings lists which apps can use the camera, microphone and other data, and lets you change access.',
  'app-permissions-ios':
    'Privacy & Security in Settings lists which apps can use the camera, microphone and other data, and lets you change access.',
  'app-permissions-android':
    'The Permission manager in Settings lists which apps can use the camera, microphone and other data, and lets you change access.',
};

// Second question of each milestone, by milestone ID.
export const milestoneWrong = {
  'what-is-a-computer': [
    'The photo displayed on the screen',
    'The battery level indicator',
    'The saved copy of the photo',
  ],
  'device-navigation': [
    'Assume the device has no settings',
    'Reset the device to factory settings',
    'Buy a newer device',
  ],
  'processor-memory-storage': [
    'A saved backup',
    'The charging cable',
    'The screen brightness setting',
  ],
  'apps-and-updates': [
    'It makes a password unnecessary',
    'It prevents any update from being needed',
    'It makes the device run faster by itself',
  ],
  'cables-and-accessories': [
    'Only that the connector fits the port',
    'Whether the cable is the same brand as the monitor',
    'Whether the cable is the newest one you own',
  ],
  'basic-troubleshooting': [
    'Reset the device to factory settings',
    'Buy new speakers straight away',
    'Uninstall every app on the device',
  ],
  'find-downloads': [
    'Assume its file extension proves it is safe',
    'Open it first, then decide',
    'Trust it because the name looks familiar',
  ],
  'move-learning-progress': [
    'The older result automatically passes the newer revision',
    'The older result is deleted by the import',
    'The newer revision is marked complete without a quiz',
  ],
  'sync-and-backups': [
    'Every separate backup is automatically deleted',
    'Sync always blocks deletions',
    'The file becomes read-only on every device',
  ],
  'bits-and-binary': ['Two and one', 'Eight and one', 'Four and two'],
  'text-encoding': [
    'Text has no numeric representation',
    'The file is always encrypted when sent',
    'The screen resolution is too low',
  ],
  'spreadsheet-basics': [
    'The cell address changes to a password',
    'The formula is deleted automatically',
    'The formula result stays frozen at its first value',
  ],
  'wifi-and-internet': [
    'Assume the phone screen is broken',
    'Reinstall every app on the phone',
    'Buy a new phone',
  ],
  'connection-types': [
    'A Bluetooth headset',
    'A mobile data plan',
    'A Wi-Fi password',
  ],
  'home-network-equipment': [
    'An Ethernet cable',
    'A web browser',
    'A domain name',
  ],
  'address-to-server': [
    'The content of the page',
    'The page’s path',
    'The protocol used',
  ],
  'browsers-search-https': [
    'Guarantee that every result is accurate',
    'Store copies of websites on your device',
    'Make websites load faster',
  ],
  'connection-troubleshooting': [
    'Replace the home router',
    'Contact the internet provider about an outage',
    'Assume every website is down',
  ],
  'spot-a-scam': [
    'Enter your sign-in code through the message link',
    'Reply to the message with your account details',
    'Call the number printed in the message',
  ],
  'password-managers': [
    'The same short password used everywhere',
    'A password written in the app’s title',
    'Nothing, because the manager is secure by itself',
  ],
  'sign-in-and-recovery': [
    'They turn off account security',
    'They are posted on the account profile',
    'They only work while you still have the phone',
  ],
  'app-permissions': [
    'Whether every app should always have microphone access',
    'Whether the app’s icon looks trustworthy',
    'Whether the permission can only be set once',
  ],
  'security-incident-response': [
    'Use the email link and send it your password',
    'Reply to the email to ask',
    'Forward the email to your contacts',
  ],
  'email-and-sharing': [
    'Only the original sender can ever open it',
    'The link stops working after one click',
    'Everyone must sign in with a password first',
  ],
  'check-online-claims': [
    'A real image always proves its caption',
    'Image dates change how bright the photo is',
    'An image’s date has no connection to the story',
  ],
  'digital-footprint': [
    'Only the person who owns the device',
    'Only you, through posts you write',
    'Only websites, never other people',
  ],
  'think-in-steps': [
    'A robot knows every destination automatically',
    'Starting direction changes how fast it moves',
    'Turn instructions only work facing north',
  ],
  'variables-and-input': [
    'The program must be rewritten from scratch',
    'The variable’s name changes automatically',
    'The program stops working',
  ],
  'conditions-loops-debugging': [
    'The name of the file it is saved in',
    'The brightness of the screen',
    'The speed of the internet connection',
  ],
  'first-web-page': [
    'Finding a Wi-Fi password',
    'Storing a page on a server',
    'Looking up a domain name',
  ],
  'what-is-ai': [
    'The model guarantees every message is classified correctly',
    'The flag proves the message is dangerous',
    'A person should never review a flagged message',
  ],
  'chatbots-and-errors': [
    'Assume the paper exists because the title sounds plausible',
    'Ask the chatbot if it is sure and accept the answer',
    'Copy the citation into your own work as is',
  ],
  'prompt-and-refine': [
    'Repeat the same prompt and hope it changes',
    'Stop reading the answer and rely on it',
    'Ask the same question in capital letters',
  ],
  'ai-data-privacy': [
    'Because fictional details guarantee every output is accurate',
    'Because AI tools refuse real names',
    'Because fictional details make the model work faster',
  ],
  'verify-ai-output': [
    'Only how many people have shared it',
    'Only how sharp the image looks',
    'Only whether it has a caption',
  ],
  'how-models-learn': [
    'Changing the training examples',
    'Adding new labels to the training set',
    'Retraining it from the start',
  ],
  'test-a-model': [
    'The model performs equally well in every situation',
    'The dim photos must be mislabeled',
    'High accuracy means no problem can exist',
  ],
};

// A replacement second question where the original repeated the first.
export const replacementSecond = {
  'connection-troubleshooting': [
    'Your laptop cannot load any website, but your phone on the same Wi-Fi can. What is a sensible next step?',
    'Check the laptop’s Wi-Fi and network settings',
    'If another device works, the router and provider are probably fine, so the laptop is the next place to look.',
  ],
};

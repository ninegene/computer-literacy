import { milestoneWrong, replacementSecond } from './quiz-wrong.js';

// A second scenario checks application of each milestone, alongside its core question.
const base = {
  'what-is-a-computer': [
    'You tap a phone screen and see a photo. Which part is input?',
    'The tap on the screen',
    'The tap gives the device input; the displayed image is output.',
  ],
  'device-navigation': [
    'You cannot find a setting described in a guide. What should you try?',
    'Search within Settings for its name',
    'Settings search can help when menu positions differ.',
  ],
  'processor-memory-storage': [
    'An app has many documents open. Which resource holds working data while the app is running?',
    'RAM',
    'RAM holds working data while programs run.',
  ],
  'apps-and-updates': [
    'Why check an operating system version before following instructions?',
    'Menus and steps can differ between versions',
    'The version helps you select instructions that match your device.',
  ],
  'cables-and-accessories': [
    'Two cables have the same connector. What should you verify before using one for a monitor?',
    'Whether both cable and device support video',
    'A matching connector does not guarantee video support.',
  ],
  'basic-troubleshooting': [
    'Sound fails in one video. Which comparison helps narrow the problem?',
    'Try another video or app',
    'Comparing another source helps locate the problem without changing data.',
  ],
  'find-downloads': [
    'A file arrives unexpectedly with a familiar-looking name. What should you do before opening it?',
    'Verify its source through a trusted channel',
    'A filename or extension alone cannot establish that a file is safe.',
  ],
  'move-learning-progress': [
    'A backup contains a completed older lesson revision and the site has a newer revision. How is progress handled?',
    'The older revision stays separate from the new one',
    'Progress is tied to both lesson ID and revision.',
  ],
  'sync-and-backups': [
    'You delete a photo from a synced folder. What might happen?',
    'The deletion may sync to other connected devices',
    'Sync can propagate changes; a separate backup may still be recoverable.',
  ],
  'bits-and-binary': [
    'In binary 101, which values add up to five?',
    'Four and one',
    'The 4 and 1 places are set, so 101 equals five.',
  ],
  'text-encoding': [
    'Why can a message show strange symbols on another device?',
    'The bytes may have been interpreted using the wrong encoding',
    'The reader must interpret the stored bytes with the appropriate encoding.',
  ],
  'spreadsheet-basics': [
    'A spreadsheet formula refers to a cell. What may happen when that cell’s value changes?',
    'The formula result updates',
    'A formula can recalculate when its input cells change.',
  ],
  'wifi-and-internet': [
    'Your phone has Wi-Fi bars, but several websites do not load on any device at home. What is a reasonable next check?',
    'Check the router or internet provider connection',
    'A shared network or provider problem can affect several devices.',
  ],
  'connection-types': [
    'What commonly connects a device to a local network through a physical cable?',
    'Ethernet',
    'Ethernet is a common wired network connection.',
  ],
  'home-network-equipment': [
    'Which component commonly lets wireless devices join a local network?',
    'A Wi-Fi access point',
    'An access point provides the local wireless connection.',
  ],
  'address-to-server': [
    'In https://example.org/help, what is example.org?',
    'The domain name',
    'The domain identifies the site being requested.',
  ],
  'browsers-search-https': [
    'What is the role of a search engine?',
    'Help find relevant web pages',
    'Search engines help locate information; results still need evaluation.',
  ],
  'spot-a-scam': [
    'An urgent message says your bank account is locked and contains a link. What is a safer way to check?',
    'Use the bank app or a known contact number',
    'An independently verified contact route helps avoid a fake link.',
  ],
  'password-managers': [
    'What should protect a password manager?',
    'A strong primary password and available recovery options',
    'The manager holds many credentials, so protecting access matters.',
  ],
  'sign-in-and-recovery': [
    'You lose your phone. Why are backup codes useful?',
    'They may provide another way to recover account access',
    'Backup codes can serve as a recovery option when a usual factor is unavailable.',
  ],
  'app-permissions': [
    'A video-call app requests microphone access when you join a call. What should you consider?',
    'Whether the access matches what you want the app to do',
    'Grant access based on the task and review it later if appropriate.',
  ],
  'security-incident-response': [
    'A suspicious email says an account was accessed. Where should you check?',
    'Open the service directly using a trusted route',
    'Going directly to the service avoids relying on a potentially fake link.',
  ],
  'email-and-sharing': [
    'What is a consequence of an “anyone with the link” setting?',
    'Someone who receives a forwarded link may be able to open it',
    'A broadly shared link can be forwarded beyond its intended audience.',
  ],
  'check-online-claims': [
    'A photo is genuine but several years old. Why check its date?',
    'An old image can be presented as evidence of a new event',
    'Authentic media can still be shared with misleading context.',
  ],
  'digital-footprint': [
    'Who can contribute to your digital footprint?',
    'You, other people, and services that record activity',
    'Posts by others and information collected by services can contribute.',
  ],
  'think-in-steps': [
    'Why specify the robot’s starting direction in a grid exercise?',
    'The same turn instructions can lead to different places from different starting directions',
    'The starting state affects the result of the sequence.',
  ],
  'variables-and-input': [
    'A greeting program stores the entered name in a variable. What changes when the input name changes?',
    'The greeting can use the new value',
    'The instructions can reuse the name supplied by the user.',
  ],
  'conditions-loops-debugging': [
    'A loop runs one time too many. What is a useful place to look?',
    'Its starting value and stopping condition',
    'The starting state and condition control the number of repetitions.',
  ],
  'first-web-page': [
    'What is CSS commonly used for?',
    'Styling such as spacing and colors',
    'CSS controls the presentation of page content.',
  ],
  'what-is-ai': [
    'A predictive model flags a message as possible spam. What should a person remember?',
    'The model can make mistakes and its result can be reviewed',
    'Predictions are estimates and can contain errors.',
  ],
  'chatbots-and-errors': [
    'A chatbot cites a paper in an important answer. What is the next useful step?',
    'Find the paper and check whether it supports the claim',
    'A model can invent references or misrepresent real sources.',
  ],
  'prompt-and-refine': [
    'An answer is too technical for its audience. What could you try?',
    'Ask for a plain-language explanation with an example',
    'Adding audience and format details can improve the response.',
  ],
  'ai-data-privacy': [
    'Why use fictional details in a sample AI prompt?',
    'To reduce unnecessary exposure of real personal information',
    'Fictional details help protect real people’s data.',
  ],
  'verify-ai-output': [
    'A widely shared image appears to show breaking news. What should you check?',
    'Its original source, date, and independent reporting',
    'Popular images can be edited or presented without their original context.',
  ],
  'how-models-learn': [
    'After training an apple classifier, what is an example of using it?',
    'Asking it to label a new photo',
    'Using a trained model to predict a label is an inference step.',
  ],
  'test-a-model': [
    'A model scores well overall but fails often on dim photos. What does that show?',
    'Overall accuracy can hide a problem in a particular condition',
    'Breaking down results by relevant conditions can reveal uneven errors.',
  ],
};

// Each entry is [question, correct answer, wrong answers, explanation].
export const extraQuestions = Object.fromEntries(
  Object.entries({ ...base, ...replacementSecond }).map(([id, entry]) => {
    const [question, correct, explanation] = replacementSecond[id]
      ? replacementSecond[id]
      : [entry[0], entry[1], entry[2]];
    return [id, [question, correct, milestoneWrong[id], explanation]];
  }),
);

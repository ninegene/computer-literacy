// Step-by-step walkthroughs for the platform lessons, keyed by lesson ID.
// Steps follow the vendor guides linked in platform-sources.js (reviewed 2026-12-06 and 2026-12-08).
// They are a documentation review, not a device test. Where a guide gave no detail, the step is
// kept general and says that names vary.
export const platformLessons = {
  'device-navigation-windows': {
    steps: [
      'Select the Windows logo Start button on the taskbar. Start lists pinned apps and opens Settings.',
      'Select the Search box on the taskbar or in Start, then type the name of an app, file or setting.',
      'To keep an app within reach, search for it, right-click it and choose Pin to Start. To remove it later, right-click it and choose Unpin from Start.',
      'Use the taskbar to switch between open windows. To change where its icons sit, right-click the taskbar and choose Taskbar settings.',
      'Open Settings, then Accessibility, to change text size and other display controls.',
    ],
    second:
      'The Start button, Search box and taskbar stay in familiar places, but icons and layouts change between Windows versions and with personal settings. If a step does not match your screen, search for the name in the Search box instead of hunting through menus.',
    mistake:
      'A common mistake is closing a window and assuming the app is gone. Closing a window usually only hides it from view; the app is still installed, and Start or Search will open it again.',
    detail:
      'Suppose you want a calculator. You could scroll through every installed app, but selecting the Search box and typing “calculator” finds it in one step. Pinning it to Start puts it where you can see it next time.',
    activity:
      'Open Start and find Settings. Use the Search box to look for “text size”. Then pin one app you use often to Start, and unpin it again.',
  },
  'device-navigation-macos': {
    steps: [
      'Click the Apple menu at the left end of the menu bar. It gives you System Settings, Sleep, Restart, Shut Down, Log Out and Lock Screen.',
      'Choose System Settings. Use the sidebar to move between sections; Desktop & Dock changes the Dock’s size, position and behavior.',
      'Press Command–Space bar to open Spotlight, then type the name of an app, file or setting.',
      'Add an app to the Dock by dragging it there. Drag it out of the Dock until you see Remove to take it off. This does not uninstall the app.',
      'In System Settings, look for Accessibility to change display and text options.',
    ],
    second:
      'Apple renames and rearranges sections of System Settings from time to time, so a guide for an older macOS may not match your sidebar. Check your macOS version first, and use the search field in System Settings when a name has moved.',
    mistake:
      'A common mistake is dragging an app out of the Dock and thinking you have deleted it. Removing it from the Dock only removes the shortcut; the app stays on your Mac.',
    detail:
      'Suppose you want to change the Dock because it covers part of your screen. Open the Apple menu, choose System Settings, then Desktop & Dock, and adjust its size or position. You did not need to know where the option was in advance, only where Settings is.',
    activity:
      'Press Command–Space bar and type “System Settings” to open it. Find the search field, look for text size, then open Desktop & Dock and note one Dock option you could change.',
  },
  'device-navigation-ios': {
    steps: [
      'Return to the Home Screen from inside an app. On an iPhone without a Home button, swipe up from the bottom edge of the screen.',
      'To search for an app or setting, swipe down from the middle of the Home Screen and type what you want.',
      'Open the Settings app to change your device. Settings has its own search field at the top.',
      'In Settings, look for Accessibility to adjust display and text options.',
      'For gestures that switch between apps or open Control Center, follow Apple’s “Learn gestures to navigate iPhone” guide, because they depend on your model.',
    ],
    second:
      'Gestures differ between iPhone models, especially those with and without a Home button. Menu names also change between iOS versions. Check your iOS version and use the search field in Settings if a name does not match.',
    mistake:
      'A common mistake is swiping from the very middle of an app and expecting to go Home. The gesture starts at the bottom edge of the screen.',
    detail:
      'Suppose text on your iPhone is too small. Open Settings, search for “text size”, and the matching setting appears without you having to remember which section holds it.',
    activity:
      'Open Settings and use its search field to look for “text size”. Then go Home and use search from the Home Screen to find the Settings app.',
  },
  'device-navigation-android': {
    steps: [
      'Tap the Home icon, or use your phone’s Home gesture, to return to the Home screen.',
      'To see all your apps, swipe up from the bottom of the Home screen. If an All Apps icon appears, tap it, then tap the app you want.',
      'To see recent apps, swipe up from the bottom, hold, then let go. Swipe left or right to reach an app and tap it.',
      'Open Settings and look for Accessibility to adjust text and display.',
      'If you cannot find a setting, use the search field at the top of Settings.',
    ],
    second:
      'Android is made by Google but phones are built by many manufacturers, so the Home screen, app drawer, buttons and Settings layout can look different from one phone to the next. Google’s guide covers Android 14 and later and says some steps work only on newer versions.',
    mistake:
      'A common mistake is closing apps from the recent-apps view to save battery or memory. Google says you do not need to close apps for that, because Android manages them automatically.',
    detail:
      'Suppose a friend’s guide says “open the app drawer” but your screen has no drawer icon. On many phones swiping up from the bottom of the Home screen opens it. If that does not work on yours, search Settings or check your manufacturer’s help.',
    activity:
      'Open the app drawer and find your Settings app. In Settings, use the search field to look for text size. Then open the recent-apps view and return Home.',
  },
  'apps-and-updates-windows': {
    steps: [
      'Select Start, then Settings.',
      'Choose System, then About, to find your Windows version and edition.',
      'Go back to Settings and select Windows Update.',
      'Select Check for Windows updates.',
      'If updates are listed, select Download & install, and restart when asked. Save your work first.',
      'For apps, open the Microsoft Store from Start, or use the website of a vendor you already trust.',
    ],
    second:
      'Windows may download updates on its own and ask you to restart at a convenient time. Windows 10 uses a different path (Settings, Update & Security, then Windows Update), which is another reason to check your version before following a guide.',
    mistake:
      'A common mistake is postponing a restart for weeks. Many updates finish installing only after a restart, so the fix you wanted may not be active until then.',
    detail:
      'Suppose a guide says “open Windows Update” but you cannot find it. Your Windows version tells you which guide to follow: Windows 11 and Windows 10 use different Settings paths for updates.',
    activity:
      'Find your Windows version under Settings, System, About. Then open Windows Update and look at its status, without starting an update.',
  },
  'apps-and-updates-macos': {
    steps: [
      'Click the Apple menu and choose About This Mac to see your macOS version.',
      'Click the Apple menu, then System Settings.',
      'Click General in the sidebar (you may need to scroll down), then Software Update.',
      'If an update is listed, choose Update Now. Update Tonight installs downloaded updates overnight, if the Mac stays on, plugged in and connected to the internet.',
      'If no update button appears, your Mac is up to date.',
      'For apps, use the App Store or the website of a vendor you already trust.',
    ],
    second:
      'Apple lists specific updates you can choose from, and some Macs cannot run the newest macOS. If your Mac does not offer the newest version, that may be a hardware limit, not a fault. Apple’s guide describes macOS 27; older versions may use different menu names.',
    mistake:
      'A common mistake is treating the App Store’s app updates and macOS Software Update as the same thing. They are separate: Software Update handles the system, while the App Store handles apps from the store.',
    detail:
      'Suppose a Mac feels unreliable after weeks without restarting. Open Software Update, see whether anything is waiting, and install it while your work is saved and the Mac is plugged in.',
    activity:
      'Choose About This Mac from the Apple menu and note the macOS version. Then open System Settings, General, Software Update, and read the status without starting an update.',
  },
  'apps-and-updates-ios': {
    steps: [
      'Open Settings, then General, then About, to find your iOS version.',
      'Go back to General and tap Software Update to see whether an update is available.',
      'If one is listed, follow the on-screen prompts. Connect to Wi-Fi and keep the iPhone charged or plugged in first.',
      'For apps, open the App Store and look for app updates there. They are separate from iOS updates.',
    ],
    second:
      'Apple’s page for updating iOS has more detail, including automatic updates, but the exact wording of options can change between versions. Read the screen before you tap, and do not start an update with low battery or little storage.',
    mistake:
      'A common mistake is checking the App Store for a system update. The App Store lists app updates; the iPhone’s own software is under Settings, General, Software Update.',
    detail:
      'Suppose an app says it needs a newer iOS. Check your version under Settings, General, About, then Software Update. If no update is offered, your iPhone model may not support it.',
    activity:
      'Find your iOS version under Settings, General, About. Then open Software Update and read its status without starting an update.',
  },
  'apps-and-updates-android': {
    steps: [
      'Open Settings, tap About phone (or About tablet), then tap Android version to see the version and security update date.',
      'To check for updates, open Settings, tap System, then Software updates, and follow the prompts. Your phone’s wording may differ, such as “System update”.',
      'Before updating, connect to Wi-Fi and charge the phone. Google suggests at least 75%.',
      'Free up storage if a “not enough space” message appears.',
      'For apps, use Google Play or a store your manufacturer provides.',
    ],
    second:
      'Update timing and wording depend on the manufacturer and carrier. Google says Pixel updates install in the background and take effect after a restart, while other phones usually restart on their own. Some older phones cannot run newer versions of Android.',
    mistake:
      'A common mistake is expecting a Play Store update to update Android itself. The Play Store updates apps; system updates come from Settings.',
    detail:
      'Suppose you cannot find “Software updates” in Settings. Search Settings for “update”, or look for “System update” or “Software update”. The name varies, but the idea is the same.',
    activity:
      'Open Settings, About phone, Android version, and note the version. Then find your phone’s update screen and read its status without starting an update.',
  },
  'find-downloads-windows': {
    steps: [
      'Open File Explorer from the taskbar or Start, or press the Windows logo key and E together.',
      'In the left pane, select Downloads. In Windows 11 version 22H2 and later it is normally listed under Quick access; if it is missing, go to Home and pin Downloads to Quick access.',
      'Select a file to open it. Right-click it for options such as Rename.',
      'To move a file, select it, choose Cut on the toolbar, open the destination folder and choose Paste.',
      'To look for a file, use File Explorer’s search box.',
    ],
    second:
      'Browsers may save files somewhere other than Downloads if you changed their settings or chose a different folder at the save prompt. Check the browser’s downloads list if a file is not where you expect.',
    mistake:
      'A common mistake is opening an unexpected download to see what it is. Check its name, type and where it came from first, and delete it if you do not recognize it.',
    detail:
      'Suppose you saved a PDF from a website and cannot find it. Open File Explorer, select Downloads, and sort by the date modified to bring the newest file to the top.',
    activity:
      'Open File Explorer and select Downloads. Find a file you downloaded yourself and note its name and file type. Do not open any file you do not recognize.',
  },
  'find-downloads-macos': {
    steps: [
      'Click the Downloads folder or stack in the Dock, which is usually near the Trash. Choose Open in Finder to see it in a window.',
      'Or open Finder and look for Downloads in the sidebar. If it is missing, choose Finder, then Settings, then Sidebar, and tick it.',
      'Double-click a file to open it. Control-click it to see options.',
      'Drag a file to another folder in the sidebar to move it.',
      'Select a file and press the Space bar for a Quick Look preview without opening it.',
    ],
    second:
      'Apple describes Downloads as the default place for files from the internet, email attachments and AirDrop. Safari and other browsers can be set to save elsewhere, so check the browser’s own settings if a file is missing.',
    mistake:
      'A common mistake is leaving everything in Downloads. Files left there pile up and are hard to find later; move the ones you want to keep into folders you name yourself.',
    detail:
      'Suppose you want to see what is inside a downloaded file before opening it. Select it in Finder and press the Space bar. Quick Look shows a preview for many file types.',
    activity:
      'Open Downloads from the Dock or Finder. Select one file you downloaded yourself and press the Space bar to preview it. Do not open anything you do not recognize.',
  },
  'find-downloads-ios': {
    steps: [
      'Open the Files app. If it is not on your Home Screen, swipe down from the middle of the screen and search for it.',
      'Tap the Browse tab at the bottom.',
      'Tap iCloud Drive, then Downloads, to see downloaded files.',
      'To find a file you just downloaded in Safari, tap the Downloads button next to the search field and choose Downloads.',
      'Touch and hold a file for actions such as Rename and Move. Names can vary by iOS version.',
    ],
    second:
      'Files shows items stored on the iPhone, in iCloud Drive and in other services you added. A file you cannot find may be saved in one of these other locations instead, so check Browse for each place.',
    mistake:
      'A common mistake is looking in the Photos app for every download. Photos holds pictures and video; other downloads usually go to Files.',
    detail:
      'Suppose you saved a PDF from a web page. Open Safari’s Downloads button for the quickest route, or use Files and Browse to find it later.',
    activity:
      'Open Files, tap Browse, then iCloud Drive and Downloads. Find one file you downloaded yourself and note its name.',
  },
  'find-downloads-android': {
    steps: [
      'Open your Files app. If you cannot find it, check your app drawer or the manufacturer’s own file manager.',
      'Look for a Downloads category or folder.',
      'Tap a file to open it. Touch and hold for actions such as Share.',
      'To delete a file, open it, tap Delete and choose Move to Trash, as shown in Google’s guide.',
    ],
    second:
      'The app name, icons and menus depend on the manufacturer. Google also says downloaded music, movies and books are found in the app you used to download them, not always in Files.',
    mistake:
      'A common mistake is deleting a file without checking what it is. Many Android versions move deleted files to a Trash first, but do not rely on that for important files.',
    detail:
      'Suppose you downloaded a ticket and want to show it at the door. Open Files, then Downloads, and tap the ticket. Doing this before you leave saves time.',
    activity:
      'Open your Files app and find Downloads. Pick one file you downloaded yourself and note its name and type.',
  },
  'app-permissions-windows': {
    steps: [
      'Select Start, then Settings, then Privacy & security.',
      'Choose a permission, such as Camera, Microphone or Location.',
      'Check that the main access switch (for example Camera access) is on or off, as you intend. If you cannot change it, an administrator on the device may control it.',
      'Turn Let apps access your camera on to allow Microsoft Store apps, then switch individual apps on or off in the list.',
      'Desktop apps, such as browsers and video-call tools, share one switch (Let desktop apps access your camera). Windows cannot change this per desktop app.',
    ],
    second:
      'Microsoft Store apps get individual controls, while desktop apps share a single switch, so the list may not show every program that uses the camera. Turning the switch off blocks all desktop apps.',
    mistake:
      'A common mistake is turning off camera access, then wondering why a video call fails. If a call stops working, check that the camera and microphone switches are on for the app you want.',
    detail:
      'Suppose a video-call app cannot see your camera. Open Settings, Privacy & security, Camera, and check that access is on for apps. This is also where you turn it off when you do not want any app to use the camera.',
    activity:
      'Open Settings, Privacy & security, Camera. Read which switches are on. Do not change anything unless you know why.',
  },
  'app-permissions-macos': {
    steps: [
      'Open the Apple menu, then System Settings.',
      'Choose Privacy & Security in the sidebar.',
      'Select a category such as Camera, Microphone, Location Services, or Files & Folders.',
      'Read the list of apps that asked for access. Switch an app off to withdraw access.',
      'You can change a choice later, so decide again if an app no longer needs it.',
    ],
    second:
      'The first time an app wants the camera or microphone, macOS asks. If you said no, the app does not ask again, and you must turn it on yourself in System Settings. Apple’s guide gives an overview and does not name every toggle, so what you see depends on your version.',
    mistake:
      'A common mistake is clicking Allow on every prompt just to get rid of it. Read which app is asking and why before you answer.',
    detail:
      'Suppose a video-call app shows only a black picture. Open System Settings, Privacy & Security, Camera, and check that the app is switched on.',
    activity:
      'Open System Settings, Privacy & Security, and choose Microphone. Look at which apps are listed. Do not change anything unless you know why.',
  },
  'app-permissions-ios': {
    steps: [
      'Open Settings, then Privacy & Security.',
      'Choose a category such as Camera, Microphone, Photos or Location Services.',
      'Read which apps asked for access, and change one if you no longer want it to have access.',
      'You can also scroll down in Settings, tap an app by name, and review its permissions.',
    ],
    second:
      'iPhone asks when an app first needs something. Some permissions offer choices, such as sharing only while you use the app, but the options depend on the permission and your iOS version. Read the choices on screen.',
    mistake:
      'A common mistake is tapping Allow without reading. For location, “while using the app” is often enough, because a map does not need your location when it is closed.',
    detail:
      'Suppose a game asks for your contacts. A game does not usually need them to work. Choose Don’t Allow and see whether it still runs; you can change your mind later.',
    activity:
      'Open Settings, Privacy & Security, Camera. Read which apps are listed and decide whether each still needs access. Do not change anything unless you know why.',
  },
  'app-permissions-android': {
    steps: [
      'Open Settings and look for Security & privacy, then Privacy, then Permission manager. On some phones the path differs.',
      'Tap a permission type, such as Camera or Location, to see which apps have it.',
      'Tap an app and choose a setting. Options may include Allow only while using the app, Ask every time and Don’t allow. Location may also offer All the time.',
      'To start from one app instead, open Settings, tap Apps, tap the app, then Permissions.',
      'Under Unused app settings, turning on Pause app activity if unused lets Android remove permissions from apps you stopped using.',
    ],
    second:
      'Google says some steps work on Android 11 and later on Pixel phones, and that names such as Security & privacy can differ by version and manufacturer. Health-related permissions may be called Body Sensors on Android 15 and earlier. Check Settings if a name does not match.',
    mistake:
      'A common mistake is choosing “All the time” for location because the first prompt looked simplest. Most apps work with “Allow only while using the app”.',
    detail:
      'Suppose a flashlight app asks for your contacts. A flashlight does not need them. Choose Don’t allow, and use the app only if it still works.',
    activity:
      'Open the Permission manager and choose Camera or Location. Read the list of apps. Do not change anything unless you know why.',
  },
};

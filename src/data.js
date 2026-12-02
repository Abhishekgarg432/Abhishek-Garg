// Every fact here comes from the resume (update2026Abhishek 2.pdf) or from a public
// GitHub repo's README / description. Nothing is invented. See PRODUCT.md.

export const person = {
  name: 'Abhishek Garg',
  title: 'Senior iOS engineer',
  place: 'Noida, India',
  email: 'abhishekgarg432@gmail.com',
  github: 'https://github.com/Abhishekgarg432',
  intro: '5+ years building SwiftUI and UIKit apps end to end, from Siri shortcuts to crash‑free releases.',
};

// Months are [year, monthIndex]. Timeline runs Jan 2021 to Dec 2026.
export const NOW = [2026, 10];
export const RANGE = { start: [2021, 0], end: [2026, 11] };

export const timeline = [
  { id: 'siterecon', href: '#now', kind: 'job', label: 'SiteRecon', detail: 'Senior Software Engineer, Plato iOS app', start: [2025, 11], end: null, key: true },
  { id: 'editorial', href: '#order-animation', kind: 'project', label: 'Order animation', detail: 'UIKit, Core Animation', start: [2025, 10], key: true },
  { id: 'atlys', href: '#carousel', kind: 'project', label: 'Carousel', detail: 'UIKit, gestures', start: [2025, 10], key: true },
  { id: 'shaadi', href: '#shaadidemo', kind: 'project', label: 'ShaadiDemo', detail: 'SwiftUI, Core Data', start: [2025, 8], key: false },
  { id: 'infoedge', href: '#info-edge', kind: 'job', label: 'Info Edge (Naukri)', detail: 'Senior Software Engineer', start: [2021, 11], end: [2025, 11], key: true },
  { id: 'apprunk', href: '#apprunk', kind: 'job', label: 'Apprunk', detail: 'Jr. Android Developer', start: [2021, 5], end: [2021, 11], key: false },
  { id: 'restaurant', href: '#restaurant-app', kind: 'project', label: 'Restaurant app', detail: 'Android, Java', start: [2021, 2], key: false },
];

// "Now": one step per point in the SiteRecon bullets on the resume (iOS2027_AbhishekGarg.pdf).
export const now = {
  company: 'SiteRecon',
  role: 'Senior Software Engineer',
  tenure: 'Dec 2025 – present',
  steps: [
    ['Since December 2025 I’ve led end‑to‑end development of Plato, an AI‑powered property audit app for iOS.', 'It’s built with SwiftUI and MVVM.'],
    ['I shipped Voice AI notes, recorded with AVFoundation.'],
    ['Notes are processed in the background and approved automatically.', 'That cut the manual work of reviewing every note.'],
    ['I integrated EagleView aerial maps with interactive audit pins.', 'Field users now see every existing pin during manual sessions.'],
    ['I fixed note‑sequencing and pin‑placement defects.', 'Audits became more accurate.'],
    ['Memory leaks were getting the app terminated by iOS.', 'I traced and fixed them with Xcode Instruments, lowering peak memory use.'],
    ['I fixed a Realm encryption and Keychain migration issue.'],
    ['I automated CI/CD with GitHub Actions, Fastlane and TestFlight.', 'A build now reaches testers in 15 minutes instead of 2 hours.'],
  ],
};

export const jobs = [
  {
    id: 'info-edge',
    company: 'Info Edge (Naukri.com)',
    role: 'Senior Software Engineer',
    tenure: 'Dec 2021 – Dec 2025',
    place: 'Noida, India',
    slides: [
      {
        pic: 'rating',
        lines: [
          'I led end‑to‑end development of the Naukri Gulf Jobseeker iOS app, on the App Store with 1M+ users.',
          'Its App Store rating went from 4.5 to 4.7.',
          'I contributed to the 2023 redesign of the Naukri India iOS app, and won a Gold Award for my part in the Naukri iOS Jobseeker revamp.',
        ],
      },
      {
        pic: 'crashes',
        lines: [
          'Crash‑free sessions went from 99.97% to 99.99%.',
          'Complex feature rollouts kept 100% stability.',
        ],
      },
      {
        pic: 'voice',
        lines: [
          'I rolled out Siri Shortcuts and App Intents for hands‑free, voice‑driven job search.',
          'I built a cross‑platform Widget SDK in Swift and Java that sped up feature delivery and cut duplicate code across apps.',
        ],
      },
    ],
  },
  {
    id: 'apprunk',
    company: 'Apprunk Technologies',
    role: 'Jr. Android Developer',
    tenure: 'Jun 2021 – Dec 2021',
    place: 'Mohali, Punjab',
    slides: [
      { pic: 'mvvm', lines: ['I started on Android, building apps with MVVM.'] },
      { pic: 'chat', lines: ['One was AstroChatTalk, an astrology platform with 10K+ users.'] },
      { pic: 'tests', lines: ['I automated UI tests and debugged critical issues in fast release cycles.'] },
    ],
  },
];

export const projects = [
  {
    id: 'order-animation',
    name: 'Order animation',
    stack: 'UIKit, Core Animation',
    date: 'Nov 2025',
    repo: 'https://github.com/Abhishekgarg432/EditoriaListAnimationDemo',
    slides: [
      { pic: 'button', lines: ['A “Place order” button that plays a choreographed sequence of about 5–6 seconds.', 'Press, wipe, text swap, checkmark, collapse, then a “Continue shopping” state.'] },
      { pic: 'timing', lines: ['I chose UIKit over SwiftUI for exact timing.', 'CATransaction sets each duration, a CALayer does the wipe, and transforms keep the motion on the GPU.'] },
      { pic: 'arc', lines: ['The text erases one character every 0.01 s while the checkmark drifts to the centre.', 'Last, a chevron enters along an arc and springs into place.'] },
    ],
  },
  {
    id: 'carousel',
    name: 'Carousel',
    stack: 'UIKit, gestures',
    date: 'Nov 2025',
    repo: 'https://github.com/Abhishekgarg432/atlys-demo',
    slides: [
      { pic: 'pan', lines: ['Built to a written brief: the tiles follow your finger as you pan.', 'It’s a pan, not a swipe, so it stays smooth even when you move slowly.'] },
      { pic: 'snap', lines: ['When you let go, it settles on the nearest tile.', 'The centre image zooms as it arrives.'] },
      { pic: 'extend', lines: ['No third‑party libraries.', 'Adding four more images should take under 15 minutes.'] },
    ],
  },
  {
    id: 'shaadidemo',
    name: 'ShaadiDemo',
    stack: 'SwiftUI, Core Data',
    date: 'Sep 2025',
    repo: 'https://github.com/Abhishekgarg432/ShaadiDemo-',
    slides: [
      { pic: 'cards', lines: ['Profile cards from the RandomUser API that you accept or decline.', 'Built in SwiftUI, with animated actions.'] },
      { pic: 'flow', lines: ['MVVM with one‑way data flow.', 'Networking uses async/await.'] },
      { pic: 'offline', lines: ['Offline‑first: profiles are cached in Core Data.', 'NWPathMonitor watches the connection, and errors surface as alerts.'] },
    ],
  },
  {
    id: 'restaurant-app',
    name: 'Restaurant app',
    stack: 'Android, Java',
    date: 'Mar 2021',
    repo: 'https://github.com/Abhishekgarg432/Restaurant_Application',
    slides: [
      { pic: 'list', lines: ['An Android app that lists restaurants from the Foursquare API.'] },
      { pic: 'recycler', lines: ['Written in Java with MVVM.', 'Rows are shown with a RecyclerView.'] },
      { pic: 'storage', lines: ['Retrofit handles the network.', 'Room stores the data on the device.'] },
    ],
  },
];

export const toolkit = [
  { group: 'Languages', items: ['Swift', 'SwiftUI', 'Objective‑C', 'Java', 'Kotlin', 'C/C++'] },
  { group: 'iOS', items: ['UIKit', 'Core Data', 'Realm', 'Keychain', 'SiriKit', 'App Intents', 'AVFoundation', 'Combine', 'GCD', 'XCTest', 'XCUITest', 'Xcode Instruments', 'TestFlight', 'Push Notifications', 'CocoaPods'] },
  { group: 'Delivery', items: ['REST APIs', 'App Store Connect', 'Fastlane', 'GitHub Actions', 'CI/CD', 'Code review', 'Agile', 'Cursor AI'] },
  { group: 'Foundations', items: ['Data Structures', 'Algorithms', 'Operating Systems', 'DBMS'] },
];

export const education = {
  degree: 'B.E. in Computer Science and Engineering',
  school: 'Chandigarh University, Punjab',
  dates: 'Sep 2017 – Jun 2021',
};

// Caption under each picture: says plainly whether it is an illustration or real data.
export const pictureCaptions = {
  rating: 'Numbers from the resume',
  crashes: 'Derived from the resume’s crash‑free rates',
  voice: 'Illustration',
  mvvm: 'Illustration',
  chat: 'Illustration',
  tests: 'Illustration',
  button: 'Illustration of the sequence in the repo',
  timing: 'Timings from the repo’s README',
  arc: 'Illustration',
  pan: 'Illustration',
  snap: 'Illustration',
  extend: 'Illustration',
  cards: 'Illustration',
  flow: 'Illustration',
  offline: 'Illustration',
  list: 'Illustration',
  recycler: 'Illustration',
  storage: 'Illustration',
};

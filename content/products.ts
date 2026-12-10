/** WUSLA's own products. Facts here must match hams.wusla.co word for word in meaning. */
export interface Platform { name: string; status: string; live: boolean }

/** The Hams launch: Mac and Android together. The site switches from the
 *  countdown to "out now" by itself at this moment (midnight in Kerala). */
export const launch = {
  at: "2026-12-16T00:00:00+05:30",
  date: "16 December 2026",
  short: "16 December",
  what: "Mac and Android",
};
export const isLaunched = (now = Date.now()) => now >= Date.parse(launch.at);

/* Everything below that mentions the launch takes `out` (launched or not):
   pages pass the hydrated launch state from useLaunch(), and build-time
   outputs (llms.txt, schema, share images) pass isLaunched(), so a rebuild
   on or after launch day says "out now" everywhere. */
export const launchSentence = (out: boolean) => out
  ? `Hams launched on ${launch.what} on ${launch.date}.`
  : `Hams launches on ${launch.what} on ${launch.date}.`;
export const hamsPlatforms = (out: boolean) => (out ? hams.platformsLaunched : hams.platforms);
export const hamsFaqs = (out: boolean): { question: string; answer: string }[] => [
  hams.faqs[0]!,
  out
    ? { question: "When did Hams launch?", answer: `${launchSentence(true)} The Mac app is free to download from hams.wusla.co, and the Android keyboard is on Google Play.` }
    : { question: "When does Hams launch?", answer: `${launchSentence(false)} The Mac app is already free to download from hams.wusla.co; the Android keyboard arrives on Google Play on launch day.` },
  ...hams.faqs.slice(1, -1),
  out
    ? { question: "Is there an Android app?", answer: "Yes, as a keyboard. Hams for Android is free on Google Play, with the same account as the Mac, and is linked from hams.wusla.co." }
    : { question: "Is there an Android app?", answer: `Yes, as a keyboard. Hams for Android launches on Google Play on ${launch.date}, the same day as the Mac launch, and is linked from hams.wusla.co.` },
  hams.faqs[hams.faqs.length - 1]!,
];

/** The road to launch. Release dates are the GitHub release dates
 *  (github.com/iMohammedArsh/wispher-sh/releases); the Android testing
 *  line is what hams.wusla.co says. Add a row only for something checkable. */
export interface Milestone { when: string; iso?: string; title: string; copy: string; state: "done" | "now" | "launch" | "later"; href?: string }
const releases = "https://github.com/iMohammedArsh/wispher-sh/releases";
export const hamsTimeline = (out: boolean): Milestone[] => [
  { when: "6 Nov", iso: "2026-11-06", title: "Hams 0.2.0", copy: "An early Mac build, released on GitHub as a pre-release.", state: "done", href: `${releases}/tag/v0.2.0` },
  { when: "30 Nov", iso: "2026-11-30", title: "Hams 0.3 and 0.4", copy: "Email sign-in, with your history kept on your Mac. Then Hams cloud, for dictating without downloading the speech model.", state: "done", href: `${releases}/tag/v0.4.0` },
  ...(out ? [] : [{ when: "Today", title: "Free on Mac", copy: "Download it now and use it before launch day. The Android keyboard is being tested on Google Play.", state: "now" as const }]),
  out
    ? { when: "16 Dec", iso: "2026-12-16", title: "Out now", copy: "Hams launched on Mac and Android. Free, with one account on both.", state: "now" }
    : { when: "16 Dec", iso: "2026-12-16", title: "Launch day", copy: "Mac and Android together. The Android keyboard goes public on Google Play, free.", state: "launch" },
  { when: "Next", title: "Windows", copy: "In progress. No release date yet.", state: "later" },
];

export const hams = {
  name: "Hams",
  id: "https://hams.wusla.co/#app",
  url: "https://hams.wusla.co/",
  installGuide: "https://hams.wusla.co/install-guide",
  download: "https://hams.wusla.co/download",
  /** Until the Play listing URL is known, Android visitors go to the Android part of hams.wusla.co, which links to it on launch day. */
  androidUrl: "https://hams.wusla.co/#android",
  installCommand: "curl -fsSL https://hams.wusla.co/install | bash",
  icon: "/assets/hams-icon.png",
  tagline: "You talk. Hams types.",
  oneLine: "Hams is a free voice-typing app for Mac and Android by WUSLA. Hold a key, talk, and clean text appears in the app you were using.",
  description:
    "Hold a key on your Mac and talk. Hams writes it clean, without the ums, straight into the app you were in. The speech model runs on your Mac, so your voice stays with you.",
  meaning: "Hams (همس) is Arabic for a whisper.",
  requirements: "macOS 12 or later, Apple Silicon and Intel",
  price: "Free, with an email sign-in",
  platforms: [
    { name: "Mac", status: "Free download, ready now", live: true },
    { name: "Android keyboard", status: `On Google Play from ${launch.short}`, live: false },
    { name: "Windows", status: "In progress", live: false },
  ] as Platform[],
  platformsLaunched: [
    { name: "Mac", status: "Free download", live: true },
    { name: "Android keyboard", status: "Free on Google Play", live: true },
    { name: "Windows", status: "In progress", live: false },
  ] as Platform[],
  steps: [
    { when: "As long as you talk", title: "Hold the shortcut and talk", copy: "A small pill at the bottom of the screen shows Hams is listening. It never takes the focus from your app." },
    { when: "Half a second", title: "Whisper writes it down", copy: "The speech model runs inside Hams, on your Mac's own chip. Unless you choose Hams cloud, nothing is uploaded." },
    { when: "About a second", title: "The ums go", copy: "Fillers and “scratch that” are taken out, and AI polish runs if you turned it on." },
    { when: "Instantly", title: "It lands at your cursor", copy: "Hams pastes into the app you were in, then puts your clipboard back as it was." },
  ],
  features: [
    { title: "Writes the way each app expects", copy: "Email gets a greeting on its own line, chat stays short, and code editors get exactly what you said." },
    { title: "Shows what it changed", copy: "Every dictation keeps both versions: what was heard and what was written. Dropped words are struck through." },
    { title: "Learns how you spell names", copy: "Add names and terms to a dictionary so they come out right every time." },
    { title: "Voice commands", copy: "Say “scratch that”, “new line” or “new paragraph”, or a snippet's name to insert saved text." },
  ],
  android:
    "On Android, Hams is a keyboard. Switch to it in any app, hold the mic and speak, and clean text is written where your cursor is. A speech pack downloads once, then dictation works offline. Free, and the same account as the Mac.",
  privacy: [
    { what: "Your voice", where: "Stays on your Mac, unless you choose Hams cloud" },
    { what: "Speech model", where: "Downloaded once, then used offline" },
    { what: "Update check", where: "GitHub, every 6 hours" },
    { what: "Account", where: "Your email and devices. Nothing you say" },
  ],
  /** Launch-independent answers; use hamsFaqs(out) for the full list. */
  faqs: [
    { question: "What is Hams?", answer: "Hams is a free voice-typing app for Mac and Android made by WUSLA. Hold a key, talk, and Hams writes clean text, without the ums and false starts, into the app you were using." },
    { question: "What does Hams cost?", answer: "Hams is free. It asks for an email sign-in so your settings and devices stay together." },
    { question: "Which Macs does Hams run on?", answer: "macOS 12 or later, on Apple Silicon and Intel Macs." },
    { question: "Does Hams work offline?", answer: "Yes. The Whisper speech model runs on your Mac, so once it is downloaded and you are signed in, dictation works without a connection. If you would rather not download the model, you can choose Hams cloud instead." },
    { question: "Is Hams available for Windows?", answer: "A Windows version is in progress. There is no release date yet." },
  ],
  demos: [
    { app: "Slack · #design", to: "Slack", heard: "um pushed the overlay fix uh can you pull and check it on your intel machine", drop: ["um", "uh"], out: "Pushed the overlay fix, can you pull and check it on your Intel machine" },
    { app: "Mail · Re: Launch notes", to: "Mail", heard: "hi priya thanks for the notes um yeah I'll send the draft by friday", drop: ["um", "yeah"], out: "Hi Priya,\n\nThanks for the notes. I'll send the draft by Friday." },
    { app: "WhatsApp · Sam", to: "WhatsApp", heard: "uh running ten minutes late save me a seat", drop: ["uh"], out: "Running ten minutes late, save me a seat" },
  ],
};

/** How many of WUSLA's own applications are still private. */
export const privateApps = 2;

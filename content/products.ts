/** WUSLA's own products. Facts here must match hams.wusla.co word for word in meaning. */
export interface Platform { name: string; status: string; live: boolean }

export const hams = {
  name: "Hams",
  id: "https://hams.wusla.co/#app",
  url: "https://hams.wusla.co/",
  installGuide: "https://hams.wusla.co/install-guide",
  icon: "/assets/hams-icon.png",
  tagline: "You talk. Hams types.",
  oneLine: "Hams is a free voice-typing app for Mac by WUSLA. Hold a key, talk, and clean text appears in the app you were using.",
  description:
    "Hold a key on your Mac and talk. Hams writes it clean, without the ums, straight into the app you were in. The speech model runs on your Mac, so your voice stays with you.",
  meaning: "Hams (همس) is Arabic for a whisper.",
  requirements: "macOS 12 or later, Apple Silicon and Intel",
  price: "Free, with an email sign-in",
  platforms: [
    { name: "Mac", status: "Free download", live: true },
    { name: "Android keyboard", status: "Coming soon to Google Play", live: false },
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
    "On Android, Hams is a keyboard. Switch to it in any app, hold the mic and speak, and clean text is written where your cursor is. A speech pack downloads once, then dictation works offline. It is being tested on Google Play now.",
  privacy: [
    { what: "Your voice", where: "Stays on your Mac, unless you choose Hams cloud" },
    { what: "Speech model", where: "Downloaded once, then used offline" },
    { what: "Update check", where: "GitHub, every 6 hours" },
    { what: "Account", where: "Your email and devices. Nothing you say" },
  ],
  faqs: [
    { question: "What is Hams?", answer: "Hams is a free voice-typing app for Mac made by WUSLA. Hold a key, talk, and Hams writes clean text, without the ums and false starts, into the app you were using." },
    { question: "What does Hams cost?", answer: "Hams is free. It asks for an email sign-in so your settings and devices stay together." },
    { question: "Which Macs does Hams run on?", answer: "macOS 12 or later, on Apple Silicon and Intel Macs." },
    { question: "Does Hams work offline?", answer: "Yes. The Whisper speech model runs on your Mac, so once it is downloaded and you are signed in, dictation works without a connection. If you would rather not download the model, you can choose Hams cloud instead." },
    { question: "Is there an Android app?", answer: "Yes, as a keyboard. Hams for Android is being tested on Google Play now and will be linked from hams.wusla.co the day it is public." },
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

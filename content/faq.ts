import { launchSentence } from "./products";

export interface Faq { question: string; answer: string }

/** The home page's questions. `out`: whether Hams has launched (see content/products.ts). */
export const siteFaqs = (out: boolean): Faq[] => [
  { question: "What does WUSLA do?", answer: "WUSLA is an independent software studio in Kerala, India. We design and build web applications, mobile apps, desktop software and business websites for companies, and we make products of our own, starting with Hams." },
  { question: "What is Hams?", answer: `Hams is our free voice-typing app for Mac and Android. Hold a key, talk, and clean text appears in the app you were using. The speech model runs on your device. ${launchSentence(out)} ${out ? "More at hams.wusla.co." : "The Mac app can already be downloaded at hams.wusla.co."}` },
  { question: "Who owns the code and designs?", answer: "You do. Everything we make for you, including the source code, designs and accounts, is yours. We don't build in ways that make you depend on us." },
  { question: "Where is WUSLA based, and who do you work with?", answer: "We are based in Kerala, India, and work with companies in Kerala and further afield, remotely, in English or Malayalam." },
  { question: "What can you build?", answer: "Web platforms and web apps, iOS and Android apps, desktop software for macOS, Windows and Linux, business and brand websites, and the product and UX design behind all of them." },
  { question: "How does a project start?", answer: "You tell us what you have today: an idea, designs, a live product or an old system. We reply with questions, then a short plan of what the first stage would produce." },
  { question: "Can we stop after one stage?", answer: "Yes. Every stage ends with something you keep: a direction, a prototype, working software or a plan. You decide whether to go on." },
];


import type { Faq } from "./faq";

/** The five kinds of software WUSLA builds. One search intent per page. */
export interface Service {
  slug: string;
  name: string;
  short: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  chapter: "c-deep" | "c-em" | "c-ink" | "c-paper" | "c-paper2";
  builds: { title: string; copy: string }[];
  proof: { label: string; to: string; note: string }[];
  faqs: Faq[];
}

const ownership: Faq = { question: "Who owns what you build?", answer: "You do. The source code, designs, accounts and documentation are yours from the start, and we hand everything over in a form another team could pick up." };

export const services: Service[] = [
  {
    slug: "web-applications",
    name: "Web applications",
    short: "Platforms, portals and tools people use in the browser.",
    title: "Web application development in Kerala",
    description: "WUSLA designs and builds web applications in Kerala, India: platforms, portals, dashboards and internal tools, from the first decision to release.",
    h1: "Web applications people come back to.",
    intro: "WUSLA designs and builds web applications: platforms, portals, dashboards and internal tools that run in the browser. We take them from the first decision to a release people use, and keep improving them after.",
    chapter: "c-deep",
    builds: [
      { title: "Customer platforms", copy: "Accounts, bookings, listings, results: the product your customers log in to." },
      { title: "Internal tools", copy: "The admin panels and workflows that replace a spreadsheet and three group chats." },
      { title: "Dashboards and reporting", copy: "Clear views of the numbers a team acts on, built from the data you already have." },
      { title: "Rebuilds", copy: "An older system moved to a modern stack in stages, without stopping the business." },
    ],
    proof: [
      { label: "WAFY Sports", to: "/work/wafy-sports", note: "Results and standings web app" },
      { label: "PG Campus Kalikav", to: "/work/pg-campus", note: "Accommodation and bookings, archived" },
    ],
    faqs: [
      { question: "What do you build web applications with?", answer: "Usually TypeScript with Vue/Nuxt or React/Next.js on the front end, Node.js on the server, and a managed database. We choose the stack with you, based on who will maintain it." },
      { question: "Can you work on an existing web app?", answer: "Yes. We start with a review of the code and the experience, then propose staged improvements or a rebuild plan, whichever costs you less over time." },
      { question: "Do web apps work on phones?", answer: "Everything we build is designed for phone screens first. If you need an installable app as well, see our mobile app work." },
      ownership,
    ],
  },
  {
    slug: "mobile-apps",
    name: "Mobile apps",
    short: "iOS and Android apps, and the services behind them.",
    title: "Mobile app development in Kerala",
    description: "WUSLA builds iOS and Android apps in Kerala, India, from product design to store release. Our own Hams voice keyboard for Android is on Google Play from 16 December 2026.",
    h1: "Mobile apps that feel at home on the phone.",
    intro: "WUSLA designs and builds mobile apps for iOS and Android, with the accounts, data and services behind them. We build our own Android app too: the Hams voice keyboard, on Google Play from 16 December 2026.",
    chapter: "c-ink",
    builds: [
      { title: "iOS and Android apps", copy: "One codebase where it makes sense, native where it matters: keyboards, audio, offline use." },
      { title: "Keyboards and system features", copy: "Hams for Android is a full input method, so we know the parts of Android most teams avoid." },
      { title: "The services behind the app", copy: "Sign-in, sync, notifications and an admin view, built and hosted with the app." },
      { title: "Store release", copy: "Listings, review, testing tracks and the updates after launch." },
    ],
    proof: [
      { label: "Hams for Android", to: "/products/hams", note: "Our voice keyboard, on Google Play from 16 December 2026" },
      { label: "WAFY Sports", to: "/work/wafy-sports", note: "A web app built for phones at the event" },
    ],
    faqs: [
      { question: "Do you build for both iOS and Android?", answer: "Yes. We decide with you whether one shared codebase or separate native apps fits best, and tell you up front why." },
      { question: "Can you publish the app to the stores for us?", answer: "Yes. We prepare the listings, handle review and testing tracks, and publish under your developer accounts so the app stays yours." },
      { question: "Do you have a mobile app of your own?", answer: "Yes. Hams for Android is a voice keyboard we built, on Google Play from 16 December 2026. It recognises speech on the phone itself." },
      ownership,
    ],
  },
  {
    slug: "business-websites",
    name: "Business websites",
    short: "Brand and company sites that turn interest into enquiries.",
    title: "Business website design in Kerala",
    description: "WUSLA designs and builds business and brand websites in Kerala, India: fast, findable sites that turn a visitor's interest into an enquiry.",
    h1: "Business websites that start conversations.",
    intro: "WUSLA designs and builds business and brand websites that load fast, rank for what you do and turn a visitor's interest into an enquiry. Two of our live sites sell Kerala produce to buyers abroad.",
    chapter: "c-paper2",
    builds: [
      { title: "Brand and company sites", copy: "Who you are, what you offer and how to reach you, written and designed around your buyers." },
      { title: "Catalogues and export sites", copy: "Products presented for international buyers, with an enquiry path on every page." },
      { title: "Search and AI visibility", copy: "Structured data, clear page titles and plain answers, so search engines and AI assistants can describe you correctly." },
      { title: "Content you can edit", copy: "Simple editing for the pages that change, so you don't need us for every update." },
    ],
    proof: [
      { label: "BeWingo India", to: "/work/bewingo-india", note: "Spice export brand website" },
      { label: "Muzari Exports", to: "/work/muzari", note: "Agricultural export website" },
    ],
    faqs: [
      { question: "Will the website show up on Google?", answer: "We build every site with clean structure, page titles, structured data and a sitemap, and set up Search Console. Nobody can promise a ranking, but nothing on the site will hold it back." },
      { question: "Can we update the site ourselves?", answer: "Yes. For pages that change often we set up simple editing; the rest is built to stay fast and stable." },
      { question: "Do you write the copy?", answer: "We can. We write from what you tell us and what your buyers ask, and you approve every page." },
      ownership,
    ],
  },
  {
    slug: "desktop-software",
    name: "Desktop software",
    short: "Apps for macOS, Windows and Linux.",
    title: "Desktop software development",
    description: "WUSLA builds desktop software for macOS, Windows and Linux. Our own Mac app, Hams, runs a speech model on the device and types into any app.",
    h1: "Desktop software that runs where you work.",
    intro: "WUSLA builds desktop apps for macOS, Windows and Linux. Our own, Hams, is a Mac app that runs a speech model on the device and types into whatever app you were using.",
    chapter: "c-em",
    builds: [
      { title: "Mac apps", copy: "Menu-bar utilities, system-wide shortcuts, permissions and in-app updates, the way Hams works." },
      { title: "Windows and Linux", copy: "Cross-platform apps where one team maintains every version." },
      { title: "On-device AI", copy: "Models that run on the user's own machine, so data stays with them and the app works offline." },
      { title: "Tools for your team", copy: "Desktop software for jobs a browser tab can't do well: files, hardware, long sessions." },
    ],
    proof: [
      { label: "Hams for Mac", to: "/products/hams", note: "Free voice typing, speech model on the Mac" },
    ],
    faqs: [
      { question: "Which platforms do you build desktop apps for?", answer: "macOS, Windows and Linux. Hams, our own app, runs on macOS 12 or later on Apple Silicon and Intel; its Windows version is in progress." },
      { question: "Can a desktop app run AI models offline?", answer: "Yes. Hams runs the Whisper speech model on the Mac's own chip. We can do the same for your app when the model fits the device." },
      { question: "How are updates delivered?", answer: "Through in-app updates, so users get fixes without reinstalling. Hams updates itself this way." },
      ownership,
    ],
  },
  {
    slug: "product-design",
    name: "Product and UX design",
    short: "Flows, interfaces and working prototypes.",
    title: "Product and UX design in Kerala",
    description: "WUSLA does product and UX design in Kerala, India: research, flows, interfaces and working prototypes, before code is written.",
    h1: "Product design, settled before it's built.",
    intro: "WUSLA designs products: the flows, the interfaces and the working prototypes you can click through before code is written. The same team then builds what it designed.",
    chapter: "c-paper",
    builds: [
      { title: "Product direction", copy: "What to build first, for whom, and what can wait. Written down, agreed, and small enough to ship." },
      { title: "Flows and interfaces", copy: "Every screen and state, including the empty, slow and error ones most designs skip." },
      { title: "Working prototypes", copy: "Clickable, realistic prototypes you can put in front of customers within days." },
      { title: "Design systems", copy: "Type, colour, components and rules your team can keep using after we've gone." },
    ],
    proof: [
      { label: "Hams", to: "/products/hams", note: "Product, interface and website, designed in-house" },
      { label: "BeWingo India", to: "/work/bewingo-india", note: "Brand presentation and enquiry flow" },
    ],
    faqs: [
      { question: "Can you design without building?", answer: "Yes. You can stop after design and keep everything: the flows, the prototype and the design files. Most clients continue to the build with us." },
      { question: "What tools do you design in?", answer: "Whatever your team already uses for design files, plus working prototypes in code when realism matters. You get access to everything." },
      { question: "Can we try the design before it's built?", answer: "Yes. The important flows become a working prototype you can click through and show to the people who will use it, before anything is built around them." },
      ownership,
    ],
  },
];

export const findService = (slug: string) => services.find(s => s.slug === slug);

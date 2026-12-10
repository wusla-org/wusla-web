/** Client work. Real, shipped projects only, each at its real address. No invented metrics. */
export interface WorkProject {
  slug: string;
  name: string;
  category: string;
  service: string;
  summary: string;
  description: string;
  image?: string;
  url: string;
  live: boolean;
  stack: string[];
  focus: string[];
  story: { title: string; copy: string }[];
  status: string;
}

export const work: WorkProject[] = [
  {
    slug: "bewingo-india",
    name: "BeWingo India",
    category: "Brand website · Export",
    service: "business-websites",
    summary: "A distinct digital home for Kerala spices and global trade.",
    description: "A brand and export website for Kerala spices, with a product catalogue, the sourcing story and export enquiries.",
    image: "/assets/work/bewingo-india.webp",
    url: "https://bewingoindia.com/",
    live: true,
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    focus: ["Product discovery", "Brand presentation", "Business enquiries"],
    story: [
      { title: "Origin takes the lead.", copy: "The public site introduces Kerala spices through product photography, sourcing context and a focused export catalogue, so a buyer understands what is on offer and where it comes from before anything else." },
      { title: "A clear next conversation.", copy: "Enquiry links connect product interest with the next step for a prospective trade partner, instead of leaving them to find a contact page on their own." },
    ],
    status: "Live",
  },
  {
    slug: "muzari",
    name: "Muzari Exports",
    category: "Business website · Agriculture",
    service: "business-websites",
    summary: "Connecting Indian produce with international buyers.",
    description: "A business website presenting Indian agricultural produce, sourcing and export enquiries for international buyers.",
    image: "/assets/work/muzari.webp",
    url: "https://muzari.in/",
    live: true,
    stack: ["React", "Node.js", "Tailwind CSS"],
    focus: ["Product catalogue", "Sourcing story", "Export enquiries"],
    story: [
      { title: "A useful first introduction.", copy: "Muzari presents its produce, its sourcing approach and its export business in one coherent public website, written for buyers who are meeting the company for the first time." },
      { title: "From interest to enquiry.", copy: "Visitors can explore the product range and request a quote without having to piece the offer together across pages." },
    ],
    status: "Live",
  },
  {
    slug: "wafy-sports",
    name: "WAFY Sports",
    category: "Web application · Sport",
    service: "web-applications",
    summary: "A shared place to follow competition and live results.",
    description: "A sports competition web application with event information, results and championship standings.",
    image: "/assets/work/wafy-sports.webp",
    url: "https://sportify-wafy-sports.vercel.app/",
    live: true,
    stack: ["React", "Next.js", "Vercel"],
    focus: ["Competition information", "Results discovery", "Mobile experience"],
    story: [
      { title: "Follow the competition.", copy: "The Sportify experience brings event information, results and standings into one dedicated web application, instead of scattered posts and messages." },
      { title: "Information within reach.", copy: "A focused public interface, built to be used on a phone at the event, gives the sports community one place to keep up." },
    ],
    status: "Live",
  },
  {
    slug: "pg-campus",
    name: "PG Campus Kalikav",
    category: "Web application · Campus",
    service: "web-applications",
    summary: "Accommodation listings, room bookings and resident coordination.",
    description: "Campus accommodation management for Kalikav: PG listings, room bookings and resident coordination in one place.",
    url: "https://pgcampuskalikav.vercel.app/",
    live: false,
    stack: ["Next.js", "Vercel", "TypeScript"],
    focus: ["Accommodation listings", "Room bookings", "Resident coordination"],
    story: [
      { title: "Built around campus life.", copy: "Campus accommodation management for Kalikav. It brings PG listings, room bookings and resident coordination into one place." },
      { title: "An archived project.", copy: "The public demo was offline when we checked in September 2026. Contact us if you would like to see it or discuss a similar system." },
    ],
    status: "Archived",
  },
];

export const findWork = (slug: string) => work.find(w => w.slug === slug);
export const host = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

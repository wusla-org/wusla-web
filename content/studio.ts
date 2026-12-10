/** How the work moves, and where it starts. Used by the homepage, /studio and /services. */
export const startingPoints = [
  { key: "idea", label: "An idea", word: "idea.", title: "Find your first release.", copy: "Turn an opportunity into a focused product, a useful first journey, and a practical plan to build it.", outputs: ["Product direction", "Experience prototype", "Release scope"], work: "bewingo-india" },
  { key: "designs", label: "Designs", word: "designs.", title: "Build with a clear direction.", copy: "Bring the product into production with a team that connects the decisions, the details and the delivery.", outputs: ["Web and mobile development", "Technical foundations", "Release support"], work: "muzari" },
  { key: "product", label: "A live product", word: "product.", title: "Make the product work better.", copy: "Find the friction in your existing experience and improve the workflows that matter most to the people using it.", outputs: ["Experience review", "Interaction design", "Product improvements"], work: "wafy-sports" },
  { key: "system", label: "An old system", word: "system.", title: "Untangle what holds you back.", copy: "An important constraint in architecture, data, performance or delivery, worked through before anything is rebuilt.", outputs: ["Technical review", "Rebuild plan", "Staged releases"], work: null },
] as const;

export const workingSteps = [
  { title: "Define", copy: "Understand the people, the problem, and what a useful first result looks like.", output: "A shared direction" },
  { title: "Design", copy: "Make the experience tangible. Settle the important decisions in a prototype before building around them.", output: "A working prototype" },
  { title: "Build", copy: "Bring design and engineering together in focused, reviewable releases.", output: "Software you can use" },
  { title: "Improve", copy: "Learn from real use and decide what deserves attention next.", output: "A considered next step" },
];

export const principles = [
  { title: "Stay close to the problem.", copy: "Understand what people are trying to do before deciding what the software should be." },
  { title: "Make decisions together.", copy: "Keep product thinking, design and engineering close enough to inform one another." },
  { title: "Care beyond the first release.", copy: "Build with future changes in mind, and make room to learn from the people who use it." },
  { title: "Make our own products.", copy: "Shipping Hams keeps us facing the questions our clients face: what deserves building, how it should work, what comes next." },
];

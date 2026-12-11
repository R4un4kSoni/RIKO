// Central, editable studio settings. Change text here, not in the page sections.

export const studio = {
  name: "RIKO",
  descriptor: "Independent Creative Studio",
  founderHandle: "R4un4kSoni",
  founderRole: "Founder & Developer",
  githubUser: "R4un4kSoni",
  githubUrl: "https://github.com/R4un4kSoni",
  contactEmail: "r91128577@gmail.com",
  // Intentionally empty. Write the founder biography here when it is ready.
  founderBio: "",
} as const;

export const about = {
  intro:
    "RIKO is an independent creative studio exploring software, digital experiences, creative technology and experimental design.",
  blocks: [
    {
      label: "Areas of interest",
      items: ["Software", "Web experiences", "Creative technology", "Tools", "Experimental design"],
    },
    {
      label: "Creative philosophy",
      text: "Start with curiosity. Remove what is not needed. Let the idea decide the form.",
    },
    {
      label: "Development approach",
      text: "Build small, test early, refine by hand. Every experiment is a sketch for the next one.",
    },
  ],
} as const;

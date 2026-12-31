export const ABOUT_PHOTO = {
  src: "/about/sofia.jpg",
  alt: "Sofia Silva lying on a stone balustrade in a park in autumn",
  width: 3000,
  height: 2000,
} as const;

export const ABOUT_TITLE = "I’m Sofia Silva.";

export const ABOUT_PARAGRAPHS = [
  "I am currently a third-year Graphic Design student, driven by curiosity and a strong desire to explore visual communication from both a conceptual and human perspective. I was born and raised in Mexico, where I spent most of my life before making the decision to fully commit to a career in design.",
  "I am a curious and open-minded person, constantly seeking inspiration in the world around me and in the people I meet. I consider myself creative, dedicated, collaborative, and adaptable, with a strong interest in learning, experimenting, and growing through each project. Design, for me, is a tool to connect ideas, emotions, and people in meaningful ways.",
] as const;

export type AboutEntry = {
  dates: string;
  titles: readonly string[];
  details?: readonly string[];
  bullets?: readonly string[];
};

export type AboutBlock =
  | { title: string; kind: "entries"; entries: readonly AboutEntry[] }
  | { title: string; kind: "list"; items: readonly string[]; columns?: number };

export const ABOUT_BLOCKS: readonly AboutBlock[] = [
  {
    title: "Education",
    kind: "entries",
    entries: [
      {
        dates: "2024 – 2028",
        titles: ["UDIT – Universidad de Diseño, Innovación y Tecnología"],
        details: ["Bachelor’s Degree in Graphic Design", "Madrid, Spain"],
      },
      {
        dates: "2021 – 2024",
        titles: ["Tecnológico de Monterrey", "High School"],
        details: ["State of Mexico, Mexico"],
      },
    ],
  },
  {
    title: "Experience",
    kind: "entries",
    entries: [
      {
        dates: "January 2025 – Present",
        titles: ["Data Evolution – Mexico", "Marketing & Design Department"],
        bullets: [
          "Graphic design for marketing and branding initiatives",
          "Visual content creation for digital channels",
          "Support in brand communication and visual identity development",
        ],
      },
    ],
  },
  {
    title: "Skills",
    kind: "list",
    items: ["Teamwork", "Adaptability", "Creativity", "Self-discipline", "Research"],
  },
  {
    title: "Languages",
    kind: "list",
    items: ["Spanish (Native)", "English (C1)", "French (B2)"],
  },
  {
    title: "Interests",
    kind: "list",
    items: ["Packaging Design", "Visual Identity", "Branding", "Editorial Design", "UX & UI Design"],
  },
  {
    title: "Software",
    kind: "list",
    columns: 2,
    items: [
      "Adobe Illustrator",
      "Adobe Photoshop",
      "Adobe Premiere",
      "Canva",
      "Figma",
      "Microsoft Office Suite",
      "Descript",
      "Eleven Labs",
      "Cinema 4D",
    ],
  },
];

const SKILLS_TITLE = "Skills";

export const SKILLS: readonly string[] = ABOUT_BLOCKS.flatMap((block) =>
  block.kind === "list" && block.title === SKILLS_TITLE ? block.items : [],
);

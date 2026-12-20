export const CATEGORIES = [
  "Branding",
  "Packaging",
  "Editorial design",
  "UX/UI",
  "Social media",
  "Photography",
] as const;

export type Category = (typeof CATEGORIES)[number];

export type Project = {
  slug: string;
  categories: readonly Category[];
  name: string;
  discipline: string;
  academic: boolean;
  image: { src: string; alt: string };
};

export const PROJECTS: readonly Project[] = [
  {
    slug: "fixit",
    categories: ["UX/UI", "Branding"],
    name: "FixIt",
    discipline: "UX/UI, app and landing page",
    academic: true,
    image: { src: "/work/fixit.jpg", alt: "FixIt app screens on phones over a red background" },
  },
  {
    slug: "haagen-dazs",
    categories: ["Photography", "Social media"],
    name: "Häagen-Dazs",
    discipline: "Product photography",
    academic: true,
    image: { src: "/work/haagen-dazs.jpg", alt: "Four Häagen-Dazs tubs stacked in a studio shot" },
  },
  {
    slug: "caliz-del-sol",
    categories: ["Branding", "Packaging"],
    name: "Cáliz del Sol",
    discipline: "Wine label and identity",
    academic: false,
    image: { src: "/work/caliz.jpg", alt: "Cáliz del Sol wine bottle on a set table" },
  },
  {
    slug: "ikea",
    categories: ["Branding", "Social media"],
    name: "IKEA",
    discipline: "Rebranding",
    academic: true,
    image: { src: "/work/ikea.jpg", alt: "IKEA rebranding billboard reading Simply a bed" },
  },
  {
    slug: "vnt-collab",
    categories: ["Social media"],
    name: "VNT Collab",
    discipline: "3D campaign",
    academic: true,
    image: { src: "/work/vnt.jpg", alt: "3D render of a breakfast scene with VNT branded cup" },
  },
  {
    slug: "meditar",
    categories: ["Editorial design", "Branding"],
    name: "Meditar",
    discipline: "Book collection and publisher identity",
    academic: true,
    image: { src: "/work/meditar.jpg", alt: "Meditar book cover with a die-cut circle showing a leaf print" },
  },
  {
    slug: "yorokobu",
    categories: ["Editorial design"],
    name: "Yorokobu",
    discipline: "3D magazine cover",
    academic: true,
    image: { src: "/work/yorokobu.jpg", alt: "3D render of a figure asleep in a green armchair for a Yorokobu cover" },
  },
  {
    slug: "activit",
    categories: ["Photography"],
    name: "Activit",
    discipline: "Product photography",
    academic: true,
    image: { src: "/work/activit.jpg", alt: "Activit sparkling water can among lemons and limes" },
  },
];

export const projectNumber = (project: Project) =>
  String(PROJECTS.indexOf(project) + 1).padStart(2, "0");

export const projectsIn = (category: Category) =>
  PROJECTS.filter((project) => project.categories.includes(category));

export const CATEGORIES_WITH_PROJECTS = CATEGORIES.filter(
  (category) => projectsIn(category).length > 0,
);

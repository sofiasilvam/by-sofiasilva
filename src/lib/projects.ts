export const CATEGORIES = [
  "Branding",
  "Packaging",
  "Editorial design",
  "UX/UI",
  "Social media",
  "Photography",
] as const;

export type Category = (typeof CATEGORIES)[number];

export type ProjectImage = { src: string; alt: string };

export type GalleryItem = ProjectImage & { video?: string };

export type Project = {
  slug: string;
  categories: readonly Category[];
  name: string;
  discipline: string;
  credit: "Personal project" | "Team project" | "Event campaign";
  client?: string;
  creativeDirection?: string;
  team?: readonly string[];
  image: ProjectImage;
  featuredImage?: ProjectImage;
  summary?: string;
  gallery?: readonly GalleryItem[];
  galleryLayout?: "landscape" | "portrait";
};

export const PROJECTS: readonly Project[] = [
  {
    slug: "fixit",
    categories: ["UX/UI", "Branding"],
    name: "FixIt",
    discipline: "UX/UI, app and landing page",
    credit: "Personal project",
    image: { src: "/work/fixit.jpg", alt: "FixIt app screens on phones over a red background" },
    summary:
      "FixIt is a mobile learning app that simplifies daily life with short, step-by-step video tutorials, from home repairs to paperwork, in just a few minutes. A responsive landing page completes the experience and shares the same illustration style as the app.",
    gallery: [
      { src: "/work/fixit/01.jpg", alt: "FixIt app screens on phones over a red background" },
      { src: "/work/fixit/02.jpg", alt: "Three FixIt screens on phones over a blue background" },
      { src: "/work/fixit/03.jpg", alt: "FixIt home and search screens over a green background" },
      { src: "/work/fixit/04.jpg", alt: "FixIt landing page on a laptop, tablet and phone" },
      { src: "/work/fixit/05.jpg", alt: "FixIt Independent Living and Community screens over yellow" },
      { src: "/work/fixit/06.jpg", alt: "FixIt landing page on tablets over a navy background" },
      { src: "/work/fixit/07.jpg", alt: "FixIt landing page sections on a laptop over red" },
      { src: "/work/fixit/08.jpg", alt: "FixIt splash and Cleaning Basics screens on phones" },
    ],
  },
  {
    slug: "haagen-dazs",
    categories: ["Photography", "Social media"],
    name: "Häagen-Dazs",
    discipline: "Product photography",
    credit: "Personal project",
    image: { src: "/work/haagen-dazs.jpg", alt: "Four Häagen-Dazs tubs stacked in a studio shot" },
  },
  {
    slug: "caliz-del-sol",
    categories: ["Branding", "Packaging"],
    name: "Cáliz del Sol",
    discipline: "Wine label and identity",
    credit: "Personal project",
    image: { src: "/work/caliz.jpg", alt: "Cáliz del Sol wine bottle on a set table" },
    featuredImage: { src: "/work/caliz-bottles.jpg", alt: "Three Cáliz del Sol wine bottles with pink, blue and purple labels" },
  },
  {
    slug: "ikea",
    categories: ["Branding", "Social media"],
    name: "IKEA",
    discipline: "Rebranding",
    credit: "Personal project",
    image: { src: "/work/ikea.jpg", alt: "IKEA rebranding billboard reading Simply a bed" },
  },
  {
    slug: "vnt-collab",
    categories: ["Social media"],
    name: "VNT Collab",
    discipline: "3D campaign",
    credit: "Personal project",
    image: { src: "/work/vnt.jpg", alt: "3D render of a breakfast scene with VNT branded cup" },
  },
  {
    slug: "meditar",
    categories: ["Editorial design", "Branding"],
    name: "Meditar",
    discipline: "Book collection and publisher identity",
    credit: "Personal project",
    image: { src: "/work/meditar.jpg", alt: "Meditar book cover with a die-cut circle showing a leaf print" },
  },
  {
    slug: "yorokobu",
    categories: ["Editorial design"],
    name: "Yorokobu",
    discipline: "3D magazine cover",
    credit: "Personal project",
    image: { src: "/work/yorokobu.jpg", alt: "3D render of a figure asleep in a green armchair for a Yorokobu cover" },
  },
  {
    slug: "activit",
    categories: ["Photography"],
    name: "Activit",
    discipline: "Product photography",
    credit: "Personal project",
    image: { src: "/work/activit.jpg", alt: "Activit sparkling water can among lemons and limes" },
  },
  {
    slug: "bento-ya",
    categories: ["UX/UI"],
    name: "Bento-Ya",
    discipline: "UX/UI, food ordering app",
    credit: "Team project",
    team: ["Arianna Vitolo", "Dana Cruz", "Lucia Fernandez"],
    image: { src: "/work/bentoya.jpg", alt: "Bento-Ya app on a tablet over a red background" },
  },
  {
    slug: "modare-swap-party",
    categories: ["Social media"],
    name: "ModaRE Swap Party",
    discipline: "Social media campaign",
    credit: "Event campaign",
    client: "ModaRE",
    creativeDirection: "@nazaamora",
    image: { src: "/work/modare.jpg", alt: "ModaRE Swap Party post with a student holding a Circoolar Swap Party sign" },
    summary:
      "Visual design for the social media campaign of the ModaRE Swap Party, an event about fashion, creativity and sustainability. Vibrant colors, dynamic compositions and a playful graphic approach share the idea behind it: giving clothes a second life and showing that circular fashion can be creative.",
    galleryLayout: "portrait",
    gallery: [
      { src: "/work/modare/01.jpg", video: "/work/modare/01.mp4", alt: "Animated post announcing clothing collection on Wednesday 18 November" },
      { src: "/work/modare/02.jpg", video: "/work/modare/02.mp4", alt: "Animated post announcing clothing collection on Thursday 19 November" },
      { src: "/work/modare/03.jpg", video: "/work/modare/03.mp4", alt: "Animated post with a Circoolar Swap Party sign for Thursday 26 November" },
      { src: "/work/modare/04.jpg", video: "/work/modare/04.mp4", alt: "Animated post announcing clothing collection on Tuesday 17 November" },
      { src: "/work/modare/05.jpg", video: "/work/modare/05.mp4", alt: "Animated post announcing clothing collection on Monday 23 November" },
    ],
  },
];

export const projectNumber = (project: Project) =>
  String(PROJECTS.indexOf(project) + 1).padStart(2, "0");

export const projectsIn = (category: Category) =>
  PROJECTS.filter((project) => project.categories.includes(category));

export const CATEGORIES_WITH_PROJECTS = CATEGORIES.filter(
  (category) => projectsIn(category).length > 0,
);

export const projectHref = (project: Project) => `/work/${project.slug}`;

export const projectsWithPage = () => PROJECTS.filter((project) => project.gallery);

export const findProject = (slug: string) => PROJECTS.find((project) => project.slug === slug);

export const nextProjectWithPage = (project: Project) => {
  const withPage = projectsWithPage();
  const index = withPage.indexOf(project);
  return withPage.length > 1 ? withPage[(index + 1) % withPage.length] : undefined;
};

const FEATURED_SLUGS = ["fixit", "haagen-dazs", "caliz-del-sol"] as const;

export const FEATURED_PROJECTS: readonly Project[] = FEATURED_SLUGS.flatMap((slug) =>
  PROJECTS.filter((project) => project.slug === slug),
);

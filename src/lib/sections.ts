import { CATEGORY_SHORT_LABELS, type Category, type Project, type ProjectImage, findProject } from "@/lib/projects";

export type SectionItem = { project: Project; image: ProjectImage };

export type Section = {
  slug: string;
  category: Category;
  title: string;
  intro: string;
  hero: ProjectImage;
  heroPosition: string;
  items: readonly SectionItem[];
};

type SectionSource = Omit<Section, "items"> & {
  items: readonly { slug: string; image: ProjectImage }[];
};

const DIR = "/work/sections";

const SOURCES: readonly SectionSource[] = [
  {
    slug: "branding",
    category: "Branding",
    title: "Branding",
    intro:
      "For me a brand starts with a character and a clear idea. From there I build the logo, the colors, the type and the pieces where people meet it, from a label to a billboard.",
    hero: { src: `${DIR}/branding-hero.jpg`, alt: "A Cáliz del Sol bottle on a set table with glasses, bread and cheese" },
    heroPosition: "object-[45%_50%] md:object-[50%_35%]",
    items: [
      { slug: "xicama", image: { src: `${DIR}/xicama-mural.jpg`, alt: "Xicama mural with the brand character and a bowl of jicama chips" } },
      { slug: "caliz-del-sol", image: { src: `${DIR}/caliz-bottles.jpg`, alt: "Two Cáliz del Sol bottles with the illustrated purple label" } },
      { slug: "fixit", image: { src: `${DIR}/fixit-red.jpg`, alt: "FixIt app screens on phones over a red background" } },
      { slug: "esse-studio", image: { src: `${DIR}/esse-blue.jpg`, alt: "The esse studio logo in lime green on blue" } },
      { slug: "ikea", image: { src: `${DIR}/ikea-posters.jpg`, alt: "Three IKEA posters at a street bus stop" } },
      { slug: "meditar", image: { src: `${DIR}/meditar-books.jpg`, alt: "Two Meditar books with dark red covers floating on grey" } },
    ],
  },
  {
    slug: "packaging",
    category: "Packaging",
    title: "Packaging",
    intro:
      "I design packaging to be picked up. Color, illustration and type work together so each product stands out on the shelf and still belongs to the same family.",
    hero: { src: `${DIR}/packaging-hero.jpg`, alt: "A hand holding a Xicama bag next to two more flavors on pink" },
    heroPosition: "object-[50%_50%] md:object-[50%_55%]",
    items: [
      { slug: "xicama", image: { src: `${DIR}/xicama-bags.jpg`, alt: "Xicama bags in three flavors piled together" } },
      { slug: "caliz-del-sol", image: { src: `${DIR}/caliz-still-life.jpg`, alt: "Three Cáliz del Sol bottles with grapes, cheese and flowers" } },
    ],
  },
  {
    slug: "ux-ui",
    category: "UX/UI",
    title: "UX/UI",
    intro:
      "I design apps that are simple to use and friendly to look at: clear screens, a consistent visual system and illustrated details that give each product its own personality.",
    hero: { src: `${DIR}/uxui-hero.jpg`, alt: "FixIt app screens and the yellow FixIt character on red" },
    heroPosition: "object-[42%_50%] md:object-[50%_50%]",
    items: [
      { slug: "fixit", image: { src: `${DIR}/fixit-green.jpg`, alt: "FixIt home and search screens over a green background" } },
      { slug: "bento-ya", image: { src: `${DIR}/bentoya-yellow.jpg`, alt: "Bento-Ya app on a tablet and phones floating over yellow" } },
    ],
  },
  {
    slug: "product-photo",
    category: "Product photography",
    title: "Product photo",
    intro:
      "I plan and shoot product sessions, choosing compositions, angles and color so the product is the protagonist and every image feels like the brand.",
    hero: { src: `${DIR}/product-hero.jpg`, alt: "Four Häagen-Dazs tubs arranged on a warm grey background" },
    heroPosition: "object-[65%_50%] md:object-[50%_85%]",
    items: [
      { slug: "activit", image: { src: `${DIR}/activit-limes.jpg`, alt: "An Activit can between lemon and lime halves on green" } },
      { slug: "haagen-dazs", image: { src: `${DIR}/haagen-dazs.jpg`, alt: "Three Häagen-Dazs tubs stacked in a studio shot" } },
    ],
  },
  {
    slug: "photography",
    category: "Photography",
    title: "Photography",
    intro:
      "Photography is how I look at people and places. I work in documentary, travel and staged series that tell a story through everyday moments.",
    hero: { src: `${DIR}/photography-hero.jpg`, alt: "Passengers looking out of the round windows of a boat cabin" },
    heroPosition: "object-[50%_50%] md:object-[50%_70%]",
    items: [
      { slug: "italy", image: { src: "/work/italy.jpg", alt: "Laundry hanging on a line below green shutters in Italy" } },
      { slug: "camino-de-santiago", image: { src: "/work/camino.jpg", alt: "Two walkers crossing a stream in the forest on the Camino de Santiago" } },
      { slug: "faking-a-photographer", image: { src: "/work/faking.jpg", alt: "A woman in a red skirt lying on the grass" } },
    ],
  },
];

const resolve = (source: SectionSource): Section => ({
  ...source,
  items: source.items.flatMap(({ slug, image }) => {
    const project = findProject(slug);
    return project ? [{ project, image }] : [];
  }),
});

export const SECTIONS: readonly Section[] = SOURCES.map(resolve);

export const findSection = (slug: string) => SECTIONS.find((section) => section.slug === slug);

export const sectionHref = (category: Category) => {
  const section = SECTIONS.find((item) => item.category === category);
  return section ? `/work/${section.slug}` : undefined;
};

export const sectionLabel = (section: Section) => CATEGORY_SHORT_LABELS[section.category] ?? section.category;

export const nextSection = (slug: string) => {
  const index = SECTIONS.findIndex((section) => section.slug === slug);
  return index === -1 ? undefined : SECTIONS[(index + 1) % SECTIONS.length];
};

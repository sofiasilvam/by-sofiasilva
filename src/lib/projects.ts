export const CATEGORIES = [
  "Branding",
  "Packaging",
  "Editorial design",
  "UX/UI",
  "Social media",
  "Product photography",
  "Photography",
] as const;

export type Category = (typeof CATEGORIES)[number];

export type ProjectImage = { src: string; alt: string };

export type GalleryItem = ProjectImage & { video?: string; portrait?: boolean };

export type Project = {
  slug: string;
  categories: readonly Category[];
  name: string;
  discipline: string;
  credit: "Personal project" | "Team project" | "Event campaign" | "Client project";
  client?: string;
  creativeDirection?: string;
  team?: readonly string[];
  image: ProjectImage;
  featuredImage?: ProjectImage;
  categoryImages?: Partial<Record<Category, ProjectImage>>;
  summary?: string;
  gallery?: readonly GalleryItem[];
  galleryLayout?: "landscape" | "portrait" | "series";
  editorialIntro?: { large: ProjectImage; small: ProjectImage };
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
    categories: ["Product photography", "Social media"],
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
    categoryImages: {
      Branding: { src: "/work/caliz-label.jpg", alt: "Blue Cáliz del Sol wine label with the logo and the sun character" },
      Packaging: { src: "/work/caliz-bottles.jpg", alt: "Three Cáliz del Sol wine bottles with pink, blue and purple labels" },
    },
  },
  {
    slug: "ikea",
    categories: ["Branding", "Social media"],
    name: "IKEA",
    discipline: "Rebranding",
    credit: "Personal project",
    image: { src: "/work/ikea-card.jpg", alt: "IKEA rebranding billboard with a bed and the new logo" },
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
    categories: ["Product photography"],
    name: "Activit",
    discipline: "Product photography",
    credit: "Personal project",
    image: { src: "/work/activit.jpg", alt: "Activit sparkling water can among lemons and limes" },
    galleryLayout: "portrait",
    gallery: [
      { src: "/work/activit/01.jpg", alt: "Three Activit cans floating over a coral pink background" },
      { src: "/work/activit/02.jpg", alt: "Activit can among fresh lemons and limes" },
      { src: "/work/activit/03.jpg", alt: "Activit cans on a pink pedestal" },
      { src: "/work/activit/04.jpg", alt: "Close-up of an Activit lemon and lime can" },
      { src: "/work/activit/05.jpg", alt: "Activit sparkling water pouring from a can" },
    ],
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
  {
    slug: "faking-a-photographer",
    categories: ["Photography"],
    name: "Faking a Photographer",
    discipline: "Staged documentary photography",
    credit: "Personal project",
    image: { src: "/work/faking.jpg", alt: "Woman in a red skirt lying on the grass by a river" },
    summary:
      "A staged documentary series that reinterprets the work of Magnum photographer Alessandra Sanguinetti. Natural light, rural settings and quiet, reflective poses, with muted greens and rustic reds. Flowers and natural textures carry the themes of growth and memory.",
    galleryLayout: "series",
    editorialIntro: {
      large: { src: "/work/faking/04.jpg", alt: "Woman sitting against a brick wall beside a dirt path" },
      small: { src: "/work/faking/05.jpg", alt: "Black and white portrait of a woman sitting by a window over tall grass" },
    },
    gallery: [
      { src: "/work/faking/01.jpg", alt: "Woman in a red skirt lying on the grass by a river" },
      { src: "/work/faking/02.jpg", alt: "Woman running across a field holding purple flowers" },
      { src: "/work/faking/03.jpg", alt: "Woman crouching among yellow flowering bushes" },
    ],
  },
  {
    slug: "camino-de-santiago",
    categories: ["Photography"],
    name: "Camino de Santiago",
    discipline: "Documentary photography",
    credit: "Personal project",
    image: { src: "/work/camino.jpg", alt: "Two pilgrims walking along a stream through a green forest" },
    galleryLayout: "series",
    gallery: [
      { src: "/work/camino/01.jpg", alt: "Two pilgrims unpacking in a hostel bedroom" },
      { src: "/work/camino/02.jpg", alt: "Pilgrims with backpacks crossing a forest stream" },
      { src: "/work/camino/03.jpg", alt: "Pilgrim with trekking poles stepping over stones in a stream" },
      { src: "/work/camino/04.jpg", alt: "Two pilgrims walking along a stream through a green forest" },
      { src: "/work/camino/05.jpg", alt: "Black and white photo of friends talking in a hostel living room" },
      { src: "/work/camino/06.jpg", alt: "Black and white photo of a woman cooking in a small kitchen" },
    ],
  },
  {
    slug: "italy",
    categories: ["Photography"],
    name: "Italy",
    discipline: "Travel photography",
    credit: "Personal project",
    image: { src: "/work/italy.jpg", alt: "Laundry drying on a line across a white wall with green shutters" },
    galleryLayout: "series",
    gallery: [
      { src: "/work/italy/01.jpg", alt: "Smiling woman in sunglasses at a window, shot with a fisheye lens", portrait: true },
      { src: "/work/italy/02.jpg", alt: "Laundry drying on a line across a white wall with green shutters" },
      { src: "/work/italy/03.jpg", alt: "Black and white photo of a man smoking on a bench outside a café" },
      { src: "/work/italy/04.jpg", alt: "Black and white photo of visitors in a gallery room" },
      { src: "/work/italy/05.jpg", alt: "Tourists under a stone arch looking out at Roman ruins", portrait: true },
    ],
  },
  {
    slug: "xicama",
    categories: ["Branding", "Packaging"],
    name: "Xicama",
    discipline: "Branding and packaging for jicama chips",
    credit: "Client project",
    client: "Xicama",
    summary: "Brand identity and packaging for Xicama, a new brand of jicama chips, under its tagline “¡Tu mejor snack!”. Three flavors, Sal y Limón, Salsas Negras and Adobadas, each with its own color and the same illustrated character.",
    image: { src: "/work/xicama.jpg", alt: "Three Xicama jicama chips bags in olive, red and pink over a blue background" },
    featuredImage: { src: "/work/xicama/06.jpg", alt: "Xicama mural on a street wall with the character, the logo and a bowl of chips" },
    categoryImages: {
      Packaging: { src: "/work/xicama/02.jpg", alt: "Pink Xicama Adobadas bag lying on a pile of chili jicama chips" },
    },
    gallery: [
      { src: "/work/xicama/01.jpg", alt: "Three Xicama jicama chips bags in olive, red and pink over a blue background" },
      { src: "/work/xicama/02.jpg", alt: "Pink Xicama Adobadas bag lying on a pile of chili jicama chips" },
      { src: "/work/xicama/03.jpg", alt: "Jicama chips in a steel bowl on a pink and burgundy striped cloth" },
      { src: "/work/xicama/04.jpg", alt: "Xicama brand board with the logo, stripes and the illustrated girl character" },
      { src: "/work/xicama/05.jpg", alt: "Sal y Limón, Salsas Negras and Adobadas bags over a white background" },
      { src: "/work/xicama/06.jpg", alt: "Xicama mural on a street wall with the character, the logo and a bowl of chips" },
      { src: "/work/xicama/07.jpg", alt: "Olive Xicama Sal y Limón bag over a white background" },
      { src: "/work/xicama/08.jpg", alt: "Olive Xicama Sal y Limón bag among golden jicama chips" },
    ],
  },
  {
    slug: "esse-studio",
    categories: ["Branding"],
    name: "esse studio",
    discipline: "Brand identity and brand book",
    credit: "Personal project",
    summary: "Brand identity for esse studio, a studio in Miami that makes a business's brand, website and ads with one mind. The isotype is an s that reads “ese”, and the name hides inside words like essence and presence.",
    image: { src: "/work/esse.jpg", alt: "Blue esse studio shopping bag with the lime green logo" },
    gallery: [
      { src: "/work/esse/01.jpg", alt: "Orange esse studio billboard reading look closer" },
      { src: "/work/esse/02.jpg", alt: "esse studio logo in black on white" },
      { src: "/work/esse/03.jpg", alt: "esse studio logo on red-orange, blue, lime, mauve, black and white backgrounds" },
      { src: "/work/esse/04.jpg", alt: "esse studio business card next to a large isotype" },
      { src: "/work/esse/05.jpg", alt: "Blue esse studio shopping bag with the lime green logo" },
      { src: "/work/esse/06.jpg", alt: "Pattern of esse studio isotypes in black, blue, lime and mauve" },
    ],
  },
];

export const projectsIn = (category: Category) =>
  PROJECTS.filter((project) => project.categories.includes(category));

const HIDDEN_CATEGORIES: readonly Category[] = ["Editorial design", "Social media"];

export const CATEGORIES_WITH_PROJECTS = CATEGORIES.filter(
  (category) => !HIDDEN_CATEGORIES.includes(category) && projectsIn(category).length > 0,
);

export const CATEGORY_SHORT_LABELS: Partial<Record<Category, string>> = {
  "Product photography": "Product photo",
};

export type CategoryFeature = { image: ProjectImage; href: string };

export const CATEGORY_FEATURES: Partial<Record<Category, CategoryFeature>> = {
  Branding: { image: { src: "/work/esse.jpg", alt: "Blue esse studio shopping bag with the lime green logo" }, href: "/work/esse-studio" },
  Packaging: { image: { src: "/work/xicama/08.jpg", alt: "Olive Xicama Sal y Limón bag among golden jicama chips" }, href: "/work/xicama" },
  "UX/UI": { image: { src: "/work/fixit/03.jpg", alt: "FixIt app screens on phones over a green background" }, href: "/work/fixit" },
  "Product photography": { image: { src: "/work/activit/01.jpg", alt: "Three Activit cans floating over a coral pink background" }, href: "/work/activit" },
  Photography: { image: { src: "/work/photography-cover.jpg", alt: "Passengers looking out of the round windows of a boat cabin" }, href: "/photography" },
};

export type CategoryCover = { image: ProjectImage; title: string; detail: string; href: string };

export const CATEGORY_COVERS: Partial<Record<Category, CategoryCover>> = {
  Photography: {
    image: { src: "/work/photography-cover.jpg", alt: "Passengers looking out of the round windows of a boat cabin" },
    title: "Personal photography",
    detail: "Los Cabos",
    href: "/photography",
  },
};

const CATEGORY_HIGHLIGHTS: Partial<Record<Category, readonly string[]>> = {
  Branding: ["xicama", "caliz-del-sol", "esse-studio"],
  "Social media": ["modare-swap-party", "ikea", "vnt-collab"],
  Photography: ["faking-a-photographer", "italy"],
};

export const projectsInByHighlight = (category: Category) => {
  const highlights = CATEGORY_HIGHLIGHTS[category] ?? [];
  const rank = (project: Project) => {
    const index = highlights.indexOf(project.slug);
    return index === -1 ? highlights.length : index;
  };
  return projectsIn(category).toSorted((a, b) => rank(a) - rank(b));
};

export const projectHref = (project: Project) => `/work/${project.slug}`;

export const projectsWithPage = () => PROJECTS.filter((project) => project.gallery);

export const findProject = (slug: string) => PROJECTS.find((project) => project.slug === slug);

export const nextProjectWithPage = (project: Project) => {
  const withPage = projectsWithPage();
  const index = withPage.indexOf(project);
  return withPage.length > 1 ? withPage[(index + 1) % withPage.length] : undefined;
};

const FEATURED_SLUGS = ["xicama", "activit", "fixit", "haagen-dazs"] as const;

export const FEATURED_PROJECTS: readonly Project[] = FEATURED_SLUGS.flatMap((slug) =>
  PROJECTS.filter((project) => project.slug === slug),
);

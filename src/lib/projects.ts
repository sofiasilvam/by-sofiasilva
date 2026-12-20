export type Project = {
  slug: string;
  name: string;
  discipline: string;
  academic: boolean;
  image: { src: string; alt: string };
};

export const PROJECTS: readonly Project[] = [
  {
    slug: "fixit",
    name: "FixIt",
    discipline: "UX/UI, app and landing page",
    academic: false,
    image: { src: "/work/fixit.jpg", alt: "FixIt app screens on phones over a red background" },
  },
  {
    slug: "haagen-dazs",
    name: "Häagen-Dazs",
    discipline: "Product photography",
    academic: true,
    image: { src: "/work/haagen-dazs.jpg", alt: "Four Häagen-Dazs tubs stacked in a studio shot" },
  },
  {
    slug: "caliz-del-sol",
    name: "Cáliz del Sol",
    discipline: "Wine label and identity",
    academic: false,
    image: { src: "/work/caliz.jpg", alt: "Cáliz del Sol wine bottle on a set table" },
  },
  {
    slug: "ikea",
    name: "IKEA",
    discipline: "Rebranding",
    academic: true,
    image: { src: "/work/ikea.jpg", alt: "IKEA rebranding billboard reading Simply a bed" },
  },
  {
    slug: "vnt-collab",
    name: "VNT Collab",
    discipline: "3D campaign for social media",
    academic: true,
    image: { src: "/work/vnt.jpg", alt: "3D render of a breakfast scene with VNT branded cup" },
  },
];

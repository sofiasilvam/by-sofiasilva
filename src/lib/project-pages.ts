import { type Project, findProject } from "@/lib/projects";
import { SECTIONS, type Section } from "@/lib/sections";

export type PageImage = { src: string; alt: string; half?: boolean; tall?: boolean };

type PageSource = { slug: string; summary?: string; gallery: readonly PageImage[] };

const half = (src: string, alt: string): PageImage => ({ src, alt, half: true });
const tall = (src: string, alt: string): PageImage => ({ src, alt, half: true, tall: true });
const full = (src: string, alt: string): PageImage => ({ src, alt });

const SOURCES: readonly PageSource[] = [
  {
    slug: "xicama",
    gallery: [
      full("/work/xicama/06.jpg", "Xicama mural on a street wall with the character, the logo and a bowl of chips"),
      tall("/work/xicama/02.jpg", "Pink Xicama Adobadas bag lying on a pile of chili jicama chips"),
      tall("/work/xicama/08.jpg", "Olive Xicama Sal y Limón bag among golden jicama chips"),
      full("/work/xicama/09.jpg", "A hand holding a Xicama bag next to two more flavors on pink"),
      tall("/work/xicama/03.jpg", "Jicama chips in a steel bowl on a pink and burgundy striped cloth"),
      tall("/work/xicama/07.jpg", "Olive Xicama Sal y Limón bag over a white background"),
      full("/work/xicama/10.jpg", "Xicama bags in three flavors piled together"),
      full("/work/xicama/01.jpg", "Three Xicama jicama chips bags in olive, red and pink over a blue background"),
      full("/work/xicama/04.jpg", "Xicama brand board with the logo, stripes and the illustrated girl character"),
    ],
  },
  {
    slug: "caliz-del-sol",
    summary:
      "Name, label and identity for Cáliz del Sol, a bright, cheerful wine made with Moscatel de Alejandría grapes in La Mata Natural Park, Alicante. “Cáliz” is the cup where we celebrate and share, “Sol” is the warmth of Valencia, and a humanized sun on the label invites people to enjoy it without pretense.",
    gallery: [
      full("/work/caliz/01.jpg", "A Cáliz del Sol bottle on a set table with glasses, bread and cheese"),
      half("/work/caliz/02.jpg", "Three Cáliz del Sol bottles with pink, blue and purple labels"),
      half("/work/caliz/03.jpg", "Two Cáliz del Sol bottles with the purple and blue labels"),
      full("/work/caliz/04.jpg", "Hands holding a Cáliz del Sol bottle with the pink label"),
      full("/work/caliz/08.jpg", "Two Cáliz del Sol bottles with the illustrated purple label"),
      full("/work/caliz/07.jpg", "Three Cáliz del Sol bottles with grapes, cheese and flowers"),
    ],
  },
  {
    slug: "fixit",
    gallery: [
      full("/work/fixit/09.jpg", "FixIt app screens and the yellow FixIt character on red"),
      half("/work/fixit/01.jpg", "FixIt app screens on phones over a red background"),
      half("/work/fixit/02.jpg", "Three FixIt screens on phones over a blue background"),
      full("/work/fixit/04.jpg", "FixIt landing page on a laptop, tablet and phone"),
      half("/work/fixit/03.jpg", "FixIt home and search screens over a green background"),
      half("/work/fixit/05.jpg", "FixIt Independent Living and Community screens over yellow"),
      full("/work/fixit/07.jpg", "FixIt landing page sections on a laptop over red"),
      half("/work/fixit/06.jpg", "FixIt landing page on tablets over a navy background"),
      half("/work/fixit/08.jpg", "FixIt splash and Cleaning Basics screens on phones"),
    ],
  },
  {
    slug: "esse-studio",
    gallery: [
      full("/work/esse/01.jpg", "Orange esse studio billboard reading look closer"),
      half("/work/esse/02.jpg", "esse studio logo in black on white"),
      half("/work/esse/03.jpg", "esse studio logo on red-orange, blue, lime, mauve, black and white backgrounds"),
      full("/work/esse/04.jpg", "esse studio business card next to a large isotype"),
      half("/work/esse/05.jpg", "Blue esse studio shopping bag with the lime green logo"),
      half("/work/esse/06.jpg", "Pattern of esse studio isotypes in black, blue, lime and mauve"),
    ],
  },
  {
    slug: "ikea",
    summary:
      "A rebranding that updates IKEA’s visual identity while keeping what has defined the brand from the start: simplicity, functionality and accessibility. The proposal modernizes its visual language and strengthens its approachable, modular character across print, digital, merchandise, packaging and stores.",
    gallery: [
      full("/work/ikea/01.jpg", "Three IKEA posters at a street bus stop"),
      half("/work/ikea/02.jpg", "IKEA stationery with letterhead, envelope and cards on yellow"),
      half("/work/ikea/03.jpg", "IKEA catalogues open on a yellow background"),
      full("/work/ikea/04.jpg", "IKEA billboard reading Simply a bed"),
      half("/work/ikea/05.jpg", "IKEA website on a laptop over blue"),
      half("/work/ikea/06.jpg", "IKEA app on a phone next to a printed brochure"),
      full("/work/ikea/07.jpg", "IKEA posters along a construction hoarding"),
      half("/work/ikea/08.jpg", "IKEA keychains in yellow, blue and black"),
      half("/work/ikea/09.jpg", "Two white IKEA t-shirts on blue"),
      full("/work/ikea/10.jpg", "IKEA store facade with the new logo"),
      full("/work/ikea/11.jpg", "IKEA cardboard box with the pattern tape on yellow"),
    ],
  },
  {
    slug: "meditar",
    summary:
      "Editorial design for a collection of three books meant to invite reflection. A shared visual concept ties the covers together while each title keeps its own identity, and a die-cut turns the cover into the first contact between book and reader. It covers the three covers, the layout of a first chapter, format and finishes, and promotional pieces.",
    gallery: [
      full("/work/meditar/01.jpg", "Two Meditar books with dark red covers floating on grey"),
      half("/work/meditar/02.jpg", "Meditar books with the red and green covers floating"),
      half("/work/meditar/03.jpg", "Meditar books with the green and cream covers floating"),
      full("/work/meditar/04.jpg", "The three Meditar covers side by side"),
      half("/work/meditar/05.jpg", "Title page of La liberación del alma"),
      half("/work/meditar/06.jpg", "An open Meditar book showing the first chapter"),
      full("/work/meditar/07.jpg", "Meditar shopping bags in red, green and cream"),
      half("/work/meditar/08.jpg", "Back covers of the three Meditar books"),
      half("/work/meditar/09.jpg", "Meditar promotional leaflet"),
      full("/work/meditar/10.jpg", "Meditar social media posts shown in a library"),
    ],
  },
  {
    slug: "bento-ya",
    summary:
      "Bento-Ya is an app to order, pay for and pick up bento boxes from a shop on Calle Colombia without waiting in line, all from your phone. Because eating well shouldn’t take your time away.",
    gallery: [
      full("/work/bento-ya/01.jpg", "Bento-Ya app on a tablet and a phone over red"),
      half("/work/bento-ya/02.jpg", "Bento-Ya menu on a tablet and a phone"),
      half("/work/bento-ya/03.jpg", "Two Bento-Ya screens on phones over blue"),
      full("/work/bento-ya/04.jpg", "Bento-Ya order screens on a tablet, laptop and phone over yellow"),
      half("/work/bento-ya/05.jpg", "A hand choosing a bento on the Bento-Ya tablet app"),
      half("/work/bento-ya/06.jpg", "Four Bento-Ya screens from menu to finished order"),
      full("/work/bento-ya/07.jpg", "Bento-Ya screens on phones laid out at an angle"),
      full("/work/sections/bentoya-yellow.jpg", "Bento-Ya app on a tablet and phones floating over yellow"),
    ],
  },
  {
    slug: "activit",
    summary:
      "Product photography for the sparkling water brand Activit. I planned, shot and edited the session, using lighting, composition and color to present the can in an appealing way, then used the photos to design promotional posters and advertising mockups.",
    gallery: [
      full("/work/activit/10.jpg", "An Activit lemon and lime can lying on a pink background"),
      tall("/work/activit/11.jpg", "An Activit can tilted over an orange, a lemon and a lime on pink"),
      tall("/work/activit/12.jpg", "An Activit can standing in soft grey light"),
      tall("/work/activit/01.jpg", "Three Activit cans floating over a coral pink background"),
      tall("/work/activit/07.jpg", "Activit cans floating over magenta"),
      tall("/work/activit/08.jpg", "Three Activit cans with water drops on lilac"),
      tall("/work/activit/09.jpg", "An Activit can on a bed of lemons and limes"),
      tall("/work/activit/13.jpg", "Two Activit cans with orange slices and a juice splash"),
      tall("/work/activit/14.jpg", "An Activit can resting on ice"),
      tall("/work/activit/03.jpg", "Activit cans on a pink pedestal"),
      tall("/work/activit/04.jpg", "Close-up of an Activit lemon and lime can"),
      tall("/work/activit/02.jpg", "Activit can among fresh lemons and limes"),
      tall("/work/activit/05.jpg", "Activit sparkling water pouring from a can"),
      full("/work/activit/06.jpg", "An Activit lemon and lime can lying on its side"),
      full("/work/activit/15.jpg", "Activit billboard reading Your better option on a concrete wall"),
      half("/work/activit/16.jpg", "Three phones showing Activit social media posts on green"),
      half("/work/activit/17.jpg", "Two phones showing Activit posts on yellow"),
      full("/work/activit/18.jpg", "Activit Fresh Burst billboard on a tiled wall"),
      full("/work/activit/19.jpg", "A row of Activit posters on a street wall"),
    ],
  },
  {
    slug: "haagen-dazs",
    summary:
      "Product photography for Häagen-Dazs. I planned and shot the session, exploring compositions and camera angles to highlight the packaging with warm tones, playful arrangements and close-up details, and used the images for social media posts and a website concept.",
    gallery: [
      full("/work/haagen-dazs/01.jpg", "Four Häagen-Dazs tubs arranged on a warm grey background"),
      full("/work/haagen-dazs.jpg", "Three Häagen-Dazs tubs stacked in a studio shot"),
      full("/work/haagen-dazs/02.jpg", "Close-up of the Vanilla Caramel Brownie tub"),
    ],
  },
  {
    slug: "italy",
    gallery: [
      full("/work/italy/02.jpg", "Laundry drying on a line across a white wall with green shutters"),
      tall("/work/italy/01.jpg", "Smiling woman in sunglasses at a window, shot with a fisheye lens"),
      tall("/work/italy/05.jpg", "Tourists under a stone arch looking out at Roman ruins"),
      full("/work/italy/03.jpg", "Black and white photo of a man smoking on a bench outside a café"),
      full("/work/italy/04.jpg", "Black and white photo of visitors in a gallery room"),
    ],
  },
  {
    slug: "camino-de-santiago",
    gallery: [
      full("/work/camino/04.jpg", "Two pilgrims walking along a stream through a green forest"),
      half("/work/camino/02.jpg", "Pilgrims with backpacks crossing a forest stream"),
      half("/work/camino/03.jpg", "Pilgrim with trekking poles stepping over stones in a stream"),
      full("/work/camino/01.jpg", "Two pilgrims unpacking in a hostel bedroom"),
      half("/work/camino/05.jpg", "Black and white photo of friends talking in a hostel living room"),
      half("/work/camino/06.jpg", "Black and white photo of a woman cooking in a small kitchen"),
    ],
  },
  {
    slug: "faking-a-photographer",
    gallery: [
      full("/work/faking/01.jpg", "Woman in a red skirt lying on the grass by a river"),
      half("/work/faking/02.jpg", "Woman running across a field holding purple flowers"),
      half("/work/faking/03.jpg", "Woman crouching among yellow flowering bushes"),
      full("/work/faking/05.jpg", "Black and white portrait of a woman sitting by a window over tall grass"),
      half("/work/faking/04.jpg", "Woman sitting against a brick wall beside a dirt path"),
    ],
  },
];

export type ProjectPage = {
  project: Project;
  summary?: string;
  gallery: readonly PageImage[];
  section?: Section;
};

const sectionOf = (slug: string) =>
  SECTIONS.find((section) => section.items.some((item) => item.project.slug === slug));

const ORDER = [...new Set(SECTIONS.flatMap((section) => section.items.map((item) => item.project.slug)))];

export const PROJECT_PAGES: readonly ProjectPage[] = SOURCES.flatMap((source) => {
  const project = findProject(source.slug);
  if (!project) return [];
  return [{ project, summary: source.summary ?? project.summary, gallery: source.gallery, section: sectionOf(source.slug) }];
}).toSorted((a, b) => ORDER.indexOf(a.project.slug) - ORDER.indexOf(b.project.slug));

export const findProjectPage = (slug: string) => PROJECT_PAGES.find((page) => page.project.slug === slug);

export const projectPageHref = (slug: string) =>
  PROJECT_PAGES.some((page) => page.project.slug === slug) ? `/project/${slug}` : undefined;

export const nextProjectPage = (slug: string) => {
  const index = PROJECT_PAGES.findIndex((page) => page.project.slug === slug);
  return PROJECT_PAGES[(index + 1) % PROJECT_PAGES.length];
};

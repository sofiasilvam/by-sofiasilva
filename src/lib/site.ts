export const WHATSAPP_NUMBER = "525626358227";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export const WHATSAPP_DISPLAY = "+52 56 2635 8227";
export const EMAIL = "isofiasilvamejia@gmail.com";
export const PRIMARY_CTA_LABEL = "Contact";
export const ADOBE_FONTS_KIT_URL = "https://use.typekit.net/cka5svm.css";

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/#work" },
  { label: "About Me", href: "/about" },
] as const;

export const INTRO =
  "I'm Sofia Silva, a graphic designer working in branding, packaging, UX/UI and photography. I build visual identities and the pieces that carry them, from logos and packaging to apps and photo series. Here you'll find a selection of that work, shown as final pieces.";

export const SOCIAL_LINKS: readonly { label: string; href?: string }[] = [
  { label: "Instagram" },
  { label: "LinkedIn" },
];

export const WORDMARK = { lead: "by", open: "(", name: "sofiasilva", close: ")" } as const;
export const WORDMARK_TEXT = `${WORDMARK.lead}${WORDMARK.open}${WORDMARK.name}${WORDMARK.close}`;

export const FEATURED_PROJECTS_ID = "featured-projects";
export const GREETING_ID = "greeting";

export const GREETING_LINES = ["Hi, I’m Sofia", "and I’m a", "graphic designer"] as const;

export const GREETING_ITALIC_WORDS: readonly string[] = ["Sofia", "designer"];

export const GREETING_LINK = { href: "/about", label: "About Me" } as const;

export const WORK_TITLE = {
  lead: "Ideas I turn into",
  words: ["brands.", "packaging.", "apps.", "product shots.", "stories."],
} as const;

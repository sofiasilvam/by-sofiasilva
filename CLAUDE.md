@AGENTS.md

# by.sofiasilva

Personal portfolio of Sofia Silva, graphic designer (branding, web, UX/UI). Site copy is in English. Talk to Sofia in Spanish.

## Positioning

- Visitor: brands looking for a visual identity.
- One action: write to Sofia on WhatsApp. The primary CTA label is "Contact" everywhere and opens WhatsApp.
- Proof: projects from her PDF portfolio and dossiers. Every project so far was made at university, but Sofia does not want to highlight that she is a student: cards say "Personal project", which keeps it clear none were client commissions. Names on the dossiers (Juan Carlos Gauli, Lara Marín, Maria Gargoles) are teachers, not co-authors.

## Design tokens

All values live in `src/app/globals.css` (`@theme`). Do not add ad-hoc colors, sizes, radii or easings in components.

- Color: white paper, black ink, `#5c5c5c` muted text, black at 9% for lines. No accent color: the projects bring the color.
- Type: Minion Pro (serif) only for the wordmark and whole standalone lines. Neue Haas Grotesk Text for everything else. Both come from Adobe Fonts kit `cka5svm` (domains: localhost, 127.0.0.1, *.vercel.app). Add the production domain to the kit before launch.
- Radius: 4px controls, 8px cards, 16px panels, 0 for project images.

## Decisions log

| Date | Decision | Reason |
| --- | --- | --- |
| 2026-12-20 | Black and white only, no palette | Sofia's projects are already very colorful. |
| 2026-12-20 | Wordmark `by.sofiasilva` in Minion Pro, "by" in italic | Sofia's own logo. |
| 2026-12-20 | Hand-drawn display face from the PDF is not used on the site | Two typefaces maximum: Minion Pro plus a sans. |
| 2026-12-20 | Site in English | Sofia's choice. |
| 2026-12-20 | Hero: giant wordmark, one line of copy, project strip below | Ideas from iamrossmason.com (numbered project row, giant name) and Sofia's extra references (work visible in the first viewport). |
| 2026-12-20 | No Contact button inside the hero body | The header Contact button is already in the first viewport; two identical buttons side by side looked redundant. |
| 2026-12-20 | Data Evolution: only the social media pieces | Sofia's choice. |
| 2026-12-20 | Work section: giant stacked category list in Minion Pro, active category in black, its projects around it | Sofia's request and her reference (RSF Specials). Categories: Branding, Packaging, Editorial design, UX/UI, Social media, Photography. |
| 2026-12-20 | "Photography" instead of "Product photography" as category | Sofia's choice. |
| 2026-12-20 | Categories without projects are hidden | Never show an empty slot; Editorial design has no project yet. |
| 2026-12-20 | Added Meditar, Yorokobu and Activit; FixIt marked academic (UDIT 2025) | New dossiers from Sofia. |
| 2026-12-20 | Hero project row scrolls sideways on every screen size | With more than five projects a fixed five-column grid no longer fits. |
| 2026-12-20 | "Personal project" label instead of "Academic project" | Sofia does not want to highlight that she is a student. |
| 2026-12-20 | Added Bento-Ya (UX/UI) labeled "Team project" | It was a group project; the label avoids claiming it as solo work. |
| 2026-12-20 | Bento-Ya project page credits Arianna Vitolo, Dana Cruz and Lucia Fernandez as the team | Sofia's choice. |
| 2026-12-20 | Project pages show final artwork and mockups only, no process or moodboards | Sofia's choice. |
| 2026-12-20 | Project page: name in Minion Pro, short summary from her dossier, gallery alternating one full-width and two half-width images | Keeps the focus on the work. Only projects with a gallery get a page and a link. |
| 2026-12-20 | Shared contact block (Contact button, WhatsApp, email) at the end of every page | Every page has its own contact block. |
| 2026-12-20 | Added ModaRE Swap Party (Social media), a real event campaign: labeled "Event campaign", with "For: ModaRE" and "Creative direction: @nazaamora" credits (not tied to Universidad Europea, per Sofia) | Sofia's text says the visual design was hers and credits @nazaamora as creative mind. |
| 2026-12-20 | Animated posts play as muted looping videos; paused when the system asks for reduced motion | Social media pieces were delivered as motion. |
| 2026-12-21 | Hero rebuilt like iamrossmason.com: "Featured projects" row (FixIt, Häagen-Dazs, Cáliz del Sol with the three-bottle mockup), giant wordmark at the bottom | Sofia's request with a screenshot of the reference. Replaces the full scrolling project row in the hero. |
| 2026-12-21 | "Graphic designer. Branding, web and UX/UI." removed from the hero; it goes in the About section | Sofia's choice. The wordmark is now the hero's h1. |
| 2026-12-21 | Work section rebuilt after Sofia's reference (Gray( )Tone poster): "Work" and the category list in the top corners, a big centered serif line "Category( image )Project", the category's projects listed below, discipline and credit in the bottom corners | Sofia's request. Replaces the giant stacked category list with cards around it. |
| 2026-12-21 | Added three Photography projects: Faking a Photographer (staged documentary, field series), Camino de Santiago (documentary) and Italy (travel). Photo pages use a "series" gallery: one photo per row, vertical photos at half width | Sofia's photos and her "Faking a photographer" PDF. |
| 2026-12-21 | Photography has a cover: the horizontal boat-window photo shows in the Work line until a project is hovered | Sofia's choice. |
| 2026-12-21 | Added Xicama (Branding, Packaging): jicama chips brand, gallery of packaging mockups, product shots and brand board | Sofia's latest project. A real client: labeled "Client project", "For: Xicama", tagline from Sofia. |
| 2026-12-21 | "Product photography" category split from "Photography": Häagen-Dazs and Activit go there; Photography keeps the series (Faking a Photographer, Camino de Santiago, Italy) | Sofia's choice. Brands looking for product shots find them directly. |
| 2026-12-21 | Work section back to the giant stacked category list (RSF Specials pattern), replacing the "Category( image )Project" line. Up to eight project slots around the list on wide screens; the Photography cover takes the first slot | Sofia's request with the RSF reference. |
| 2026-12-21 | Work shows at most 3 items around the category list (the Photography cover counts as one); a "See all {category} projects" link shows the rest. Highlights: Branding = Xicama, Cáliz del Sol, IKEA; Social media = ModaRE, IKEA, VNT Collab; Photography = cover, Faking a Photographer, Camino de Santiago | Sofia: "que no se vea tan lleno". |
| 2026-12-21 | Projects in both Branding and Packaging use a different image per category (Xicama: brand board in Branding, bags in Packaging; Cáliz del Sol: logo scene in Branding, three bottles in Packaging), same project page | Sofia's choice. |
| 2026-12-21 | Project counts next to the category names removed | Sofia's choice. |
| 2026-12-21 | Project numbers (01., 02.) removed from every card | Sofia's choice. |
| 2026-12-21 | Card images: Xicama shows the blue-background bags in Branding and the bag on chips in Packaging; Cáliz del Sol shows the blue label (full logo) in Branding; IKEA card cropped to the bed and logo on the billboard | Sofia's picks; no logo cut in a thumbnail. |
| 2026-12-21 | Photography cover caption "Personal photography, Los Cabos"; highlights Faking a Photographer and Italy (laundry photo); Camino de Santiago under "See all" | Sofia's choice. |
| 2026-12-21 | Editorial intro on Faking a Photographer (trial): data top left, title top right in two lines (name in Minion Pro, discipline in Neue Haas medium), large vertical photo left, small photo beside it, summary at the bottom next to the large photo. Intro photos leave the gallery so nothing repeats | Sofia's layout reference for inner pages. |
| 2026-12-21 | Photography has its own page (/photography) after Sofia's VERRO reference: big title top left, empty slot for a short text on the right (waiting for her copy), the Los Cabos boat photo full width, then the three series as cards linking to their pages. Work links there from the Photography cover and "See all Photography projects" | Sofia's request. |
| 2026-12-21 | Photography page: boat photo framed lower (2:1, focus at 80% height) so the tables show; Camino de Santiago cover is the wide forest photo | Sofia's choice. |
| 2026-12-21 | Photography page on phones: the Los Cabos photo is full-bleed and taller (4:5) so it reads as a header | Sofia's choice. |
| 2026-12-24 | Work on phones and tablets: "Work" title, categories as a small text list (active in black), projects in a two-column grid with alternating tall and square images; replaces the big serif list and the sideways row below 1280px. Desktop unchanged | Sofia felt the phone version looked cluttered; her reference. |
| 2026-12-24 | Work on phones and tablets: projects in a centered swipe carousel (one large vertical card in the middle, neighbors smaller, lower and cut at the edges), replacing the two-column grid. Title and small category list unchanged; no numbers or dates. Desktop unchanged | Sofia's reference. |
| 2026-12-24 | Work on phones and tablets: no "Work" title and no category list to tap. Each category is its own stretch of the normal page scroll, its name large in Minion Pro and pinned at the top while its projects show (up to 3 in a swipe carousel, "See all" below). Desktop unchanged | Sofia: more dynamic, less tapping, change category by scrolling. |
| 2026-12-26 | Added esse studio (Branding), "Personal project": brand identity from her brand book. Gallery: billboard, logo, logo on the palette, business cards, bag, isotype pattern (brand book captions and page numbers cropped out). Card image: the blue bag. Branding highlights become Xicama, Cáliz del Sol and esse studio; IKEA moves under "See all" | Sofia sent the brand book. |
| 2026-12-27 | Home rebuilt after Sofia's Figma: nav centered (Home, Work, About Me), Contact as a Night Bordeaux (#5e0b15, from her palette) pill; giant centered wordmark with a short intro below; full-bleed row of four featured projects (Xicama, Activit, FixIt, Häagen-Dazs); desktop "Works" list (Branding, Packaging, UX/UI, Product photo, Photography) with thin rules, active in bold black, one image on the right that changes per category and links to its project, "See all" opens the full category grid. Card captions, nav and Contact in Minion Pro | Sofia's design. Replaces the black-only CTA and the 3 cards around the list. |
| 2026-12-27 | Editorial design and Social media hidden from the site (projects and pages kept) | Sofia's choice. |
| 2026-12-27 | Activit gets a page with Sofia's five new photos | Needed so the Product photo image leads somewhere. |
| 2026-12-27 | Intro speaks in general (no project names). Xicama: mural photo in the featured row, olive Sal y Limón bag among chips for Packaging in Works; mural and both olive bag photos added to the Xicama gallery | Sofia: "no hables de trabajos en especifico"; her new photos. |
| 2026-12-27 | Desktop home as two screens, measured against her Figma (1728 px frame): hero (nav, wordmark at 72% width, intro, featured row with captions) fits the first screen down to 1280x720; Works fills the next screen (list at 5.1vw, image 30vw at 4:5). Sizes scale with the viewport. Xicama discipline "Branding and packaging", FixIt "UX/UI app" as in her design | Sofia: hero first, Works when you scroll, then section by section. |
| 2026-12-27 | About Me page (/about) from her Figma: full-width photo with "about me" in white Minion italic, her two paragraphs, then Education, Experience, Skills, Languages, Interests, Software on a three-column grid. Copy is hers word for word; "Softwares" corrected to "Software"; the three Experience tasks all shown as bullets | Sofia's design and photo. |
| 2026-12-27 | Site reset to her Figma frames only: hero, Works and About Me. Project pages, Photography page, "See all", the contact block and the old phone recorrido removed (recoverable from git history). Cards and the Works image open nothing yet; Contact shows as in the frame with no destination; the nav (Home, Work, About Me) works on every size | Sofia: everything not from her frames stays blank until she sends each section. |
| 2026-12-27 | Desktop layout starts at 640 px (md breakpoint moved to 40rem) so Works, hero and About Me keep the computer design in narrow windows and app panels, scaling with the width; the phone layout is only for phones. "See all {category} projects" back under the Works image, without a destination for now | Sofia saw the phone version on her computer in a narrow panel; her screenshot of Works. |
| 2026-12-27 | Works: hovering (or focusing) a category makes it bold and swaps the image; the last one stays when the mouse leaves. Clicking a category will open its section (design pending from Sofia, no destination yet). "See all" removed from every category. On phones, tapping a category swaps the image | Sofia's explanation with the five states of her Figma. |
| 2026-12-27 | "See all {category} projects" back under the Works image (same destination as clicking the category, none yet). Hover waits a moment and ignores the categories the mouse crosses on its way to the image or link, so the chosen category doesn't change on the way | Sofia: since the last category stays, "See all" can be clicked. |
| 2026-12-27 | Works sections from her Figma (/work/branding, packaging, ux-ui, product-photo, photography): top bar as in About Me, full-width 3:2 hero darkened (black at 45%), white back arrow to Works, big white italic title (lowercase except UX/UI), short first-person text; then one full-width 3:2 photo per project in her order with name, discipline and credit below. Clicking a category, the Works image or "See all" opens its section; on phones the first tap on a category shows its image, the second opens it. Project photos open nothing yet | Sofia's layout and cover photos; IKEA, Bento-Ya, Meditar and Häagen-Dazs covers taken from her PDFs. |
| 2026-12-27 | About Me hero like the sections: darkened photo with "about me" and her two paragraphs over it on wide screens (below the photo under 1024 px); the six blocks follow | Sofia's new frame. |
| 2026-12-27 | Hero texts of the five sections are drafts written from her work, waiting for her corrections | Sofia wants them to say how she approaches each discipline. |
| 2026-12-27 | Project pages (/project/{slug}) for the twelve projects on her esse studio layout: back link to the section, name in Minion Pro on the left, summary with Discipline, Type, For and Team on the right, gallery of full-width photos and pairs, next project name (Xicama to Faking a Photographer, then back to Xicama), contact block at the end. Header Contact scrolls to the contact block on these pages; the block's Contact opens WhatsApp. Section photos and the four hero cards open the project page | Sofia approved the old layout for desktop and phone. Final pieces only, no repeated photos. Activit, Italy and Camino de Santiago have no summary yet |
| 2026-12-27 | Cáliz del Sol page: gift bags removed, her two-bottle photo in their place. Activit: summary from her PDF, PDF photos and mockups (billboards, phones, posters) added to the gallery | Sofia's request and her Activit PDF |
| 2026-12-27 | Activit gallery trimmed to Sofia's picks: coral floating cans, pink pedestal, close-up, cans on limes, pouring shot, can on its side, billboard, two phone mockups, Fresh Burst billboard. Removed the PDF studio shots, the splash and ice shots, the lilac, magenta and lemons photos, and the posters row | Sofia marked each one to delete |
| 2026-12-27 | Project pages: "Next project" label above the next name. Section pages end with `Go to "{next section}" →` (Branding, Packaging, UX/UI, Product photo, Photography, then back to Branding). Footer on every page in Night Bordeaux: wordmark and email, Menu (Home, Work, About Me), Work (the five sections), Instagram and LinkedIn icons (no links until Sofia sends them), © 2026 Sofia Silva | Sofia's request and her footer reference |
| 2026-12-27 | Meditar: social media posts in the library removed from the gallery | Sofia marked it to delete |
| 2026-12-27 | Bento-Ya yellow cover: cream strip on the left filled with the yellow background | Sofia asked for the yellow to cover the empty space |
| 2026-12-27 | White contact block removed from project pages; the red footer is the only one. Footer gets the WhatsApp link under the email and is the target of the header Contact on project pages | Sofia: "elimina el doble footer, solo deja el rojo". WhatsApp is the site's one action, so it stays in the footer |
| 2026-12-27 | Section titles capitalized everywhere: Branding, Packaging, UX/UI, Product photo, Photography (hero title, back link on project pages) | Sofia's choice; replaces the lowercase titles |
| 2026-12-27 | Häagen-Dazs gallery completed from her Professional Project PDF: floating cup, tilted box, box shot, "Cöme get us" billboard, stories, Instagram post, website on a laptop | Sofia: the intro mentions pieces that were missing |
| 2026-12-27 | Home section label "Works" renamed "Work" | Sofia: "se dice work" |
| 2026-12-27 | Entry screen: white screen with `by.ss` centered in Minion Pro, the missing letters type in until it reads `by.sofiasilva`, then it fades into the home (about 2.5 s). Shown once per visit (session), on whichever page the visitor lands; skipped with reduced motion | Sofia's request with her two frames. Her request overrides the rule that the first screen never waits for an animation |
| 2026-12-27 | Entry screen shows on every full page load (first visit and refresh), never on navigation inside the site | Sofia: only when you enter, and again only after a refresh |

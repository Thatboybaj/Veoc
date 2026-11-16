# Veoc Tech — Website Close-Out Tasks

What is left before the site is fully Veoc Tech's own. Each item says what is needed and where it goes. Copy lives in `data/*.ts`; searching those files for `PLACEHOLDER` finds most of these.

## 1. Needed from Veoc Tech

### Links
- [ ] **Booking link** (Calendly, Cal.com or similar). Every "Book an Audit", "Get started" and "Start with an Audit" button currently goes to the contact page. If a booking link is preferred, set it in `data/site.ts` (`cta`), `data/home.ts` (`hero.cta`, `capabilities.cta`, `process.cta`, `pricing.cta`) and `data/digital-brain.ts` (`purchaseHref`).
- [ ] **Social profiles**: X, LinkedIn, YouTube, Instagram. They currently point at each network's home page. `data/site.ts` → `footer.socials`. Remove any network Veoc Tech does not use.
- [ ] **Team card links**: the X and GitHub icons on the team hover cards. `data/home.ts` → `teamSocials`.
- [ ] **Map link** for the studio card on the contact page. `data/contact.ts` → `legacy.office.mapHref`.

### Contact details
- [ ] **Email address.** `hello@veoctech.com` is a guess. `data/contact.ts` (`contactHero.email`, `legacy.cta`).
- [ ] **Phone number.** Currently `+00 000 000 0000`. `data/contact.ts` → `contactHero.phone`. Remove the line if no phone should be shown.
- [ ] **Studio address.** Currently "address to be confirmed". `data/contact.ts` → `legacy.office.address`.
- [ ] **Legal and privacy emails.** `legal@veoctech.com` and `privacy@veoctech.com` in `data/policies.ts` are guesses.

### Team
- [ ] **Names and photos for the three role cards**: AI Engineer, Technical Project Manager, Design Engineer. They show a role title and a 3D render for now. `data/home.ts` → `team`. Photos go in `public/media/team/`, portrait, at least 1000×1200.
- [ ] **A hover quote per person**, one or two sentences. The current ones describe the role.
- [ ] **Confirm Olayinka's hover quote.** It was written from the project brief, not supplied by him.
- [ ] **Four small faces on the "4 disciplines, one team" card** in the intro section. Renders for now. `data/home.ts` → `intro.agents.avatars`.
- [ ] **About page team photo**, very wide (about 2.8:1). Still the template's stock photo. `data/about.ts` → `story.image`.

### Video
- [ ] **Company / showreel video**, about two minutes. The play button on the home page currently opens a template clip. `data/home.ts` → `showreel.video`. Either an MP4 in `public/media/` or a YouTube link (the dialog would need a small change for an embed).
- [ ] **Hero card loop**, 4–6 seconds, 3:2, silent. The small "Website Audit" card in the hero plays a template clip. `data/home.ts` → `hero.product.video`.
- [ ] **Audit walkthrough clip** for the Website Audit page mock. Currently a 7.6 MB stock clip of a person on a call. `data/digital-brain.ts` → `command.mock.video`.

### Pricing
- [ ] **Real prices.** All eight figures (four tiers × one-off and retainer) are illustrative. `data/home.ts` → `pricing.plans`.
- [ ] **Confirm tier names and what each includes**: Audit, Optimize, Product, Partner.

### Proof
- [ ] **Client testimonials**, with permission. The "Experiences" carousel shows composite problem statements and says so. `data/home.ts` → `experiences`.
- [ ] **Real case studies.** The five Work pages describe engagement types with anonymised clients and scope figures, not results. `data/projects.ts`.
- [ ] **Client logos**, if they can be shown. The hero currently scrolls a list of services instead.
- [ ] **Real numbers** for the stat cards on the home, About and Audit pages. They currently count ways of working (4 disciplines, 3 levers, 2 engagement models).

### Copy to confirm
- [ ] **Founder's vision statement** on the home page (`data/home.ts` → `vision`).
- [ ] **Company story** on the About page (`data/about.ts` → `story.paragraphs`). Written from the brief; the founding details are not Veoc Tech's own words.
- [ ] **FAQ answers** (`data/home.ts` → `faq`).
- [ ] **Six articles** (`data/articles.ts`). Author bylines are disciplines; replace with real authors if preferred.
- [ ] **Terms & Conditions and Privacy Policy.** Still the template's legal text with the company name swapped in. They need a proper legal review before launch.

## 2. Imagery still to replace

Done in the dark 3D-render style: home hero, hero card backdrop, capability art (×3), process art, showreel poster, team role cards, footer. Olayinka's two photos are in.

Still the template's:
- [ ] Website Audit page: hero background, workspace background, two card backgrounds, and the stock portraits inside the dashboard mock.
- [ ] About page: team photo. Contact page: hero image and studio card.
- [ ] Work: index hero, five covers and their galleries (36 images).
- [ ] Insights: index hero and six article covers.
- [ ] Stack section on the home page: four third-party AI product icons. Confirm they can be shown, or replace with neutral icons.

`IMAGERY.md` has the style prompt and the shape each slot needs.

## 3. For whoever puts it on the domain

- [ ] **Hosting.** This is a Next.js app (App Router). It needs Node hosting such as Vercel or Netlify, or any server that can run `npm run build` and `npm start`. It is not a folder of static HTML.
- [ ] **Install and run:** `npm install`, then `npm run build` and `npm start`. Node 20 or newer.
- [ ] **Set the site URL.** Add `metadataBase: new URL("https://<domain>")` to `metadata` in `app/layout.tsx` so share previews resolve.
- [ ] **Contact form.** It shows a success message but sends nothing. Connect it to an email service or form backend. `components/sections/contact/ContactForm.tsx`.
- [ ] **Newsletter form** in the footer. Same: not connected. `components/Footer.tsx`.
- [ ] **Analytics and Search Console**, plus a sitemap and `robots.txt` (neither exists yet).
- [ ] **Share image.** No Open Graph image is set.
- [ ] **Compress media.** `public/media/` is about 40 MB, mostly unused template files and the 7.6 MB stock video. Delete what is no longer referenced once images are final.
- [ ] **Licence.** The layout is the "Spartan AI Agency" Framer template (Delani.pro, via Craftwork), rebuilt in code under Veoc Tech's licence. It must not be redistributed or resold as a template.

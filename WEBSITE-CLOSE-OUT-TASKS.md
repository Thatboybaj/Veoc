# Veoc Tech Website Close-Out Tasks

Handover as of 22 November 2026. The site builds and runs, but it should not go live until the items under "Must do before launch" are done.

## 1. Run and deploy

This is a Next.js app, not a folder of static HTML. It needs Node 20.9 or newer and a host such as Vercel, Netlify or a Node server.

```
npm ci
npm run build
npm start
```

- [ ] **Set the live domain.** Add the environment variable `NEXT_PUBLIC_SITE_URL=https://<domain>` before building. Without it, canonical links, the sitemap, share previews and `llms.txt` all point to `veoctech.com`, which is only an assumed domain.
- [ ] **Connect the contact form.** It shows a success message but sends nothing. `components/sections/contact/ContactForm.tsx`.
- [ ] **Connect the newsletter form.** Same issue. `components/Footer.tsx`.
- [ ] **Add analytics and Search Console**, then submit `/sitemap.xml`.

## 2. Must do before launch

### Contact and links
- [ ] **Email.** `hello@veoctech.com` is a guess. `data/contact.ts`.
- [ ] **Phone.** Currently `+00 000 000 0000`. `data/contact.ts`. Remove it if no phone should show.
- [ ] **Studio address and map link.** `data/contact.ts`.
- [ ] **Legal and privacy emails.** Both are guesses. `data/policies.ts`.
- [ ] **Social profiles.** They point to each network's home page. `data/site.ts`, `footer.socials`.
- [ ] **Team card links.** `data/home.ts`, `teamSocials`.
- [ ] **Booking link**, if preferred over the contact page. `data/site.ts` (`cta`), `data/home.ts` and `data/digital-brain.ts` (`purchaseHref`).

### Pricing and legal
- [ ] **Real prices.** All eight figures are illustrative. `data/home.ts`, `pricing.plans`.
- [ ] **Confirm tier names and inclusions**: Audit, Optimize, Product, Partner.
- [ ] **Legal review.** Terms and Privacy are still template text with the company name swapped in.

### Client work and claims
- [ ] **Fanntrax: keep or remove.** The site markets reduced traceability, so being publicly linked to it is a reputational decision. It is listed without its logo. To remove it, delete it from `data/cases/index.ts`.
- [ ] **Confirm client permission** and NDAs for every case study and logo. Valued Logic is already confirmed.
- [ ] **Confirm the Certin figures.**
- [ ] **Confirm the Qypher role and claims.**
- [ ] **Confirm the tools** listed on Services.
- [ ] **Confirm rights to the pitch deck photography.**

## 3. Content to replace or confirm

### Team
- [ ] Names, photos and quotes for AI Engineer, Technical Project Manager and Design Engineer. `data/home.ts`, `team`. Photos go in `public/media/team/`, portrait, at least 1000×1200.
- [ ] Confirm Olayinka's hover quote, which was written from the brief.
- [ ] Four small faces on the "4 disciplines, one team" card. `data/home.ts`, `intro.agents.avatars`.
- [ ] Wide About page team photo, about 2.8:1. `data/about.ts`, `story.image`.

### Video
- [ ] Company or showreel video, about two minutes. `data/home.ts`, `showreel.video`.
- [ ] Hero card loop, 4 to 6 seconds, 3:2, silent. `data/home.ts`, `hero.product.video`.
- [ ] Audit walkthrough clip. Currently a 7.6 MB stock clip. `data/digital-brain.ts`, `command.mock.video`.

### Proof and copy
- [ ] Client testimonials, with permission. The Experiences carousel shows composite problem statements and says so. `data/home.ts`.
- [ ] Real numbers for the stat cards on Home, About and Audit.
- [ ] Measured results for case studies, where you can verify them. Retrospectives deliberately report none.
- [ ] Confirm the founder vision, company story, FAQ answers and six articles.

### Imagery still from the template
- [ ] Website Audit page backgrounds and portraits inside its mock.
- [ ] About team photo, Contact hero and studio card.
- [ ] Work index hero and the five playbook pages' covers and galleries.
- [ ] Insights index hero and six article covers.
- [ ] Four third-party AI icons in the Stack section. Confirm they can be shown or replace them.

`IMAGERY.md` has the style prompt and the shape each slot needs.

### Optional improvements
- [ ] Vector Valued Logic logo. The current one is upscaled from a small source.
- [ ] Fix source typos in client screens: Tatizo "Memebr" and "Quartely", Valued Logic "Notificatons". These need new Figma exports.
- [ ] Add the AI Visibility Check when its zip is ready, on its own page with a teaser on Services.
- [ ] Remove unused template files from `public/media/`, about 54 MB in total.
- [ ] Improve mobile load on Home and Services. Largest content took about 4.8 to 4.9 seconds in a throttled slow 4G test. Other tested pages took 1.3 to 2.3 seconds.

## 4. Already done

- 14 case studies, with 12 client logos on the strips.
- Home page now features real client work.
- Sitemap, `robots.txt`, `llms.txt`, canonical links, share tags and structured data across all 34 public pages.
- Personal data masked in client screens. Raw Figma exports are excluded from this package and must not be published.

## 5. Licence

The layout is the "Spartan AI Agency" Framer template (via Craftwork), rebuilt in code under Veoc Tech's licence for its own project. It must not be published as a template, redistributed as one or resold.

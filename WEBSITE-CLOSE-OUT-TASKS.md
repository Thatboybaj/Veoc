# Veoc Tech Website Close-Out Tasks

Handover as of 5 December 2026. The site builds and runs, but it should not go live until the items under "Must do before launch" are done.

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
- [ ] **Check hosting limits for video.** `public/media/mockups/` is about 235 MB. Full videos are 4 to 24 MB and tile previews are 3 to 14 MB each. Check the host's file size, deployment size and bandwidth limits, and that it supports video range requests. If needed, serve the videos from a CDN by changing the paths in `data/mockups.ts`.
- [ ] **Test the mockup videos** in Safari and Firefox, and on real iPhone and Android devices. So far they have only been tested in desktop Chrome, including its touch emulation.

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
- [ ] **Confirm client permission** and NDAs for every case study and logo. Valued Logic, Gasleet and Billboxx are already confirmed.
- [ ] **Confirm the Certin figures.**
- [ ] **Confirm the Qypher role and claims.**
- [ ] **Confirm the tools** listed on Services.
- [ ] **Confirm rights to the pitch deck photography.**

## 3. Content to replace or confirm

### Team
- [ ] Six team portraits (all but the Senior Digital Designer in the grey shirt and the Creative Director) only exist at 1200×1600 because they were sent through WhatsApp. Replace them with the phone originals if you can. `public/media/team/team-01.webp` to `team-08.webp`, cropped so every head is the same size.
- [ ] Home page team cards still describe three roles (AI Engineer, Technical Project Manager, Design Engineer) with stock images. `data/home.ts`, `team`.
- [ ] Confirm Olayinka's hover quote, which was written from the brief.
- [ ] Four small faces on the "4 disciplines, one team" card. `data/home.ts`, `intro.agents.avatars`. The real team portraits could be used here.

### Project mockups
- [ ] Mockups for the other seven projects: Fanntrax, Pepped, Qypher, Dot, Afritana, PipSherpa and the Tatizo pitch deck. They keep their current images for now. Add new ones to `public/media/mockups/<slug>/` and `data/mockups.ts`. Mask names, faces and contact details first.
- [ ] LetDem video: re-export without the 0.7 seconds of black at the start. The tile briefly fades to black on hover.
- [ ] Circle video: re-export without the flicker about 10.5 seconds in. It is in the original file. Any new export needs its names and avatar masked again.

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
- [ ] Contact hero and studio card.
- [ ] Work index hero and the five playbook pages' covers and galleries.
- [ ] Insights index hero and six article covers.
- [ ] Four third-party AI icons in the Stack section. Confirm they can be shown or replace them.

`IMAGERY.md` has the style prompt and the shape each slot needs.

### Optional improvements
- [ ] **Gasleet and Billboxx claims.** Not a launch blocker. The Billboxx screens say "Trusted by 3k+" in one place and "1k+" in another; the case study repeats neither. Gasleet's support number matches a user's number in the designs, so it may be a placeholder; confirm the "Nigeria (NGN)" market too.
- [ ] Vector Valued Logic logo. The current one is upscaled from a small source.
- [ ] Fix source typos in client screens: Tatizo "Memebr" and "Quartely", Valued Logic "Notificatons". These need new Figma exports. "Notificatons" also appears in the Valued Logic mockups. The Tatizo app also has "Human Resourcess".
- [ ] Add the AI Visibility Check when its zip is ready, on its own page with a teaser on Services.
- [ ] Remove unused template files from `public/media/`, which is about 309 MB in total, including the 234 MB of mockups.
- [ ] Improve mobile load on Home and Services. Largest content took about 4.8 to 4.9 seconds in a throttled slow 4G test. Other tested pages took 1.3 to 2.3 seconds. These were measured on 22 November, before the mockups were added, so measure again.

## 4. Already done

- 16 case studies, with 14 client logos on the strips. Gasleet (mobile app) and Billboxx (website) were added on 5 December with ls.graphics mockup stills.
- Mockup stills and matching videos for Scaleon, Certin, Circle, LetDem, Tatizo, Valued Logic and GreatIBY, on tiles, cards and case study pages. Videos have a pause button on case pages and don't autoplay for visitors who prefer reduced motion or use a data-saving setting the site can detect. All entries are in `data/mockups.ts`.
- Home page now features real client work.
- Team: the Studio page opens with the real group photo at full quality, and its team section has the founder card (Olayinka Adeyefa, Creative Director) plus eight portraits shown by role only, seniors on the top row and juniors at the far right. The home page vision card fades through the same portraits as "Veoc Tech Team". Roles live in `data/about.ts`, `teamMembers`.
- Sitemap, `robots.txt`, `llms.txt`, canonical links, share tags and structured data across all 36 public pages.
- Names, faces and contact details found in client screens, mockups and videos are masked. Raw Figma exports are excluded from this package and must not be published.

## 5. Licence

The layout is the "Spartan AI Agency" Framer template (via Craftwork), rebuilt in code under Veoc Tech's licence for its own project. It must not be published as a template, redistributed as one or resold.

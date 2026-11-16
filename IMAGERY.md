# Veoc Tech imagery brief (Higgsfield)

Every image and video in `public/media/` still comes from the template. This is the replacement list: where each one appears, the shape to generate, and a prompt.

To swap one in, either overwrite the file in `public/media/` with the same filename, or add a new file and change the `media("…")` reference in the data file listed.

## Art direction

**Revised direction (supersedes the landscape prompts below): dark, high-end 3D renders of precision-engineered hardware, mostly mobile devices, shot close up.** Exploded phones, machined chassis, lens rings, circuit traces. It should read as a studio product render, not as AI art.

Done in this style: the home hero (`veoc-hero-dark-b.jpg`, alternate `veoc-hero-dark-a.jpg`), the hero card backdrop (`veoc-hero-card.jpg`) and the footer (`veoc-footer-b.jpg`, alternate `veoc-footer-a.jpg`).

Use this style block for every remaining slot, changing only the subject and where the empty black space sits:

> High-end 3D product render, macro close-up at a low three-quarter camera angle. Pitch-black studio, a single cool white rim light tracing machined edges, one faint warm amber glow. Octane / Redshift quality, physically based materials, anodized metal micro-texture, extremely shallow depth of field, 100mm macro lens look, cinematic and restrained, monochrome charcoal and graphite palette with one small amber accent. No text, no letters, no logos, no people, no watermark.

Subjects that fit: an exploded smartphone, a machined titanium frame edge, a camera lens ring, a circuit board seen as a landscape, a dark glass display panel catching one highlight, a hinge or button mechanism, stacked translucent screen layers. The per-slot prompts below were written for the earlier landscape idea; keep each slot's shape and composition notes, and swap its subject for one of these.

Rules that keep the set consistent:

- No readable text or UI copy in any image.
- No brand marks, including ours. The logo is placed by the site.
- Text sits on top of most slots, so keep at least a third of each frame near-black.
- Generate at 2K or higher on the long edge and export JPG.

## Home page

| Slot | File to replace | Shape | Notes |
| --- | --- | --- | --- |
| Hero background | `PXNhr4LbXoJRWLAHfzNTYjvdR5Y.png` | 21:10 wide, 3200×1500 | Top-left third must stay pale and empty for the headline. Bottom 45% is darkened by the site. |
| Hero card backdrop | `i8M81i0PeB8FDxgPt1GPDik2kA.jpg` | 3:2 | Only a thin frame of it shows around the video. |
| Hero card video | `2WO0ZC7yTbYNkxdTbPKkcOs30s.mp4` | 3:2, 4–6 s loop | Also used as the showreel stand-in. |
| Intro avatars ×4 | `D3gag0…`, `9AvPLC…`, `pktP7O…`, `2418vQ…` | 1:1, 200×200 | Use real team photos if you have them. |
| Capability card art | `WTuFQeqWgOcQVCks16yKxgDaefI.png` | 1:1, transparent PNG | One file is reused on all three cards. Three separate renders would be better. |
| Vision portrait | `jnIpVvHAXWiAGa8gLEmWtRuDwQ.png` | 1:1 | Founder photo. A real photo is better than a generated one. |
| Showreel poster | `Y43VBCJU98vH9ESfLTOmhYvVKjY.jpg` | 16:9 or taller, 2400 wide | Shown full-bleed and dark. Centre is covered by the play button. |
| Process art | `liXydHdt7Kdt6VKUzzjSZwFJ4FA.png` | 1:1, transparent PNG | Sits on a dark panel at 300 px. |
| Team cards ×4 | `OrsgMb…`, `BbqpJj…`, `8k7Fcf…`, `FnCj7j…` | 5:6 portrait, 1000×1200 | One per discipline (see below). Dark backgrounds. |
| Footer background | `v2cZIMtgjEII7EpDnUDGGgCyuiQ.png` | 3:1 wide, 3800×1250 | Lower half is covered by the wordmark and fades to black. |

Prompts:

- **Hero background.** A single browser window made of frosted glass and brushed aluminium, standing upright on a grassy hill at dawn, its screen glowing warm white with abstract layout blocks, wildflowers and dew in the foreground, pale misty sky filling the upper left, low camera angle.
- **Hero card backdrop.** Extreme close-up of dark glass with soft green and amber light refracting through it, abstract, out of focus.
- **Hero card video.** Slow orbit around a floating glass browser window on a black background; inside it, wireframe page sections light up one after another as a thin scan line passes down the page; subtle amber and green glow; seamless loop.
- **Capability art 1, audits.** A magnifying lens of clear glass resting on a stack of translucent page layers, isolated on a transparent background, studio lighting, monochrome silver.
- **Capability art 2, search and AEO.** A glass sphere with a single beam of light passing through it and splitting into several thin rays, isolated on a transparent background, monochrome silver.
- **Capability art 3, product UI.** Three translucent interface panels interlocked like puzzle pieces, isolated on a transparent background, monochrome silver.
- **Showreel poster.** Dark studio at night, a long desk with one large monitor glowing with an abstract analytics dashboard, plants in shadow, light spilling onto the desk, wide shot, lots of black.
- **Process art.** A continuous loop of ribbon made from brushed metal, four small glowing nodes spaced evenly along it, isolated on a transparent background.
- **Team card, technical project management.** A minimalist timeline of four glass markers on a dark stone surface, one marker lit from within, dark green backdrop.
- **Team card, design engineering.** Half wireframe, half finished: a glass interface panel whose left side is thin blueprint lines and right side is a solid polished surface, dark backdrop.
- **Team card, brand design.** A set of simple geometric solids (sphere, cube, arch) in matte off-white arranged like a still life on dark green velvet, one warm rim light.
- **Team card, GTM engineering.** A dark relief map with thin glowing paths converging on one bright point, seen from a low angle.
- **Footer background.** A glowing white cube half-sunk in thick moss and ferns in a dark forest, light falling on the surrounding leaves, subject centred, upper area dark green and soft.

## Website Audit page (`data/digital-brain.ts`)

| Slot | File to replace | Shape | Notes |
| --- | --- | --- | --- |
| Hero background | `w75Htm3EMyaVPyezz0MRi3jeE3U.jpeg` | 16:9, 3840×2160 | Shown in greyscale, dark. Subject on the right; left half holds the headline. |
| Workspace panel background | `GepZE73i97OoC6slhu2yoCIDMU.jpg` | 16:10 | Sits behind the dashboard mock. |
| Workspace call video | `pexels-8135208.mp4` | 16:9, short loop | 7.6 MB stock clip of a person on a call. Replace with a real screen recording of an audit walkthrough if possible. |
| Roadmap card background | `b3R0ScBcGyHa1gEql4VN0mjGHI.jpg` | 4:5 portrait | Behind a small mock window. |
| Search card background | `z3CsrufU15YvW5kPo5onobY75U.jpg` | 2:3 portrait | Behind a small chat mock. |

Prompts:

- **Hero background.** A website rendered as a physical architectural model on a black table, cut open in cross-section to reveal its internal structure, dramatic side light, subject on the right half, left half pure black.
- **Workspace panel background.** Soft-focus forest floor in deep green with shafts of light, no clear subject.
- **Roadmap card background.** Smooth stepping stones crossing still dark water toward a soft light, seen from above at an angle.
- **Search card background.** A lighthouse beam cutting through thick fog over a dark sea, tall composition.

## About and Contact

| Slot | File to replace | Shape | Notes |
| --- | --- | --- | --- |
| About story image | `GDx7YyEJpkHaDiL2EcHleWQBeA.png` | 2.8:1 wide, 3680×1312 | Best as a real team or studio photo. |
| Contact hero | `64l3Qidyw4y3D5wng0mTJwvxA.jpg` | 3:2, 3000 wide | Full-bleed behind the form. |
| Studio card | `BaYHimDgZ5LwxTNRFLREkNHCO0.jpg` | 1:1 | Shown at 320 px. Real photo of the studio or city if you have one. |

Prompts:

- **About story image (if generated).** A long wooden studio table seen from the side, laptops and a large monitor showing abstract wireframes, sketchbooks and plants, soft window light, empty chairs, very wide panoramic crop.
- **Contact hero.** An open glass door in a mossy stone wall with warm light coming through from the other side, mist on the ground, calm and inviting.
- **Studio card.** Exterior corner of a small modern studio building at dusk, warm light in the windows, trees around it, square crop.

## Work (`data/projects.ts`)

Index hero: `0jQkflIbESW6vSDWyZnlBEqzAo.jpg`, 4:3. Prompt: a wall of glass browser windows of different sizes leaning against each other in tall grass, evening light.

Each project has one cover (16:9, 3000 wide), a gallery of two square-ish tiles and one wide image, a feature image and closing images. The `alt` text on every image in `data/projects.ts` already describes the subject to generate, so use each `alt` as the scene and add the style block. Covers:

| Project | Cover file | Cover prompt |
| --- | --- | --- |
| Website Conversion Audit | `sZxYLpvH56E3RznKPcnAPYlPvo.jpg` | A glass landing page standing in a field with small coloured flags pinned to it at several points, like survey markers. |
| SEO & AEO Demand Program | `4GMiBYbu9SI4dXo9ENcqlNA.jpg` | A tall signal tower made of stacked glass search bars on a hilltop above the clouds, one beam of light. |
| Retention UX Rework | `0g3E5eja3ueYAXkITtsy9quyYo.jpg` | A worn stone path through a garden being replaced, section by section, with smooth new paving, same route. |
| Internal Tool Build | `ZK0k9kMGgE21P7r3puSMYZ8548.jpg` | A compact control desk of brushed metal and glass panels inside a greenhouse, abstract dials and charts glowing. |
| Product Launch Messaging & Rollout | `LYQLqywSoqlHG7KLRJM70MIk.png` | A row of glass panels on a shoreline, each lighting up in sequence toward the horizon at sunrise. |

## Insights (`data/articles.ts`)

Index hero: `i2PWRihXhhQOooVfgwdnSUsN598.jpg`, portrait 9:16. Prompt: a stack of translucent pages floating above a mossy rock, light passing through them.

Covers are 16:9, 3000 wide.

| Article | Cover file | Prompt |
| --- | --- | --- |
| What a Website Conversion Audit Actually Covers | `862JbA3xEJjbdSDVyKEwOZ0f2g.jpeg` | A glass web page laid flat on a workbench with precision measuring tools placed on it. |
| AEO vs SEO | `YKAEpvQFebP2OETEJDVNip8UTg.jpeg` | Two paths through a forest, one marked by signposts and one by floating points of light, meeting at a clearing. |
| Design Engineering | `egDVD5dc2AvUIZKG0seuGXtH0.jpeg` | A drafting pencil and a soldering iron resting side by side on a blueprint of an interface. |
| Retention Is a UI Problem | `SJmGYtFKkQnCx1aOY7MgGfGvYw.jpeg` | A well-used door handle on a new glass door, hand-worn brass against clean glass. |
| A SWOT-Based Competitive Framework | `yaGjwsKT5sdP8lNgZi4w13vhKg.jpeg` | A square stone table divided into four quadrants, a different object on each, seen from directly above. |
| From Customer Feedback to Website Update | `XOBKRapfgGWEjGNmwbrMB2QFwQQ.jpeg` | Paper notes pinned along a string leading to a glowing glass screen at the end. |

## Leave as they are

These are neutral textures and UI graphics that still fit: `qWpzthqQ4FGQWP39IeKgah1OP8.png` and `QRyW2z7jtn8Iu8Ohz7dYmwxFJo.png` (grid lines), `ssKw1Uch7OIVz4Suw9U15iwfys.jpg` and `lu9xdgbj7zB5GkewV6UCW9Y68.jpg` (paper textures), `EN5qmomOAWObQ8Fy9alqxLF90.png` (waveform).

## Not for generation

- **Answer engine icons** (`SMyO8D…`, `ss2Osf…`, `fQ71Xa…`, `Yhx5rR…` in the stack section) are third-party product logos carried over from the template. Confirm you are happy showing them, or replace them with neutral icons.
- **People.** Avatars in the Audit page mock and the intro card are template stock portraits. Use real team photos or remove them; generated faces presented as team members would mislead visitors.
- **Client logos** from the template are no longer referenced anywhere and can be deleted from `public/media/`.

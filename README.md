# Rayghar: handoff

Rayghar ("The House of Elsewhere", tagline "A world beyond the ordinary.") is an invite-only nightlife collective in
Sydney. This repo holds everything made so far:

- the brand book;
- the Instagram launch grid (9 posts, profile picture, highlight covers);
- the review site, live at https://rayghar-grid.vercel.app;
- the source that renders all of it.

State as of 10 Dec 2026.

## What's where

| Folder | What it is |
|---|---|
| `site/` | The live review site, exactly as deployed. `index.html` holds the grid data, captions, bio and highlights. `full/` has the 2160×2700 downloads and `rayghar-grid-all.zip`; `img/` has web sizes; `brand/` is the brand book served at `/brand/`. |
| `brand-book/` | The brand identity book (`rayghar-brand-identity.html`, plus a PDF) and the logo parts: lockup, wordmark and the hi-res wings. |
| `raea-project/` | The source for every post, cover and mockup. These are [raea](https://raea.io) compositions (React/TypeScript rendered on the GPU) plus Python image tools. `media/` holds the photos, fonts, logo parts and generated textures they use. |
| `exports/final/` | The current deliverables. These are the post 07 "The sound" render, the profile pictures (wine + white), the embossed/debossed Door cards (maroon + white), the two feed mockups with embossed profile pictures, and the wordmarks (gold foil, deboss). |
| `exports/explorations/` | Option boards and superseded rounds, kept for context. Covers highlight concepts, post 07 rounds and profile options. |
| `exports/early-grid/` | The first grid iteration (3 Dec), for history only. |

## Brand rules (from the client and owner: keep them)

**Look**
- Wine `#5C0108`, ink `#0F090A`, ivory `#F4ECDE`, oxblood `#33040A`, gold `#AE8C5A`.
- Fonts: Bodoni Moda (display), Archivo condensed caps, IBM Plex Mono (labels), Newsreader (body). They are in `raea-project/media/fonts`.
- Photos are free Unsplash stock (not Unsplash+), all graded to one tritone (ink → oxblood → wine → ivory) by `tools/grade.py`. There is no budget for a shoot.
- Gold foil must look like real hot-foil stamping: satin gold, flat in a shallow impression, following the paper grain. Never a shiny raised bevel (`tools/press.py`).
- Maroon on post 07 matches the pinned posts' wine background.

**The Door mark** (arch + star between the logo's wings)
- The wings touch the arch's outer line exactly: no overlap, no gap.
- Use the hi-res wings in `media/logo/wing-hi-*.png`; never redraw them.

**What the posts say**
- The launch grid is about the house only: no dates, venues, set times, line-ups or event formats yet.
- How guests get in is undecided, so never show an entry process, request form or ticketing.
- Words appear once: the image carries only the headline and the caption carries the rest. Post 07's caption is a deliberate exception that the owner chose.
- Never tie "home" (ghar) or "Elsewhere" to music.
- The confirmed genres are Afro, House, Techno, Electronic, Bollywood, and International & Commercial. The posts must not read as "just Bollywood".
- Solo guests are welcome ("Don't wait for company"). Promise no meet-before-the-event platform unless the client confirms one.

## Current Instagram set (live on the site)

**Bio**
- The House of Elsewhere · Sydney
- Invite only.
- Music | Culture | Connection

**Profile picture**
- The Door with its wings, wine version and white version. The site preview alternates between them.
- Embossed versions are in `exports/final/` (`rayghar-profile-emboss-*`); the owner is still choosing.

**Highlights**: XIV Haveli, XV Rooftop, XVI Cellar, XVII Harbour, XVIII Garden, as chalk-paper covers. The venue names are hypothetical, pending the client.

**Grid.** Instagram shows the newest post top-left; posts 01–03 are pinned (pin 01, then 02, then 03).

| # | Post | Caption |
|---|---|---|
| 01–03 | The logo across three posts, with the four tags Invite only ✦ Music ✦ Culture ✦ Connection | see `site/index.html` |
| 04 | Coming soon | 〃 |
| 05 | The Door | 〃 |
| 06 | The company: "Don't wait for company. The company is already inside." | "Friends bailed? Don't cancel. Half the house walked in alone, and none of them walked out that way. Come as one. Go home with your tribe." |
| 07 | The sound: photoreal record, wine label foil-stamped with the logo and all six genres | "Afro. House. Techno. Electronic. Bollywood. International and commercial. And an experience of Elsewhere." |
| 08 | The floor | "Come as you are. The rest takes care of itself." |
| 09 | Not everyone gets in | see `site/index.html` |

## Open items (not confirmed by the client)

- The Door mark itself.
- The venue names behind the highlights.
- Which embossed profile picture to use (maroon or white). The white one reads better at small sizes.
- The mascot "The Host" (`mascot.tsx`, `host3d.tsx`): the illustrated version was rejected and the 3D version still looks CG. It is parked.
- The entry process (deliberately absent).

## Rendering (raea-project)

Setup:
1. Install raea (macOS Apple Silicon / Linux): `curl -fsSL https://raea.io/install | sh`.
2. Python tools need Python 3 with `numpy` and `pillow`.

All commands run inside `raea-project/`. Posts render at 2× (2160×2700) through the `hi()` wrapper.

```sh
raea render posts.tsx --composition grid-07 --frame 0 -o out/grid-07.png
```

**Compositions in `posts.tsx`**
- `grid-04` … `grid-09`: the posts.
- `rec-logo`: the logo triptych. It renders 6208×2700; cut it into posts 03 / 02 / 01 by cropping `(i*2024, 0, i*2024+2160, 2700)` for i = 0, 1, 2.
- `profile-hi` / `profile-white-hi`: the profile pictures at 3240.
- `door-mask`: the Door alone, used for the emboss cards.

**Other files**
- `venues.tsx`: the highlight covers (`vd-*`, 1080×1920).
- `feed.tsx`: the iPhone profile mockups (`feed-maroon`, `feed-white`).
- `profiles.tsx`, `hlboard.tsx`: earlier option boards.

**Image tools (`tools/`)**
- `grade.py`: grades a photo into `media/graded2x`. Example: `S=2 ONLY=name python tools/grade.py`.
- `press.py MASK OUT`: foil-stamps a mask into maroon linen. In the mask, white = gold foil and green = uninked deboss.
- `label_cine.py`: post 07's record photo. Edit the label artwork in `posts.tsx` (`M2`), render `mask-2`, run `press.py` on it to make `media/pressed/m2.jpg`, then run this script.
- `emboss.py MASK OUT emboss|deboss maroon|white`: the blind emboss/deboss Door cards on cotton paper.
- `sleeve_lux.py`, `cover_angle.py`: earlier post 07 rounds.

## Updating the site

1. Edit `site/index.html`.
2. Put new images in `site/img/grid/NN.jpg` (1080×1350) and `site/full/grid/rayghar-grid-NN.jpg` (2160×2700).
3. Rebuild `site/full/rayghar-grid-all.zip`.
4. Bump the `?v=` cache number on the image URLs (currently `v=28`).

Deploy with the Vercel CLI from a copy of `site/` outside any git repo:

```sh
npx vercel@latest deploy --prod --yes
```

The Vercel project is `rayghar-grid`, on the current owner's Vercel account. Ask them to add you to it, or deploy to a new project.

## Online versions

- Brand book: https://rayghar-grid.vercel.app/brand/ (same file as `brand-book/rayghar-brand-identity.html`).
- Grid review site: https://rayghar-grid.vercel.app

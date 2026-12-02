# DESIGN.md

The site's direction is **Keyframes**, in the type and colours of the reference portfolio.

The subject is an iOS engineer whose public work is about timing: choreographed button
animations, a carousel that zooms as it centres, voice shortcuts. The site borrows from
that world. The career timeline is an animation keyframe track, and every motion on the
page is scrubbed by scroll, like dragging a playhead. Nothing plays on its own.

## Tone

- Plain, first person, specific.
- No "passionate", no "crafting experiences", no adjectives the resume can't back.
- Sentences are short. Numbers appear only where the resume gives them.

## Type

**Archivo Variable** is the only family, set at three widths. It's self-hosted woff2
under the SIL OFL (licence in `src/fonts/`). Figures are tabular everywhere. Type and
colours follow the reference portfolio the client chose
(https://nikhilsiem.github.io/nikhil-singh/).

| Role | Width | Weight | Notes |
|---|---|---|---|
| Name, section heads, contact email | 62% | 800 | Uppercase for name and heads; line-height 0.86 |
| Job / project names, toolkit labels | 75% | 700 | Uppercase |
| Body, slide text, UI | 100% | 400–600 | 17–18px, line-height 1.55 |

The scale uses a ratio of 1.333 for text, base 17px, fluid between 360px and 1440px. The
name in the hero is `clamp(64px, min(12.2vw, 22svh), 200px)` and section heads are
`clamp(48px, 7vw, 112px)`. During a hand-off a heading's width axis narrows from 100% to
its final 62%.

## Colour tokens

Dark is the default (the reference palette). A light theme derived from the same palette
is available from the toggle. There is one signal colour, survey orange, used only for
what is live or changed: the current role, the playhead, a metric that moved, links and
focus rings.

| Token | Dark (default) | Light |
|---|---|---|
| `--bg` drafting ground | `#10120F` | `#ECE6D6` |
| `--ink` parchment ink | `#ECE6D6` | `#10120F` |
| `--ink-2` ink secondary | `#C9C2B0` | `#2C3127` |
| `--muted` ink dim | `#948F80` | `#5A564A` |
| `--line` rule | `#2C3127` | `#CFC8B6` |
| `--panel` ground raised | `#151813` | `#F4EFE2` |
| `--clip` grid line | `#1D2119` | `#DDD6C4` |
| `--accent` survey orange | `#FF5A1F` | `#A93A0C` |
| `--on-accent` | `#1A0B04` | `#FFFFFF` |

Contrast was measured (WCAG 2.x):

| Pair | Dark | Light |
|---|---|---|
| ink on bg | 15.1 | 15.1 |
| ink-2 on bg | 10.6 | n/a |
| muted on bg | 5.8 | 5.9 |
| muted on panel / clip | 5.6 / 5.1 | n/a / 5.1 |
| accent on bg | 6.0 | 5.1 |
| accent on panel | 5.8 | 5.6 |
| on-accent on accent | 6.2 | 6.4 |

The visitor's choice is stored in `localStorage`, guarded by try/catch.

## Motion rules

- **No libraries.** One `requestAnimationFrame` loop (`src/scroll.js`) reads the scroll
  position and writes CSS custom properties:
  - `--p` for chapter progress
  - `--o` and `--t` for each slide
  - `--lo` and `--ly` for each line
  - `--e` for each illustration part
  - `--s0` to `--sN` for the Now steps (one per step)
  - `--h` and `--hb` for heading hand-offs
  - `--x` for an outgoing chapter
- **Pure functions of scroll.** Every element is computed on every frame. Nothing depends
  on scroll history, and scrolling back rewinds exactly. This is verified: the full
  variable state is identical after overshooting and returning, at 19 positions on desktop
  and phone.
- **Scroll never changes layout.** Only opacity, transforms, masks and paint change. A
  heading's animated width axis sits on top of a hidden sizer at its final width, so it
  can't push the page.
- **Easing.** Every mapping goes through `smoothstep`. CSS transitions for hover and toggle
  use `cubic-bezier(0.33, 0, 0.67, 1)`, which is close to smoothstep.
- **Slide text.** Each line fades in and rises 18px, then fades out. Lines are staggered by
  0.07 of slide progress.
- **Hand-offs.** The outgoing chapter dims (opacity down to 0.38, with a slight scale on
  the pinned stage). Meanwhile, the next heading is revealed by a soft-edged mask, a
  blurred accent band sweeps across it, its width axis narrows from 100% to 62%, and its
  fill goes from outline to solid.
- **Now chapter.** Eight scenes, one per point in the SiteRecon bullets (Plato app, Voice AI
  notes, background auto-approval, aerial map pins, pin sequencing, memory, Realm and
  Keychain, CI/CD). Each scene fades out over the first half of the next step and the next
  fades in over the second half, so two never overlap. On phones each card shows only its
  own scene. The step count follows `now.steps` in `src/data.js`.
- **Desktop (760px and wider).** Each chapter pins a stage: the header (name, role, dates,
  progress) stays still while slides cross-fade.
- **Phones.** Stages become stacked cards. Each card scrubs its own progress as it crosses
  the viewport, and the chapter header becomes a sticky bar. The Toolkit rows and Contact
  have their own rise-in.
- **Reduced motion.** `prefers-reduced-motion: reduce` switches to a static layout with
  every value at its resolved state and no transforms.
- **Hover.** Only colour, border and opacity change, over 160–180ms. Timeline details
  appear directly beside the item they describe.

## Accessibility

- Semantic landmarks, one `h1`, and heading levels in order (h2 per chapter, h3 per job or
  project).
- A skip link.
- The timeline is a `nav` with two labelled lists of links. Each link's accessible name
  includes the role and dates.
- The phone toggle is a `button` with `aria-expanded` and `aria-controls`. Collapsed rows
  are `inert`.
- Illustrations are `aria-hidden`. Their meaning is in the slide text, and the caption
  says whether each one is an illustration or real data.
- The focus ring is 2px in the accent colour, offset 3px. Focusing an element scrolls it
  into view, including inside pinned stages.
- No horizontal scroll and no clipped text, checked at 320, 375, 390, 430, 768, 1024,
  1280, 1440 and 1920px.

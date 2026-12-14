# Design: the specimen book

pro-dev.uz is built as a book. One frame holds six design worlds; each chapter of the home page is set in a different world to show the studio's range. Tokens live in `src/index.css`.

## The frame (constant everywhere)

- **Spine**: fixed ink bar (`#101013`, text `#fafaf7`), 56px. Logo in Unbounded 700, chapter links, three language links, Telegram button. On phones the menu is the table of contents ("Mundarija") with chapter numbers.
- **Page turn** (`Turn.jsx`, `.turn`): a 175svh wrapper pins a 100svh stage. A leaf in the previous world's colours turns away and reveals the next chapter's opener. Wide screens: two-page spread, leaf rotates around the centre spine and shows the chapter number on its back. Phones: leaf is bound at the top and lifts. Driven by a CSS view timeline (`--turn`, range `cover 26% → cover 63.6%`). Without scroll-timeline support or with reduced motion it is a static chapter opener.
- **Back cover**: ink panel with the closing line, the Telegram button and the fine print.
- Body text everywhere: Golos Text. Motion easing: `cubic-bezier(0.16, 1, 0.3, 1)`. No rounded cards with side bars, no gradient text, no eyebrow labels above headings.

## Worlds

| World | Used for | Ground / ink / accent | Display voice | Signature |
|---|---|---|---|---|
| `ink` | cover, templates, blog, 404 | `#fafaf7` / `#101013` / `#3d3bf3` | Unbounded 700 caps | hairlines, mono figures, dot grid |
| `yorliq` | 01 services | `#f5f5f2` / `#0b0b0b` / `#ff5a00` | Golos Text 900 caps in straight quotes | hazard stripes, hanging price tag, 2–3px black rules, no radius |
| `chorsu` | 02 pricing | `#0a7c82` / `#fffdf5` / `#ffd23f` | Dela Gothic One, Sofia Sans Extra Condensed caps | striped awning, tilted price cards, ink counter, open/closed sign |
| `montaj` | 03 projects | `#000` / `#fff` / `#ff6a1a` | Sofia Sans Extra Condensed 900 caps | perforated rail, white punched frames, grain field |
| `zin` | 04 process | `#fbf6e9` / `#141414` / `#ffe14a` `#ff5fa2` `#19b5a5` | Neucha | wobbly boxes, doodle arrows drawn on scroll, sticky notes |
| `chat` | 05 questions, contact | `#17212b` / `#fff` / `#5eb5f7`, outgoing `#effdde` | Golos Text 700 | bubbles, day chip, inline keyboard |

A world is applied with `data-world="…"` (turn pages) or `.w-…` (chapter body); both set `--bg`, `--fg`, `--ac`, `--display`.

## Rules

- One world per chapter. Never mix two worlds' motifs inside a chapter.
- A new chapter gets an entry in `chapters` (`src/data/book.js`), a `Turn`, and a body component.
- The primary action is always "write on Telegram". On paper grounds it is the ultramarine pill (`.btn-ultra`); inside a world it takes that world's own button form.
- Blog and other reading pages stay in the `ink` world: 46rem column, Unbounded title, Golos body at 1.0625rem / 1.7.
- Templates chapter: ten style cards (`templates` in `book.js`), each with a CSS-drawn thumbnail (`.thumb.t-<id>`), palette chips and an order link.

# Paint Room

Design themes for Claude artifacts. Each design is a small set of CSS custom
properties (tokens) that all share one naming scheme, so any artifact built on
them can switch from one design to another by swapping a single block of CSS.

**Gallery:** [Paint Room Gallery](https://claude.ai/artifact/ByvVriWScVsffdupQkyuv5)
previews every design in light and dark, with a Copy CSS button for each.

## Layout

```
index.html               the gallery page (also published as the artifact above)
foundation/
  base.css               design-agnostic styles and components; reads only --pr-* tokens
  TOKENS.md              the token contract: every token a design must define
designs/
  index.json             list of design ids, in gallery order
  starter/               the template design: copy it to start a new one
    tokens.css           the design's tokens (and its Google Fonts @import)
    design.json          name, description, tags, modes
  turbo-portal/          Y2K game-portal design; also has extras.css,
                         optional era components (paste after base.css)
```

## Live style: switch every artifact at once

Instead of pasting CSS, an artifact can **link** to one shared stylesheet.
Change which design that stylesheet holds, and every artifact that links to it
changes too, without republishing any of them.

Put this in the artifact's `<head>`, and `class="pr"` on `<body>`:

```html
<script>document.write('<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/paint-room@1/current.css?h='+Math.floor(Date.now()/36e5)+'">')</script>
```

(The gallery's **Copy live link** button copies exactly this.)

**To switch the style:** edit [`live.json`](live.json) on GitHub, change the
design id, and commit to `main`:

```json
{ "current": "starter" }
```

A GitHub Action then builds the stylesheet, publishes it to npm as the
`paint-room` package, and clears jsDelivr's cache. Artifacts pick it up within
about an hour (usually minutes; the `?h=` part makes browsers re-check every
hour instead of keeping a week-old copy).

**Why npm?** Claude artifacts may only load stylesheets from a few
library hosts (cdnjs, `cdn.jsdelivr.net/npm/`, unpkg). Files straight from
GitHub (`raw.githubusercontent.com`, `cdn.jsdelivr.net/gh/`, GitHub Pages) are
blocked, so the repo publishes an npm package that jsDelivr serves.

Other files in the package:

- `designs/<id>.css`: one design, pinned. An artifact that links
  `paint-room@1/designs/starter.css` stays Starter whatever `current` says.
- More slots: add a line to `live.json`, e.g. `"work": "starter"`, and link
  `paint-room@1/work.css` from a group of artifacts to switch them separately.

Each file is the design's `tokens.css`, then `foundation/base.css`, then the
design's `extras.css` if it has one. Rebuild locally with
`node scripts/build-live.mjs` (output in `npm/dist/`, not committed).

One-time setup (already done if the Action is green): see
[npm/SETUP.md](npm/SETUP.md).

## Use a design in an artifact (paste)

To freeze an artifact's look so it never changes, paste the CSS instead.

1. Open the gallery and press **Copy CSS** on the design you want. That copies
   the design's `tokens.css` followed by `foundation/base.css`.
2. Paste it at the very top of the artifact's `<style>` block (the font
   `@import` must come first).
3. Put `class="pr"` on `<body>`.

```html
<style>
  /* pasted: tokens.css + base.css */

  /* your own styles, using the tokens */
  .hero { background: var(--pr-accent); color: var(--pr-on-accent); padding: var(--pr-space-7); }
</style>
<body class="pr">
  <h1>Reading list</h1>
  <button class="pr-btn">Save</button>
</body>
```

Rules for the artifact's own CSS:

- Use `var(--pr-*)` for every colour, font, space, radius and shadow. Never
  hard-code a hex value, or the page won't follow a design swap.
- `base.css` uses `:where()`, so its selectors have zero specificity. Your own
  rules always win without `!important`.
- Light and dark come free: colours are written with `light-dark()`, and
  `base.css` follows the artifact viewer's `data-theme` attribute.

### Components in base.css

| Class | What it is |
| --- | --- |
| `.pr` | Root: background, ink, body type; styles `h1`–`h4`, `p`, `a`, `mark`, `code`, `pre`, `hr` inside it |
| `.pr-card`, `.pr-card--raised` | Surface panel |
| `.pr-btn`, `--support`, `--ghost` | Buttons (44px tall) |
| `.pr-field`, `.pr-input`, `.pr-select`, `.pr-label` | Form controls |
| `.pr-badge`, `--accent`, `--support`, `--success`, `--warning`, `--danger` | Pills and status |
| `.pr-stat`, `__label`, `__value` | Big number with label |
| `.pr-table`, `.num` | Data table, right-aligned numbers |

## Add a design

1. Copy `designs/starter/` to `designs/<id>/` (lowercase, hyphens).
2. In `tokens.css`, change `[data-design="starter"]` to `[data-design="<id>"]`,
   swap the font `@import`, and change the values. Keep every token name.
3. Fill in `design.json`.
4. Add `<id>` to `designs/index.json`.
5. Preview locally: `python3 -m http.server` in the repo root, then open
   `http://localhost:8000`.
6. Republish the gallery artifact with the new files.

A design may add extra tokens of its own (prefix them `--pr-x-<id>-`) but must
never drop or rename a shared one. See [foundation/TOKENS.md](foundation/TOKENS.md).

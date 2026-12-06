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

## Use a design in an artifact

Artifacts can't load stylesheets from this repo, so a design is pasted in.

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
7. Make the design's **Design System artifact** (see below) and put its slug
   and link in `design.json` under `designSystem` (replacing the Starter's).

## Design System artifacts

Every design also has a copy as a Claude **Design System** artifact, so it can
be picked from the design systems menu when making an artifact, with no skill
or copy-paste. Each one holds the design's tokens (light and dark), fonts,
spacing and radii, every component from `base.css` and `extras.css` with a live
preview, the design's pixel icons, and the `design.json` guidance as usage
rules. Its `components/bundle.css` is `base.css` plus `extras.css`.

**This repo is the main copy.** When a design changes here, refresh its Design
System artifact to match (a re-sync from this repo).

| Design | Design System artifact |
| --- | --- |
| Starter | [Paint Room Starter](https://claude.ai/artifact/LLkfMURRCAtMtdQVnBHYGh) |
| Turbo Portal | [Turbo Portal](https://claude.ai/artifact/WNvqeJJfE6P9MuZwuo2bur) |
| Lovesick OS | [Lovesick OS](https://claude.ai/artifact/915eQ1nngvNZPfb2PSFH7y) |
| Heartbeat Homeroom | [Heartbeat Homeroom](https://claude.ai/artifact/F48YjC1HGBUj35kcxuqfBj) (built from PR 6; refresh after it merges) |

A design may add extra tokens of its own (prefix them `--pr-x-<id>-`) but must
never drop or rename a shared one. See [foundation/TOKENS.md](foundation/TOKENS.md).

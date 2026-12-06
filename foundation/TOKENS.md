# Token contract

Every design defines **all** of these on `:root, [data-design="<id>"]`.
Colours use `light-dark(<light>, <dark>)`; a single-mood design repeats the
value. Values in brackets are the Starter design's, as a guide to scale.

## Colour

| Token | Role |
| --- | --- |
| `--pr-bg` | Page ground |
| `--pr-surface` | Cards, panels, code blocks |
| `--pr-surface-2` | Inset areas, neutral badges, hover fills |
| `--pr-ink` | Main text |
| `--pr-ink-muted` | Secondary text, labels (must still pass 4.5:1 on `--pr-bg`) |
| `--pr-line` | Borders, rules, table lines |
| `--pr-accent` | Primary brand fill: main buttons, key marks |
| `--pr-on-accent` | Text on `--pr-accent` |
| `--pr-link` | Accent as readable text on `--pr-bg` |
| `--pr-support` | Second brand fill: highlights, secondary buttons |
| `--pr-on-support` | Text on `--pr-support` |
| `--pr-focus` | Focus ring |
| `--pr-success`, `--pr-warning`, `--pr-danger` | Status, readable as text on `--pr-bg` |
| `--pr-chart-1` … `--pr-chart-5` | Data series, in order of use |

## Type

| Token | Role |
| --- | --- |
| `--pr-font-display`, `--pr-font-body`, `--pr-font-mono` | Font stacks, always with fallbacks |
| `--pr-weight-display`, `--pr-weight-body`, `--pr-weight-strong` | Weights |
| `--pr-size-sm` (13px), `--pr-size-body` (16px), `--pr-size-lg` (20px), `--pr-size-xl` (28px), `--pr-size-display` (clamp 32–52px) | Size scale |
| `--pr-leading-tight` (1.05), `--pr-leading-body` (1.55) | Line heights |
| `--pr-tracking-display` | Letter spacing for headings |

Load fonts with one Google Fonts `@import` as the first line of `tokens.css`.

## Space

`--pr-space-1` … `--pr-space-8` (Starter: 4, 8, 12, 16, 24, 32, 48, 64px).
A design may tighten or loosen the scale but keeps eight steps.

## Shape, depth, motion

| Token | Role |
| --- | --- |
| `--pr-radius-sm`, `--pr-radius-md`, `--pr-radius-lg`, `--pr-radius-pill` | Corner radii |
| `--pr-border` | Border width |
| `--pr-shadow-sm`, `--pr-shadow-md`, `--pr-shadow-lg` | Elevation (use `none` for a flat design) |
| `--pr-ease`, `--pr-duration` | Transition timing |

## Extras

Design-specific additions use `--pr-x-<id>-<name>` so they never collide with
the shared set. Shared components must not depend on them.

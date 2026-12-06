# Paint Room: notes for Claude

- One design per thread and branch. A design lives in `designs/<id>/` and is
  done when its PR merges and the gallery artifact shows it.
- Start from a copy of `designs/starter/`. Define every token in
  `foundation/TOKENS.md`; never rename or drop one. Design-only extras are
  `--pr-x-<id>-*`.
- Add the id to `designs/index.json`.
- Check contrast: `--pr-ink`, `--pr-ink-muted`, `--pr-link` and status colours
  on `--pr-bg`, and each `--pr-on-*` on its fill, at 4.5:1 in both modes.
- Preview with `python3 -m http.server` in the repo root.
- Gallery artifact slug: `58ee01ba-4828-4d9f-8862-b7edb9bf42e6`. Republish it
  with `publish_files`, sending each repo file at its repo path (`index.html`,
  `foundation/base.css`, `designs/index.json`, `designs/<id>/*`).
- Don't change `foundation/base.css` for one design; changes there affect all.
- Every design gets both: the repo design (with its preview artifact and a
  place in the gallery) AND a Claude Design System artifact (type slug
  `23336be2-ea67-47fa-abc1-ead8c645a326`). Fill it from the repo: tokens in
  both modes, fonts, spacing, radii, a live preview and guidelines for every
  `base.css` and `extras.css` component, pixel icons as assets, and the
  `design.json` guidance in its README. Record its slug and link in
  `design.json` as `"designSystem": {"slug", "url"}` (replacing the copied
  Starter one) and in the README table.
- The repo is the main copy. When a design's tokens, extras or guidance
  change, refresh its Design System artifact in the same thread.

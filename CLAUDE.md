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
- Live style: `live.json` maps slots (`current`, ...) to design ids;
  `.github/workflows/publish-live.yml` builds `npm/dist/` with
  `scripts/build-live.mjs` and publishes npm package `paint-room`, served at
  `cdn.jsdelivr.net/npm/paint-room@1/<slot>.css` and `.../designs/<id>.css`.
  Artifact CSP blocks raw GitHub, jsDelivr `/gh/` and GitHub Pages; npm via
  jsDelivr or unpkg is allowed. Include `live.json` when republishing the gallery.

# FlowDeck marketing site (GitHub Pages)

Live: https://thestreamic.github.io/FlowDeck/

## Why images broke before

`index.html` pointed at `../resources/...`. On GitHub Pages those files are **outside** the published site, so icons and screenshots 404. All site media now lives in `docs/media/` with relative paths like `media/hero.jpg`.

## Local preview

From the repo:

```bat
npx --yes serve docs
```

Open the URL shown (usually http://localhost:3000). Or open `docs/index.html` in a browser after media is present.

## Optional product video

Place a silent MP4 at:

`docs/media/demo.mp4`

The cinema play button will use it. Without it, play falls back to scrolling to Features.

## Deploy

If Pages is set to **Deploy from branch → /docs**:

1. Commit `docs/index.html` and `docs/media/*`
2. Push to the branch Pages uses (usually `main`)
3. Wait 1–2 minutes and hard-refresh https://thestreamic.github.io/FlowDeck/

If you publish a separate `gh-pages` branch, copy the **entire** `docs/` folder (including `media/`) to the branch root.

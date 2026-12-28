# mone.win

Under-construction landing page for **[mone.win](https://mone.win)**.

A simple single page listing the services currently running on the domain (`git.mone.win` and Nextcloud at `cloud.mone.win`), with a light/dark theme toggle. No trackers, no external scripts, no external links.

## Run locally

No build step is needed — the site works directly from the repository root:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Optional webpack build

Webpack produces a self-contained `dist/` folder if you want to deploy built files instead of the repository root:

```sh
npm install
npm test          # syntax checks for JS and webpack configs
npm run build     # outputs static site into dist/
npm start         # local webpack-dev-server
```

`HtmlWebpackPlugin` is configured with `inject: false`, so `dist/index.html` keeps the single `<script src="js/app.js" defer>` tag from `index.html`. `CNAME`, fonts, icons, and metadata are copied into `dist/` by `copy-webpack-plugin`.

## Project layout

- `index.html` — landing page markup and metadata
- `404.html` — self-contained not-found page in the same style
- `css/style.css` — layout, light/dark themes, and responsive rules
- `js/app.js` — light/dark theme toggle (vanilla JS, no dependencies)
- `icon.svg`, `icon.png`, `icon-512.png`, `favicon.ico` — site icons
- `img/og-cover.png` — social preview card (1200×630)
- `fonts/` — self-hosted Space Grotesk and JetBrains Mono (SIL Open Font License 1.1, license texts included)
- `CNAME` — GitHub Pages custom domain (`mone.win`)

## Deployment

GitHub Pages serves `index.html` directly from the repository root using `CNAME`. The contents of `dist/` can also be deployed to any static host.

## License

Code is MIT (see `LICENSE.txt`). Fonts are licensed under the SIL Open Font License 1.1 (see `fonts/OFL-*.txt`).

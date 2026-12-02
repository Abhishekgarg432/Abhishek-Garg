# Abhishek Garg, portfolio

This is the source for https://abhishekgarg432.github.io/Abhishek-Garg/. It's a static
site built with Vite and React, with self-hosted fonts and no animation libraries.

- `PRODUCT.md` covers who the site is for and the facts policy.
- `DESIGN.md` covers type, colour, motion and accessibility.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:5173/Abhishek-Garg/
npm run lint
npm run build    # outputs to dist/
npm run preview  # serves dist/ at http://localhost:4173/Abhishek-Garg/
```

## Publish to GitHub Pages

1. Push this folder to `https://github.com/Abhishekgarg432/Abhishek-Garg` on the `main`
   branch:

   ```bash
   git init
   git add .
   git commit -m "Portfolio site"
   git branch -M main
   git remote add origin https://github.com/Abhishekgarg432/Abhishek-Garg.git
   git push -u origin main --force
   ```

   `--force` replaces what is in the repo now. Leave it off if you'd rather merge.

2. In the repo, go to **Settings → Pages → Build and deployment** and set **Source** to
   **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` builds and deploys on every push to
   `main`. The site appears at https://abhishekgarg432.github.io/Abhishek-Garg/ once the
   run turns green, usually within a couple of minutes.

If you rename the repo, change `base` in `vite.config.js` and the favicon path in
`index.html` to match.

## Editing content

All text lives in `src/data.js`. Each fact there comes from the resume or a public repo
README, and nothing is invented. Illustrations live in `src/components/pictures.jsx`.
Each one is a pure function of the CSS variable `--e`, which the scroll engine sets from
the element's `data-ph` phase range.

# Portfolio

Personal site of Linh Nguyen (Nguyen Le Hoang Linh), full-stack developer in Da Nang.

Live: https://leon0102.github.io/portfolio/

React 19 + Vite. Animation uses [React Bits](https://reactbits.dev) components and [Motion](https://motion.dev).

## Layout

- `src/content.js`: every word, link and screenshot on the page
- `src/App.jsx`: the sections
- `src/styles.css`: design tokens at the top (colors, fonts, easing), then one block per section
- `src/reactbits/`: React Bits components copied from the registry (JS + CSS variants): SplitText, BlurText, RotatingText, CountUp, DotGrid, ScrollVelocity, TiltedCard, SpotlightCard, Magnet, ClickSpark
- `public/shots/`: 1440x820 screenshots of the live sites

## Run

```bash
npm install
npm run dev      # http://localhost:5173/portfolio/
npm run build    # output in dist/
```

## Deploy

Pushing to `main` runs `.github/workflows/pages.yml`, which builds the site and publishes `dist/` to GitHub Pages.

## Add a project

Save a 1440x820 screenshot in `public/shots/`, then add an entry to `pages` or `products` in `src/content.js`.

## Update a React Bits component

```bash
curl -s https://reactbits.dev/r/SplitText-JS-CSS.json
```

The JSON holds the files; replace the matching ones in `src/reactbits/`.

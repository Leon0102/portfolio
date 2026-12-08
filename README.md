# Portfolio

Personal site of Linh Nguyen (Nguyen Le Hoang Linh), full-stack developer in Da Nang.

Live: https://leon0102.github.io/portfolio/

Plain HTML, CSS and JavaScript with no build step. GitHub Pages serves the `main` branch.

- `index.html`: all content
- `style.css`: design tokens at the top (colors, fonts, easing), then one block per section
- `script.js`: scroll reveal, screenshot tabs, client rows, copy email
- `shots/`: 1440x820 screenshots of the live sites

## Preview

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Add a project

Take a 1440x820 screenshot of the top of the page, save it in `shots/`, and copy one `<article class="mini">` block in `index.html`.

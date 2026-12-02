# Jerin Jose: portfolio

Personal site of Jerin Jose, software engineer (backend). It's a static page with no build step, hosted on GitHub Pages at https://jerinjosevlh.github.io.

- `index.html`: all content. Search for `EDIT` to find each section (contact links, bio, story, experience, skills, blogs).
- `styles.css`: the page styles. Additions for this site are at the bottom.
- `script.js`: the Bio Default/Long switch and the live "years and months" count in Experience (calculated from `data-since="YYYY-MM"`).
- `favicon.svg`: the browser-tab icon.

The painting on the right is an inline SVG of Kottayam, Kerala, inside `<aside class="home-visual">`. Hover over it and the clouds drift and the palms sway.

Layout and base styles are adapted from [leerob.com](https://leerob.com).

## Preview locally
```
python3 -m http.server 8000   # then open http://localhost:8000
```

## Publish changes
Commit and push to `main`; GitHub Pages redeploys in about a minute.

# Personal website

Static site (plain HTML/CSS/JS, no build step) — works on GitHub Pages as-is.

## Filling it in

Search for `TODO` across the repo. Main places:

- `assets/js/site.js` — the `SITE` block at the top: your name, title, affiliation, social links, avatar & banner paths (shared by every page).
- `index.html`, `publications.html`, `fun.html`, `privacy.html` — page content.
- `assets/cv.pdf` — add your CV here; it is embedded on `cv.html`.
- `assets/img/` — placeholder images (`avatar.svg`, `banner.svg`, `project.svg`). Replace them, or add your own files and update the `src` paths.

Placeholder text is wrapped in `<span class="todo">…</span>` (shown with a light highlight). Remove the span when you fill it in.

## Colors

Defined as CSS variables at the top of `assets/css/style.css`:
`#90689d` links · `#c89933` accent · `#6895b8` icons/tags · `#9d96b8` share icons · `#dcb659` highlights.

## Preview locally

    python3 -m http.server 8000   # then open http://localhost:8000

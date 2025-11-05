# Aurora One — CSS 3D Clickable Flip Cards

A fully responsive, accessible set of 3D flip cards that promote a fictional product line "Aurora One" wireless headphones. Built with semantic HTML, modern CSS (with SCSS source provided), and a sprinkle of JS for click/keyboard flipping.

## Live Demo (GitHub Pages)
1. Create a new GitHub repo (public), e.g. `css-3d-aurora-flip-cards`.
2. Upload the files in this folder to the repo root (include the `.nojekyll` file).
3. In the repo: **Settings → Pages → Build and deployment → Source: Deploy from a branch**, then select `branch: main` and `/ (root)`.
4. Your site will be published at: `https://<your-username>.github.io/css-3d-aurora-flip-cards/`

> Tip: If Pages doesn't show, ensure the repo is public. If your org requires it, enable Pages in org settings.

## CodePen (for quick visualization)
- Create a new Pen.
- Paste the contents of `index.html` into the HTML panel (just the `<main>` part if preferred).
- Paste `styles.scss` into the CSS panel.
- In **Settings → CSS → CSS Preprocessor**, choose **SCSS**.
- Paste `script.js` into the JS panel.

## Features
- True 3D flip using `transform` + `preserve-3d` and smooth easing.
- Click or keyboard to flip (`Enter`/`Space`) and `Esc` to close.
- Closes when clicking outside or via the “Close all” button.
- Motion-safe: respects `prefers-reduced-motion`.
- Responsive grid using `minmax()` and `clamp()`.
- Accessible labels, `aria-expanded`, and focus outlines.
- Dark/light appearance via `prefers-color-scheme`.
- No external images: inline SVG + gradients for visual polish.

## File structure
```
.
├─ index.html
├─ styles.css
├─ styles.scss
├─ script.js
├─ assets/
├─ .nojekyll
├─ LICENSE
└─ README.md
```

## Customize
- Duplicate a `<article class="card">` block and adjust color classes and texts.
- Colors are defined per `.media--*` class.
- Update prices/features and CTAs as needed.
- Swap the inline SVG with product photography if you have assets.

## Attribution
MIT License. Designed for the Lime‑Light TechLead Internship task.

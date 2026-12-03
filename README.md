# Atelier Vera — Fashion Inspiration & Lookbook Website

A responsive, accessible fashion inspiration and outfit lookbook built with semantic HTML, CSS custom properties, and vanilla JavaScript. No build step required.

## Project Structure

- `index.html` — Semantic page structure, landmarks, hero showcase, filterable lookbook, seasonal capsule edit, wardrobe notes, and accessible outfit modal.
- `styles/main.css` — Warm minimalist editorial design system with `:root` theme tokens, responsive grids, keyboard focus rings, and `prefers-reduced-motion` support.
- `scripts/data.js` — All style categories, curated outfit data, color palettes, and seasonal capsule scenarios.
- `scripts/app.js` — Category/season/search filtering, `localStorage` saved looks board, accessible modal focus management, capsule tabs, and mobile menu drawer.
- `assets/images/` — Local editorial lookbook photography and vector silhouette plates.

## Customizing Content

1. **Add or edit outfits:** Open `scripts/data.js` and add objects to `ATELIER_DATA.outfits`.
2. **Swap images:** Place `.jpg`, `.png`, or `.svg` files in `assets/images/` and update the `image` property in `scripts/data.js`.
3. **Adjust colors or fonts:** Update the CSS custom properties under `:root` at the top of `styles/main.css`.

## Local Preview

Open `index.html` directly in your browser, or run a quick local static server from this folder:

```powershell
python -m http.server 8080
```

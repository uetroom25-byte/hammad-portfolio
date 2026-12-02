# Hammad Khan — Portfolio

A static site built with **Tailwind CSS v4** for styling, **GSAP 3 + ScrollTrigger** for animation, and **Lenis** for smooth scrolling.
GSAP and Lenis load from CDNs. Tailwind is compiled once into `styles.css`.

## Run it
```bash
npm install          # first time only (installs the Tailwind CLI)
npm run build        # compiles src/input.css -> styles.css
python3 -m http.server 8080   # then open http://localhost:8080
```
Use `npm run dev` while editing classes; it rebuilds `styles.css` on every save.
Deploy by uploading `index.html`, `styles.css`, `script.js` and `assets/` to any static host (GitHub Pages, Netlify, Vercel).

## Fill in your details
- **Email:** `data-email` on `<body>` in `index.html`. It's used everywhere on the page.
- **Photo:** `assets/hammad.jpg`, shown in grayscale. If the file is missing, `assets/portrait-placeholder.svg` is shown.
- **Placeholders:** search `index.html` and `script.js` for `[` to find every one.
- **Projects and timeline:** the `PROJECTS` and `TIMELINE` arrays at the top of `script.js`.
- **Skills:** the chip lists in the Tech Stack section of `index.html`.
- **Hero tagline phrases:** `data-phrases` on `#typed`, separated by `|`.
- **Theme tokens:** colours and fonts live in `src/input.css`. Run `npm run build` after changing them.

## Motion
- The portrait card flies from the hero into About and flips once. It's scrubbed to the scroll position, and only its transforms animate.
- Sections reveal as they enter the screen, the timeline line draws itself in, and folders lift on hover.
- **Click the crowd** in the footer, or focus it and press Enter, to make everyone walk; click again to stop. Each row walks at its own speed and loops seamlessly.
- With *reduce motion* switched on in the operating system, smooth scrolling and the card flight are turned off. Content fades in instead, and the crowd walks more slowly without bobbing.

The "Ask Assistant" button answers from the page's own content. It needs no API key and makes no network calls.

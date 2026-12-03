# Hammad Khan — Portfolio

A car-blueprint portfolio: monochrome paper, a drafting grid, and pencil car drawings cut from `assets/cars.png`.
Built with **Tailwind CSS v4**, **GSAP 3** (ScrollTrigger + MotionPathPlugin), **Lenis** smooth scrolling and **Three.js** (the 3D exploded wheel).
GSAP, Lenis and Three.js load from CDNs. Tailwind is compiled once into `styles.css`.

## Run it
```bash
npm install          # first time only (installs the Tailwind CLI)
npm run css          # compiles src/input.css -> styles.css
python3 -m http.server 8080   # then open http://localhost:8080
```
Use `npm run dev` while editing classes; it rebuilds `styles.css` on every save.

## Deploy (Vercel)
`npm run build` compiles `styles.css`, then `tools/build-site.mjs` copies only what the live site needs into `public/`: the HTML, CSS, JS, favicon and `assets/`, without the source drawings. Vercel serves that folder.
In Vercel, import the repo with **Application Preset: Other**, Root Directory `./`, and the Build, Output and Install fields left empty. Vercel then runs `npm install` and `npm run build` and serves `public/`. Every push to `main` redeploys.
Other static hosts work the same way: run `npm run build` and upload `public/`. `public/` is build output and is git-ignored.

## Fill in your details
- **Email:** `data-email` on `<body>` in `index.html`. It's used everywhere on the page.
- **Photo:** `assets/hammad.jpg`, shown in grayscale. If the file is missing, `assets/portrait-placeholder.svg` is shown.
- **Sample data:** the school, dates, projects, experience, internship and numbers are invented sample content. Replace them before sharing the site. They're in `index.html` (hero, About, Spec sheet, Contact) and in the `PROJECTS` and `TIMELINE` arrays in `script.js`. The GitHub link in Projects is `#` until you add your profile URL.
- **Projects and timeline:** the `PROJECTS` and `TIMELINE` arrays at the top of `script.js`.
- **Skills:** the chip lists in the Tech Stack section of `index.html`.
- **Hero tagline phrases:** `data-phrases` on `#typed`, separated by `|`.
- **Theme tokens:** colours and fonts live in `src/input.css`. Run `npm run css` after changing them.
- **Theme:** every visit opens in the light theme. The sun button switches to dark for the rest of that visit; nothing is saved. Scrollbars and the mobile browser bar colour follow the theme. The scrollbar colours are `--c-scroll` and `--c-scroll-hover` in `src/input.css`.

## Car art
`assets/cars/*.webp` are generated from `assets/cars.png` by `tools/crop-cars.py`. To regenerate them, run `pip install --user numpy pillow`, then `python3 tools/crop-cars.py`. For each drawing the script:
1. Paints out the poster's own labels (part names, headings, spec rows). The site's HTML captions replace them.
2. Upscales 4×: bicubic, then Lanczos, with edge-aware unsharp masking.
3. Firms up contours with an XDoG-style edge mask, so pencil strokes read crisp.
4. Removes the background with colour-to-alpha against the local paper colour. The paper becomes transparent, graphite stays as soft ink, and red accents keep their colour. Edges fade out.
5. Exports WebP with alpha at about 2× display size.

With `--esrgan`, the script upscales with Real-ESRGAN (`realesrgan-x4plus-anime`) instead. Unzip `realesrgan-ncnn-vulkan-20220424-windows.zip` from the Real-ESRGAN GitHub releases into `tools/bin/esr/` first; that folder is gitignored. This needs WSL with a Vulkan GPU.

The `.sketch` class needs no blending. In dark mode the drawings keep their light-mode colours and sit on a paper sheet (`.sheet` does the same for the 3D wheel canvas). The faint hero plates become soft paper vignettes. Dimension lines (`.dim`), figure captions (`.fig-cap`), callout tags and the title block (`.tblock`) are HTML and CSS, so they stay sharp at any size.

## Logo
The "HK" monogram is a slanted H and K on a near-black tile, with the red trim stripe from the car drawings underneath. `tools/make-logo.py` draws it from simple shapes and writes every size from the same geometry:
- `assets/logo/logo.svg`, also the SVG favicon
- `assets/logo/logo-mono.svg`, a colour-follows-text version for use on the page
- PNG icons in `assets/logo/` (512, 192, 180 Apple touch icon, 32)
- `favicon.ico` (16/32/48) at the site root

The mark is also inlined in the nav pill and the footer. Rerun the script after changing its shapes or colours.

## Loading intro
The first time the site opens in a browser tab, `loader.js` plays a short intro, about 5 seconds:
1. "HAMMAD KHAN" streaks in from the left.
2. An original sports coupe, built in Three.js in the same paper-and-ink style, assembles from its parts: chassis, wheels, engine, seats, body panels, cabin, glass, wing, splitter.
3. The car launches off to the right behind a red slash, "Loading complete" appears, and the page is revealed by a diagonal wipe as the hero animates in.

Sound: whooshes as the name streaks in, clanks and thunks as each part lands, a rumble as each wheel rolls in, a suspension thump, the footer's "vroom vroom" engine for the launch, a chime for "Loading complete" and a whoosh as the page wipes in. Everything is synthesised with the Web Audio API (`makeSfx()` in `loader.js`), so there are no audio files. Sound is always on, with no toggle. Browsers only allow sound after the visitor clicks, taps or presses a key, though, and on a first visit the intro plays before that. So the first click, tap or key press anywhere starts the sound, even one that skips the intro, and the sounds from then on play. Where the browser allows sound straight away, it plays from the start.

How it behaves:
- The loading bar waits for the page and its fonts, but never more than 2.5 s extra.
- **Skip intro**, Esc, Enter or a click jumps straight to the reveal.
- Reloading the same tab goes straight to the site. To replay the intro, open the site in a new tab, or run `sessionStorage.removeItem('hk-intro')` in the console and reload.
- With *reduce motion* on, no intro is shown.
- If Three.js can't load, the intro still plays without the car. If `loader.js` never runs, a safety timer in `index.html` removes the overlay after 5 s.

To turn the intro off, open the script in the `<head>` of `index.html` and change `intro = !sessionStorage.getItem('hk-intro') && …` to `intro = false`. The page then shows straight away, and `loader.js` removes the unused overlay.

## Motion
- **Spec sheet:** the car drives in from the right, brakes, and settles on its suspension.
- **Assembly:** the section pins while a Three.js wheel (`wheel.js`) comes apart along its axle into tyre, rim, disc, caliper and lug nuts. Each part lights up a step of how a build comes together. The scene renders only while on screen. Without WebGL, the `wheel-exploded` sketch is shown instead.
- **Experience:** a side-view car drives the race line using MotionPathPlugin, and lights each milestone as it passes (900px and wider).
- The portrait card flies from the hero into About and flips once. It's scrubbed to the scroll position, and only its transforms animate.
- Sections reveal as they enter the screen, the timeline line draws itself in, and folders lift on hover.
- **Footer:** click the ink illustration, or focus it and press Enter, to launch the car. It revs, puffs exhaust and drives off down the road, then rolls back into place. A "vroom vroom" engine sound plays with it: two throttle blips, then the launch with a gear change, fading as the car disappears. The sound is synthesised in the browser with the Web Audio API (`engineSound()` in `script.js`), so there is no audio file. It only plays when someone clicks, never on its own. The scene wipes up into view as you reach it, and the "HAMMAD." watermark drifts as you scroll. `tools/footer-car.py` splits `assets/a_wide_high_contrast_black_and_white_manga_ink_il.png` into three layers: `footer-scene.webp` (the car painted out), `footer-car.webp` and `footer-man.webp` (the man standing in front of the car). The footer shows them as a card up to 760px wide, and the files are exported at 1520px wide (760px for the small version). Rerun it if you replace the illustration, and adjust its `CAR` and `MAN` outlines to match.
- With *reduce motion* switched on in the operating system, smooth scrolling and the card flight are turned off. Content fades in instead, and the footer image shows without its reveal.

The "Ask Assistant" button answers from the page's own content. It needs no API key and makes no network calls.

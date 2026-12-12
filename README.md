# Brahmleen & Kunal — Wedding Invitation

A mobile-friendly wedding invitation website for Brahmleen Kaur and Kunal Sagar. The site brings together their event schedule, couple photographs, custom wedding illustrations, a live countdown, venue directions, and wedding music.

## How the site is built

This is a static website made with plain HTML, CSS, and JavaScript. It has no framework, package manager, build command, or server-side code. GitHub Pages can serve the files directly from the repository root.

- `index.html` contains the page content, event information, navigation, maps, images, and audio player.
- `style.css` controls the visual design, responsive mobile and desktop layouts, typography, and music control.
- `script.js` updates the wedding countdown, opens and closes the mobile menu, attempts to start the wedding music, and controls play/pause.
- `assets/` contains the illustrations and music used by the page.
- `photos/` contains the couple portraits.

Keep these paths and filenames together when you upload the project. The page refers to assets with relative paths.

## Images and music

- The couple portraits in `photos/` are the supplied real photographs.
- `assets/hero.jpg`, `assets/haldi.jpg`, `assets/mehendi.jpg`, `assets/sangeet.jpg`, `assets/wedding.jpg`, and `assets/vidai.jpg` are custom illustrations based on the visual plan.
- `assets/paath.jpg` is an additional illustration for Sukhmani Sahib Paath.
- `assets/chuda-chadhai.jpg` is a new Punjabi Chuda Chadhai ceremony illustration.
- `assets/share-preview.jpg` is the horizontal Open Graph image shown when the site link is shared in WhatsApp and other messaging or social apps.
- `assets/wedding-mashup.mp3` is the wedding song supplied for the site.

The Sangeet illustration is included as a visual asset only. No Sangeet event is listed because its details were not supplied. Invitation card images informed the event wording and visual direction; they are not displayed on the site.

The page attempts to autoplay the song and has a floating play/pause button. If a browser blocks audio autoplay, the first tap, touch-scroll, mouse-wheel, or keypress starts the song. The site also loads its fonts from Google Fonts; if those fonts cannot load, it falls back to system fonts.

## Preview on your computer

You can open `index.html` directly in a browser. For a local web preview, run a simple server from this folder:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser. To preview on a phone before publishing, open the computer’s local network address on the phone while both devices are on the same Wi-Fi.

## Publish with GitHub Pages

1. Upload the contents of this folder to the root of your GitHub repository. `index.html` should be at the repository root, beside `style.css` and `script.js`.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and `/ (root)`, then save.
5. Wait for GitHub Pages to finish deploying. The published site address appears in the Pages settings.

No GitHub repository changes or publishing were done as part of preparing these files.

## Updating the site

- Edit the invitation text, event times, addresses, or map links in `index.html`.
- If you change the GitHub Pages address or add a custom domain, update the canonical and Open Graph URLs in the `<head>` of `index.html`.
- The Moti Nagar Paath and Haldi directions currently use the coordinates `28.662253, 77.137513`.
- Celebration order: Sukhmani Sahib Paath (23 Dec), Mehendi (24 Dec), Haldi (25 Dec at 9:00 a.m.), and Chuda Chadhai Rasam (25 Dec at 10:30 a.m.).
- The countdown target is in `script.js`: 25 December 2026 at 8:00 p.m. India time.
- To change the song, replace `assets/wedding-mashup.mp3` with your audio file or update the `src` on the `<audio>` element in `index.html`.

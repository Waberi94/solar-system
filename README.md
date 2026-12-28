# Solar System

A static Vite site built with vanilla JavaScript, Three.js and Archivo Variable. Use Node.js 24 and npm.

## Run locally

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Select a globe or label to explore it. Drag horizontally to turn the view and use a wheel or pinch to zoom. Left and right move between worlds. Escape goes up one level.

## Build

```sh
npm run build
```

The resulting `dist/` directory is static. Serve it at the root of an HTTP or HTTPS site. Hash routes need no server rewrite rules. The NASA streams require an internet connection.
To serve it from a subfolder, pass the path: `npm run build -- --base /solar-system/`. Each push to `main` does this and publishes to GitHub Pages through `.github/workflows/pages.yml`.

## Verify

```sh
npm run check
npm run check -- --online
npx playwright install chromium
npm run screenshots
```

The offline check validates article fields, local assets, captions, counts and internal links. The online check uses curl to follow article sources and check video response headers. The browser suite exercises both layouts, real video playback and navigation, then saves evidence in `.screenshots/m2/`.

## Update the content

Each file under `src/data/articles/` exports a main article and a collection of satellites. Paragraph arrays preserve the intended reading order. Enter the URLs of primary sources on each article and their reader-facing labels in `src/data/sources.js`. Moon counts are in `src/data/library.js`. Update the dated snapshot in the directory and the reference counts in the check when a discovery is confirmed.

Physical inputs use kilometers and Earth days. Display orbits are compressed and keep their distance order. Mean moon gravity is estimated from the JPL gravitational parameter divided by the square of the mean radius. Irregular shapes can have large local variations. Illustrations and maps with missing coverage are identified in the articles. See `public/CREDITS.md` and `#/credits` for attribution.

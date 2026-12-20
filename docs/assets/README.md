# Images

All banner artwork is generated from [`scripts/make-banners.mjs`](../../scripts/make-banners.mjs):

- `banner-dark.svg` and `banner-light.svg` (1280 × 320 viewBox) are the dual-theme SVG banners at the top of the README.
- `social-preview.svg` (1280 × 640 viewBox) is the vector source for GitHub's social preview image.
- `social-preview.png` (1280 × 640) is the raster export uploaded by hand in the repository's Settings under Social preview (GitHub does not read it from this folder automatically; remake and upload it whenever the banner changes).

Regenerate the SVG banners (no external tools required):

```sh
node scripts/make-banners.mjs
```

Regenerate the SVG banners and `social-preview.png` (requires `rsvg-convert`, `resvg`, or headless Chrome/Chromium via `CHROME_BIN` or `PATH`):

```sh
node scripts/make-banners.mjs --png
```

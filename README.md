# Smart Image Downloader: Bulk Image Downloader, Honest Limits

A Manifest V3 Chrome extension sketch: scan a page for image addresses in image tags, responsive source sets, lazy attributes, and CSS backgrounds, review a thumbnail gallery, deselect, and bulk save with the browser downloads API. Useful collector. Not yet smart.

Write-up with honest limits: https://muhammadrauf.com/smart-image-downloader-bulk-image-download/

## Honest scope first

This is an educational sketch, not a verified high-res set. Read this before trusting the gallery count.

- No AI classifier exists. Filtering is six blocked words, icon, logo, pixel, banner, ad, tracker, matched as substrings anywhere in the address. Ad hides inside download, shadow, cascade, road, and header, so legitimate photographs vanish silently. Hidden images are never shown or counted.
- Image size is never measured. No natural width, height, file size, or aspect ratio check, so the high-res status line is a label, not a measurement. Tiny spacers with clean names pass, tracking pixels pass when their address avoids the six words.
- Every responsive candidate is added, so one photograph at four widths becomes four cards and four downloads. Exact duplicates are removed, query and crop variants are not merged. Current source is ignored, one lazy attribute is read, image tag source sets are skipped.
- Deep scraping stops at the surface. Pseudo element backgrounds, shadow DOM, frames, canvas, video posters, and network requests are missed. Every element gets a computed style lookup, and the background pattern breaks on parentheses in filenames.
- Repeated scans inject the content script again and stack duplicate listeners. On restricted pages injection failure is never checked, and the popup wrongly reports no large images found.
- The gallery loads every image full size to draw thumbnails. Cards show no filename, dimensions, size, or format, everything starts selected, there is no select none or invert, and cards are not keyboard reachable.
- Downloading is fire and forget. No folder choice, filename pattern, progress, completion count, failure list, or retry. Blob, signed, and data addresses fail silently. Status never moves past downloading.
- Dummy eleven byte icon, no tests. Respect copyright and site terms, bulk saving does not grant reuse rights.

## What is genuinely good

- Narrow permissions: downloads, active tab, scripting, no run everywhere host access.
- CSS background reading catches hero images plain tag scrapers miss.
- Relative addresses are resolved, exact duplicates removed, deselection before saving.
- Downloads API avoids canvas tainting.

## Installation

```bash
git clone https://github.com/muhammadrauf786/Smart-Image-Downloader.git
cd Smart-Image-Downloader
# Open the extensions page in Chrome, enable Developer mode,
# choose Load unpacked, and select this folder.
```

## Usage

Open an image page, click the extension, scan, deselect unwanted cards, then download selected. Verify the saved set by hand, the filter deletes by spelling.

## Testing

No tests exist in this repository. Shadow filenames, downloads folders, source sets, restricted pages, and download failures are unverified by automation.

No browser, extension, website, or download was run in the 27 December 2026 check. This README is based on a static trace of the committed source.

## Build order

1. Measure natural width, height, and format, filter on real size.
2. Keep the largest responsive candidate, merge query variants.
3. Token based blocked words with an excluded view and override.
4. Current source, lazy attributes, pseudo elements, video posters.
5. Injection error reporting, no duplicate listeners.
6. Filename, dimensions, and size per card, lazy previews, keyboard cards.
7. Chosen folder, filename pattern, progress, failure list, retry, tests.

## Disclaimer

Downloading an image does not grant rights to reuse it. Check copyright and site terms before bulk saving.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Measurement comes before wider automation.

## License

MIT, see [LICENSE](LICENSE).

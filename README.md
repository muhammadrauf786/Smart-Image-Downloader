# Smart Image Downloader

A Design Utility Chrome Extension for downloading multiple images from a website seamlessly. It finds images hidden in CSS backgrounds, `<picture>` tags, and lazy-loaded attributes, and intelligently filters out ad banners, tracking pixels, and tiny logos.

## Features
- **Deep Scraping:** Scrapes `<img>`, `<source>`, and computed CSS `background-image` styles.
- **Heuristic AI Filtering:** Automatically ignores URLs containing keywords like "icon", "banner", "ad", and ignores small data-URIs or SVG logos.
- **Bulk Downloading:** Displays a clean grid popup where you can deselect unwanted images, then bulk downloads them using the native `chrome.downloads` API (bypassing canvas CORS issues).

## Setup & Installation
1. Clone this repository.
2. Open Chrome and go to `chrome://extensions/`.
3. Enable "Developer mode" in the top right.
4. Click "Load unpacked" and select this project directory.

## Usage
- Go to any image-heavy site (like Pinterest or a portfolio).
- Click the extension icon and hit **Scan Page for Images**.
- Review the gallery in the popup and click **Download Selected**.

> **White-Hat Educational Disclaimer:** This extension is for educational and productivity purposes only. All code is ethical and complies with GitHub's TOS. Please respect copyright laws when downloading images.

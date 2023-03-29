# Product Requirements Document (PRD)

**Project Title:** Smart Image Downloader
**Category:** Chrome Extensions - AI Productivity
**Target Audience:** Web Designers, Pinterest Users.

## 1. Executive Summary & Objective
Downloading images from websites is annoying when they are buried in CSS backgrounds or protected by overlay divs. The "Smart Image Downloader" scans the entire DOM and Network tab for image assets. Using a local lightweight AI classifier (or keyword heuristics), it filters out tiny icons and ads, presenting the user with a clean gallery of only the "main" high-res images to download in one click.

## 2. Core Features & Capabilities
- **Deep Scraping:** The content script finds `<img src>`, `<picture>`, and CSS `background-image: url()` attributes.
- **AI Filtering:** Filters images based on aspect ratio, size, and semantic filenames (e.g., ignoring `pixel.gif` or `ad_banner.jpg`).
- **Bulk Download:** Uses the `chrome.downloads` API to save multiple images to a specific local folder simultaneously.

## 3. Technical Specifications & Architecture
- **Language:** HTML, CSS, JavaScript (ES6+).
- **Paradigm:** Chrome Extension V3.
- **Dependencies:** None (Pure Vanilla JS, Chrome Extension API).

### 3.1 Required Directory Structure
```text
Smart_Image_Downloader/
├── Smart_Image_Downloader_PRD.md
├── README.md
├── manifest.json
├── background.js
├── popup.html
├── popup.js
├── .gitignore
├── LICENSE
├── assets/
│   └── icon.png
└── scripts/
    └── content.js
```

## 4. Organic Git & Anti-Bot Strategy
- **README Style:** "Design Utility" style.
- **Commit Strategy (Backdating Script):**
  - **Commit 1:** Message: `Setup Smart Image Downloader`.
  - **Commit 2:** Message: `Add comprehensive DOM and CSS background scraper`.
  - **Commit 3:** Message: `Integrate chrome.downloads API for bulk saving`.

## 5. Security & Edge Cases
- **CORS Canvassing:** To download images hosted on CDNs, the script might run into CORS blocks if it tries to draw them to a `<canvas>`. The extension must rely on `chrome.downloads.download({url: ...})` which handles cross-origin saving cleanly without canvas tainting.

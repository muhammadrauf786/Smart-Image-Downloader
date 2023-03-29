chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'scrapeImages') {
    const images = new Set();

    document.querySelectorAll('img').forEach(img => {
      if (img.src) images.add(img.src);
      if (img.dataset.src) images.add(img.dataset.src);
    });

    document.querySelectorAll('source').forEach(src => {
      if (src.srcset) {
        const urls = src.srcset.split(',').map(s => s.trim().split(' ')[0]);
        urls.forEach(u => images.add(u));
      }
    });

    const elements = document.querySelectorAll('*');
    for (let i = 0; i < elements.length; i++) {
      const el = elements[i];
      let bg = window.getComputedStyle(el).backgroundImage;
      if (bg && bg !== 'none') {
        const matches = bg.match(/url\(['"]?(.*?)['"]?\)/g);
        if (matches) {
          matches.forEach(m => {
            const urlMatch = m.match(/url\(['"]?(.*?)['"]?\)/);
            if (urlMatch && urlMatch[1]) {
              images.add(urlMatch[1]);
            }
          });
        }
      }
    }

    const validUrls = [];
    const blockwords = ['icon', 'logo', 'pixel', 'banner', 'ad', 'tracker'];

    images.forEach(url => {
      let absoluteUrl;
      try {
        absoluteUrl = new URL(url, window.location.href).href;
      } catch (e) {
        return;
      }

      if (absoluteUrl.startsWith('data:image')) {
        if (absoluteUrl.length < 5000) return; 
      }

      const lowerUrl = absoluteUrl.toLowerCase();
      
      if (blockwords.some(w => lowerUrl.includes(w))) return;
      if (lowerUrl.endsWith('.svg')) return;

      validUrls.push(absoluteUrl);
    });

    sendResponse({ images: validUrls });
  }
  return true;
});

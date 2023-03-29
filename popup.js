document.addEventListener('DOMContentLoaded', () => {
  const scanBtn = document.getElementById('scanBtn');
  const downloadBtn = document.getElementById('downloadBtn');
  const statusEl = document.getElementById('status');
  const galleryEl = document.getElementById('gallery');
  
  let foundImages = [];
  let selectedIndices = new Set();

  scanBtn.addEventListener('click', () => {
    statusEl.innerText = "Scanning page...";
    scanBtn.disabled = true;
    galleryEl.innerHTML = '';
    foundImages = [];
    selectedIndices.clear();
    downloadBtn.style.display = 'none';

    chrome.tabs.query({active: true, currentWindow: true}, (tabs) => {
      chrome.scripting.executeScript({
        target: {tabId: tabs[0].id},
        files: ['scripts/content.js']
      }, () => {
        chrome.tabs.sendMessage(tabs[0].id, { action: 'scrapeImages' }, (res) => {
          scanBtn.disabled = false;
          if (res && res.images && res.images.length > 0) {
            foundImages = res.images;
            statusEl.innerText = `Found ${foundImages.length} high-res images.`;
            renderGallery();
            downloadBtn.style.display = 'block';
          } else {
            statusEl.innerText = "No large images found.";
          }
        });
      });
    });
  });

  function renderGallery() {
    galleryEl.innerHTML = '';
    foundImages.forEach((url, i) => {
      selectedIndices.add(i); 
      const card = document.createElement('div');
      card.className = 'img-card selected';
      
      const img = document.createElement('img');
      img.src = url;
      img.title = url.split('/').pop();
      
      card.appendChild(img);
      card.addEventListener('click', () => {
        if (selectedIndices.has(i)) {
          selectedIndices.delete(i);
          card.classList.remove('selected');
        } else {
          selectedIndices.add(i);
          card.classList.add('selected');
        }
        updateDownloadBtn();
      });
      
      galleryEl.appendChild(card);
    });
    updateDownloadBtn();
  }

  function updateDownloadBtn() {
    downloadBtn.innerText = `Download Selected (${selectedIndices.size})`;
    downloadBtn.disabled = selectedIndices.size === 0;
  }

  downloadBtn.addEventListener('click', () => {
    const urlsToDownload = Array.from(selectedIndices).map(i => foundImages[i]);
    chrome.runtime.sendMessage({ action: 'downloadImages', urls: urlsToDownload });
    statusEl.innerText = "Downloading...";
  });
});

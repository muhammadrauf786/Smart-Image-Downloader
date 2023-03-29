chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'downloadImages') {
    request.urls.forEach(url => {
      chrome.downloads.download({
        url: url,
        conflictAction: 'uniquify',
        saveAs: false
      });
    });
  }
});

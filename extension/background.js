chrome.action.onClicked.addListener(async (tab) => {
  if (!/facebook\.com\/.*following/.test(tab.url || '')) {
    await chrome.tabs.update(tab.id, { url: 'https://www.facebook.com/me/following' });
    return; // click the icon again once the list has loaded
  }
  chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ['unfollow.js'] });
});

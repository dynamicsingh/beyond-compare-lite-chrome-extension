// MV3 service worker. The File System Access API does not work here (no DOM),
// so the worker's only job is to open (or re-focus) the full-page app on click.
// Uses no chrome permissions: tabs.query/update/create and windows.update do not
// require the "tabs" permission, and the extension can always open its own pages.

chrome.action.onClicked.addListener(async () => {
  const appUrl = chrome.runtime.getURL("app.html");

  // Re-focus an existing app tab if one is open (own-page URLs are visible
  // without the "tabs" permission); otherwise create a new one.
  const tabs = await chrome.tabs.query({});
  const existing = tabs.find((t) => t.url === appUrl);

  if (existing?.id != null) {
    await chrome.tabs.update(existing.id, { active: true });
    if (existing.windowId != null) {
      await chrome.windows.update(existing.windowId, { focused: true });
    }
    return;
  }

  await chrome.tabs.create({ url: appUrl });
});

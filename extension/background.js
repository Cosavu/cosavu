// Background service worker
// Currently just a placeholder to keep the extension active if needed
// and handle installation events.

chrome.runtime.onInstalled.addListener(() => {
    console.log("Save Energy Extension Installed");
});

// Listener for messages if we need to coordinate between popup and content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.type === "PING") {
        sendResponse({ status: "ALIVE" });
    }
});

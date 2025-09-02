// Format Azure DevOps work item URL from board URL
async function formatAndCopyURL(url) {
	if(url.includes("_boards/board") && url.includes("workitem=")){
		var workItemId = url.split("workitem=")[1];
		var baseDirectory = url.split("_boards/board")[0];
		url = `${baseDirectory}_workitems/edit/${workItemId}`;
				try {
			await chrome.scripting.executeScript({
				target: {tabId: tab.id},
				func: (url) => navigator.clipboard.writeText(url),
				args: [url]
			});
		} catch (err) {
			// No-op on error
		}
	}
}

// Create a context menu item
chrome.runtime.onInstalled.addListener(() => {
	chrome.contextMenus.create({
		id: "copyTabUrl",
		title: "Copy Active Tab URL",
		contexts: ["all"]
	});
});

// Handle context menu click
chrome.contextMenus.onClicked.addListener(async (info, tab) => {
	if (info.menuItemId === "copyTabUrl" && tab && tab.url) {
		formatAndCopyURL(tab.url);
	}
});


document.addEventListener('copy', async (event) => {
  const selection = document.getSelection().toString();
  formatAndCopyURL(selection);
});
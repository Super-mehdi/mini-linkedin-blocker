browser.webRequest.onBeforeRequest.addListener(
	function(){
		return {
			redirectUrl: browser.runtime.getURL("blocked.html")
		};
	},
	{ urls: ["*://*.linkedin.com/*"]},
	["blocking"]
);

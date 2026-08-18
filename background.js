browser.commands.onCommand.addListener((command, tab) => {
    if (command === "run-extension") {
        browser.tabs.sendMessage(tab.id, { type: "RUN_EXTENSION" });
    }
});
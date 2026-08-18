let title = null;
let content = null;

async function handleExtraction(event) {
    const clickedElement = event.target;
    if (title === null) {
        title = clickedElement.innerText;
        return;
    } else {
        if (clickedElement.tagName == "DIV") {
            content = '';
            for (child of clickedElement.children) {
                content += `${child.innerText}\n`;
            }
        } else {
            content = clickedElement.innerText;
        }
        const url = window.location.href;
        title = title.replace('"', "'");
        content = content.replace('"', "'");
        command = `python ./application.py add "${url}" "${title}" "${content}"`;
        console.log(command);
        await copyToClipboard(command);
        document.removeEventListener("click", clickHandler, true);
        notify(`Done with ${title}!`)
        title = null;
        content = null;
    }
}

const clickHandler = async (event) => {
    await handleExtraction(event);
};

browser.runtime.onMessage.addListener((msg) => {
    if (msg.type === "RUN_EXTENSION") {
        notify("Started");
        document.addEventListener("click", clickHandler, true);
    }
})
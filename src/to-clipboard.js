async function copyToClipboard(text) {
    await navigator.clipboard.writeText(text);
    console.log("Copied to clipboard");
}
function notify(msg) {
    const div = document.createElement("div");
    div.textContent = msg;
    Object.assign(div.style, {
        position: "fixed",
        top: "20px",
        right: "20px",
        background: "#333",
        color: "#fff",
        padding: "10px 15px",
        borderRadius: "6px",
        zIndex: 999999,
        fontSize: "14px"
    });
    document.body.appendChild(div);
    setTimeout(() => div.remove(), 2000);
}
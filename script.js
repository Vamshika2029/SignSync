
function translateText() {

    const text = document
        .getElementById("userText")
        .value.trim();

    const result = document
        .getElementById("result");

    const avatar = document
        .getElementById("avatar");

    if (text === "") {
        result.innerText =
            "Please enter a sentence first.";

        return;
    }

    result.innerText =
        "Your input: " + text;

    avatar.innerHTML = `
        <h3>Translation Request Received!</h3>
        <p>Entered sentence: ${escapeHTML(text)}</p>
        <p>Sign language animation
        will be displayed here.</p>
    `;
}

function escapeHTML(value) {
    const element = document.createElement("div");
    element.textContent = value;
    return element.innerHTML;
}

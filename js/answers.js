
let year = document.getElementById("year");
if (year) {
    year.textContent = new Date().getFullYear();
}

function setupAnswerForm(inputId, buttonId, listId) {
    let input = document.getElementById(inputId);
    let button = document.getElementById(buttonId);
    let list = document.getElementById(listId);

    if (!input || !button || !list) {
        return;
    }

    button.addEventListener("click", function () {
        let text = input.value.trim();

        if (text === "") {
            alert("Please write something first!");
            return;
        }

        let item = document.createElement("li");
        item.textContent = text;
        list.appendChild(item);
        input.value = "";
    });
}

setupAnswerForm("answer-input", "answer-btn", "answer-list");
setupAnswerForm("recommendation-input", "recommendation-btn", "recommendation-list");
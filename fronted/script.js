
const display = document.getElementById("display");

function addValue(value) {
    if (display.value === "Error") {
        display.value = "";
    }
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function squareRoot() {
    const number = Number(display.value);

    if (display.value.trim() === "" || number < 0) {
        display.value = "Error";
        return;
    }

    display.value = Math.sqrt(number);
}

function squareNumber() {
    const number = Number(display.value);

    if (display.value.trim() === "") return;

    display.value = number * number;
}

async function saveHistory(expression, result) {
    try {
        await fetch("http://127.0.0.1:5000/history", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ expression, result })
        });

        loadHistory();
    } catch (error) {
        console.error("History error:", error);
    }
}

function calculate() {
    const expression = display.value;

    try {
        if (!/^[0-9+\-*/.()% ]+$/.test(expression)) {
            throw new Error("Invalid input");
        }

        const result = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid calculation");
        }

        display.value = result;
        saveHistory(expression, result);

    } catch (error) {
        display.value = "Error";
    }
}

async function loadHistory() {
    const historyList = document.getElementById("historyList");
    if (!historyList) return;

    try {
        const response = await fetch(
            "http://127.0.0.1:5000/history"
        );

        const history = await response.json();
        historyList.innerHTML = "";

        if (history.length === 0) {
            historyList.textContent = "No history yet.";
            return;
        }

        history.forEach(item => {
            const entry = document.createElement("p");
            entry.textContent =
                item.expression + " = " + item.result;
            historyList.appendChild(entry);
        });

    } catch (error) {
        historyList.textContent = "History unavailable";
    }
}

async function clearHistory() {
    try {
        await fetch("http://127.0.0.1:5000/history", {
            method: "DELETE"
        });

        loadHistory();
    } catch (error) {
        console.error(error);
    }
}

window.addEventListener("DOMContentLoaded", loadHistory);

// Dark and Light Theme
function toggleTheme() {
    document.body.classList.toggle("light-theme");

    const button = document.getElementById("themeToggle");

    if (document.body.classList.contains("light-theme")) {
        button.textContent = "🌙 Dark Mode";
    } else {
        button.textContent = "☀️ Light Mode";
    }
}

// Keyboard Support
document.addEventListener("keydown", function (event) {
    const key = event.key;

    if (/^[0-9]$/.test(key)) {
        addValue(key);
    }
    else if (["+", "-", "*", "/", ".", "%", "(", ")"].includes(key)) {
        addValue(key);
    }
    else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    }
    else if (key === "Backspace") {
        deleteLast();
    }
    else if (key === "Escape") {
        clearDisplay();
    }
});
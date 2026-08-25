const display = document.getElementById("display");

// Display में value जोड़ने के लिए
function appendValue(value) {
    display.value += value;
}

// Display साफ करने के लिए
function clearDisplay() {
    display.value = "";
}

// एक-एक character हटाने के लिए
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Result निकालने के लिए
function calculate() {
    try {
        if (display.value === "") {
            return;
        }

        display.value = eval(display.value);

    } catch (error) {
        display.value = "Error";
    }
}

// Keyboard Support
document.addEventListener("keydown", function(event) {

    const key = event.key;

    if ((key >= "0" && key <= "9") ||
        key === "+" ||
        key === "-" ||
        key === "*" ||
        key === "/" ||
        key === "." ||
        key === "%") {

        appendValue(key);
    }

    else if (key === "Enter") {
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
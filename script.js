const display = document.querySelector(".display");
const numberButtons = document.querySelectorAll("[data-number]");
const operatorButtons = document.querySelectorAll("[data-operator]");
const clearButton = document.querySelector('[data-action="clear"]');
const equalsButton = document.querySelector('[data-action="equals"]');
const decimalButton = document.querySelector('[data-action="decimal"]');

let currentInput = "0";
let previousInput = null;
let operator = null;
let shouldResetDisplay = false;

numberButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const number = button.dataset.number;
        appendNumber(number);
    });
});

function appendNumber(number) {
    if (shouldResetDisplay) {
        currentInput = "";
        shouldResetDisplay = false;
    }

    if (currentInput === "0" && number === "0") return;

    if (currentInput === "0" && number !== "0") {
        currentInput = number;
    } else {
        currentInput += number;
    }

    updateDisplay();
}

function updateDisplay() {
    display.textContent = currentInput;
}

clearButton.addEventListener("click", clear);

function clear() {
    currentInput = "0";
    previousInput = null;
    operator = null;
    shouldResetDisplay = false;
    updateDisplay();
}

decimalButton.addEventListener("click", appendDecimal);

function appendDecimal() {
    if (shouldResetDisplay) {
        currentInput = "0";
        shouldResetDisplay = false;
    }

    if (!currentInput.includes(".")) {
        currentInput += ".";
        updateDisplay();
    }
}

operatorButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const op = button.dataset.operator;
        handleOperator(op);
    });
});

function handleOperator(op) {
    if (operator !== null && !shouldResetDisplay) {
        calculate();
    }

    previousInput = currentInput;
    operator = op;
    shouldResetDisplay = true;
}

equalsButton.addEventListener("click", calculate);

function calculate() {
    if (operator === null || previousInput === null) return;

    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);

    let result = operate(operator, prev, current);

    if (result === Infinity || result === -Infinity) {
        currentInput = "What are you doing?! You can't divide by 0!";
        previousInput = null;
        operator = null;
        shouldResetDisplay = true;
        updateDisplay();
        return;
    }

    result = Math.round(result * 100000000) / 100000000;

    currentInput = result.toString();
    operator = null;
    previousInput = null;
    shouldResetDisplay = true;
    updateDisplay();
}

function add(a, b) {
    return a + b;
}
function subtract(a, b) {
    return a - b;
}
function multiply(a, b) {
    return a * b;
}
function divide(a, b) {
    return a / b;
}

function operate(operator, a, b) {
    switch (operator) {
        case "+":
            return add(a, b);
            break;
        case "-":
            return subtract(a, b);
            break;
        case "*":
            return multiply(a, b);
            break;
        case "/":
            return divide(a, b);
            break;
        default:
            return null;
    }
}

console.log(operate("+", 5, 3));
console.log(operate("*", 4, 7));
console.log(operate("/", 10, 2));

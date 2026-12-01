// Get the HTML elements used by the calculator.
const firstNumberInput = document.getElementById("firstNumber");
const secondNumberInput = document.getElementById("secondNumber");
const resultDisplay = document.getElementById("result");

const addButton = document.getElementById("addButton");
const subtractButton = document.getElementById("subtractButton");
const multiplyButton = document.getElementById("multiplyButton");
const divideButton = document.getElementById("divideButton");
const clearButton = document.getElementById("clearButton");

// Read and validate both numbers before performing an operation.
function getInputNumbers() {
    const firstValue = firstNumberInput.value.trim();
    const secondValue = secondNumberInput.value.trim();

    if (firstValue === "" || secondValue === "") {
        resultDisplay.textContent = "Please enter both numbers.";
        return null;
    }

    const firstNumber = Number(firstValue);
    const secondNumber = Number(secondValue);

    if (!Number.isFinite(firstNumber) || !Number.isFinite(secondNumber)) {
        resultDisplay.textContent = "Please enter valid numbers.";
        return null;
    }

    return { firstNumber, secondNumber };
}

// Display the calculated answer on the webpage.
function displayResult(answer) {
    resultDisplay.textContent = String(answer);
}

// Addition
function addNumbers() {
    const numbers = getInputNumbers();

    if (numbers === null) {
        return;
    }

    const answer = numbers.firstNumber + numbers.secondNumber;
    displayResult(answer);
}

// Subtraction
function subtractNumbers() {
    const numbers = getInputNumbers();

    if (numbers === null) {
        return;
    }

    const answer = numbers.firstNumber - numbers.secondNumber;
    displayResult(answer);
}

// Multiplication
function multiplyNumbers() {
    const numbers = getInputNumbers();

    if (numbers === null) {
        return;
    }

    const answer = numbers.firstNumber * numbers.secondNumber;
    displayResult(answer);
}

// Division
function divideNumbers() {
    const numbers = getInputNumbers();

    if (numbers === null) {
        return;
    }

    if (numbers.secondNumber === 0) {
        resultDisplay.textContent = "Error: Cannot divide by zero.";
        return;
    }

    const answer = numbers.firstNumber / numbers.secondNumber;
    displayResult(answer);
}

// Reset both input fields and the result message.
function clearCalculator() {
    firstNumberInput.value = "";
    secondNumberInput.value = "";
    resultDisplay.textContent = "Your result will appear here.";
    firstNumberInput.focus();
}

// Connect each button to its corresponding function.
addButton.addEventListener("click", addNumbers);
subtractButton.addEventListener("click", subtractNumbers);
multiplyButton.addEventListener("click", multiplyNumbers);
divideButton.addEventListener("click", divideNumbers);
clearButton.addEventListener("click", clearCalculator);

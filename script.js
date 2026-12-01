const first = document.getElementById("firstNumber");
const second = document.getElementById("secondNumber");
const result = document.getElementById("result");

// Get and validate the two input numbers.
function getNumbers() {
  if (first.value.trim() === "" || second.value.trim() === "") {
    result.textContent = "Please enter both numbers.";
    return null;
  }

  const a = Number(first.value);
  const b = Number(second.value);

  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    result.textContent = "Please enter valid numbers.";
    return null;
  }
  return [a, b];
}

function addNumbers() {
  const n = getNumbers();
  if (n) result.textContent = n[0] + n[1];
}

function subtractNumbers() {
  const n = getNumbers();
  if (n) result.textContent = n[0] - n[1];
}

function multiplyNumbers() {
  const n = getNumbers();
  if (n) result.textContent = n[0] * n[1];
}

function divideNumbers() {
  const n = getNumbers();
  if (!n) return;
  if (n[1] === 0) {
    result.textContent = "Error: Cannot divide by zero.";
    return;
  }
  result.textContent = n[0] / n[1];
}

function clearCalculator() {
  first.value = "";
  second.value = "";
  result.textContent = "Your result will appear here.";
}

document.getElementById("addButton").addEventListener("click", addNumbers);
document.getElementById("subtractButton").addEventListener("click", subtractNumbers);
document.getElementById("multiplyButton").addEventListener("click", multiplyNumbers);
document.getElementById("divideButton").addEventListener("click", divideNumbers);
document.getElementById("clearButton").addEventListener("click", clearCalculator);

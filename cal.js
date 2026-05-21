window.onload=function(){
let display = document.getElementById("display");
let firstNumber = "";
let secondNumber = "";
let operator = "";
}

function appendValue(value) {
    display.value += value;
}
function clearValue() {
    display.value = display.value.slice(0, -1);
}
function clearDisplay() {
    display.value = "";
    firstNumber = "";
    secondNumber = "";
    operator = "";
}

function calculate() {
    let expression = display.value;

    if (expression.includes("+")) {
        let parts = expression.split("+");
        firstNumber = parseFloat(parts[0]);
        secondNumber = parseFloat(parts[1]);
        display.value = firstNumber + secondNumber;
    }

    else if (expression.includes("-")) {
        let parts = expression.split("-");
        firstNumber = parseFloat(parts[0]);
        secondNumber = parseFloat(parts[1]);
        display.value = firstNumber - secondNumber;
    }

    else if (expression.includes("*")) {
        let parts = expression.split("*");
        firstNumber = parseFloat(parts[0]);
        secondNumber = parseFloat(parts[1]);
        display.value = firstNumber * secondNumber;
    }

    else if (expression.includes("/")) {
        let parts = expression.split("/");
        firstNumber = parseFloat(parts[0]);
        secondNumber = parseFloat(parts[1]);

        if (secondNumber === 0) {
            display.value = "Error";
        } else {
            display.value = firstNumber / secondNumber;
        }
    }

    else if (expression.includes("%")) {
        let parts = expression.split("%");
        firstNumber = parseFloat(parts[0]);
        secondNumber = parseFloat(parts[1]);
        display.value = firstNumber % secondNumber;
    }
}
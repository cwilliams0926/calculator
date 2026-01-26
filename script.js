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
    if(b != 0)
        return a / b;
    else
        return "ERROR";
}

function operate(firstNum, operator, secondNum) {
    let result;

    switch(operator) {
        case "+":
            result = add(firstNum, secondNum);
            break;
        case "-":
            result = subtract(firstNum, secondNum);
            break;
        case "*":
            result = multiply(firstNum, secondNum);
            break;
        case "/":
            result = divide(firstNum, secondNum);
            break;
        default:
            console.log("Invalid operator");
    }
    return result;
}

const MAX_LENGTH = 15;

// Select each button
let calcDisplay = document.querySelector(".display");

const clearButton = document.querySelector("#clear-button");
const deleteButton = document.querySelector("#del-button");
const addButton = document.querySelector("#add-button");

const sevenButton = document.querySelector("#seven-button");
const eightButton = document.querySelector("#eight-button");
const nineButton = document.querySelector("#nine-button");
const subtractButton = document.querySelector("#subtract-button");

const fourButton = document.querySelector("#four-button");
const fiveButton = document.querySelector("#five-button");
const sixButton = document.querySelector("#six-button");
const multiplyButton = document.querySelector("#multiply-button");

const oneButton = document.querySelector("#one-button");
const twoButton = document.querySelector("#two-button");
const threeButton = document.querySelector("#three-button");
const divideButton = document.querySelector("#divide-button");

const zeroButton = document.querySelector("#zero-button");
const decimalButton = document.querySelector("#decimal-button");
const equalButton = document.querySelector("#equal-button");

// Add event listener to each number
zeroButton.addEventListener("click", () => {
    if(calcDisplay.textContent == "ERROR")
        calcDisplay.textContent = "0";
    else if(calcDisplay.textContent.length < MAX_LENGTH)
        calcDisplay.textContent += "0";
});

oneButton.addEventListener("click", () => {
    if(calcDisplay.textContent == "0" || calcDisplay.textContent == "ERROR") 
        calcDisplay.textContent = "1";
    else if(calcDisplay.textContent.length < MAX_LENGTH)
        calcDisplay.textContent += "1";
});

twoButton.addEventListener("click", () => {
    if(calcDisplay.textContent == "0" || calcDisplay.textContent == "ERROR")
        calcDisplay.textContent = "2";
    else if(calcDisplay.textContent.length < MAX_LENGTH)
        calcDisplay.textContent += "2";
});

threeButton.addEventListener("click", () => {
    if(calcDisplay.textContent == "0" || calcDisplay.textContent == "ERROR")
        calcDisplay.textContent = "3";
    else if(calcDisplay.textContent.length < MAX_LENGTH)
        calcDisplay.textContent += "3";
});

fourButton.addEventListener("click", () => {
    if(calcDisplay.textContent == "0" || calcDisplay.textContent == "ERROR")
        calcDisplay.textContent = "4";
    else if(calcDisplay.textContent.length < MAX_LENGTH)
        calcDisplay.textContent += "4";
});

fiveButton.addEventListener("click", () => {
    if(calcDisplay.textContent == "0" || calcDisplay.textContent == "ERROR")
        calcDisplay.textContent = "5";
    else if(calcDisplay.textContent.length < MAX_LENGTH)
        calcDisplay.textContent += "5";
});

sixButton.addEventListener("click", () => {
    if(calcDisplay.textContent == "0" || calcDisplay.textContent == "ERROR")
        calcDisplay.textContent = "6";
    else if(calcDisplay.textContent.length < MAX_LENGTH)
        calcDisplay.textContent += "6";
});

sevenButton.addEventListener("click", () => {
    if(calcDisplay.textContent == "0" || calcDisplay.textContent == "ERROR")
        calcDisplay.textContent = "7";
    else if(calcDisplay.textContent.length < MAX_LENGTH)
        calcDisplay.textContent += "7";
});

eightButton.addEventListener("click", () => {
    if(calcDisplay.textContent == "0" || calcDisplay.textContent == "ERROR")
        calcDisplay.textContent = "8";
    else if(calcDisplay.textContent.length < MAX_LENGTH)
        calcDisplay.textContent += "8";
});

nineButton.addEventListener("click", () => {
    if(calcDisplay.textContent == "0" || calcDisplay.textContent == "ERROR")
        calcDisplay.textContent = "9";
    else if(calcDisplay.textContent.length < MAX_LENGTH)
        calcDisplay.textContent += "9";
});

// Add event listener to clear button
clearButton.addEventListener("click", () => 
    calcDisplay.textContent = "0");

// Add event listeners for the operations
addButton.addEventListener("click", () => {
    pressEqualsButton(); // Prevents you from entering "3 + 2 / 1" etc.
    if(calcDisplay.textContent != "ERROR" && calcDisplay.textContent.length < MAX_LENGTH - 2) {
        calcDisplay.textContent += " + ";
    }
});

subtractButton.addEventListener("click", () => {
    pressEqualsButton();
    if(calcDisplay.textContent != "ERROR" && calcDisplay.textContent.length < MAX_LENGTH - 2) {
        calcDisplay.textContent += " - ";
    }
});

multiplyButton.addEventListener("click", () => {
    pressEqualsButton();
    if(calcDisplay.textContent != "ERROR" && calcDisplay.textContent.length < MAX_LENGTH - 2) {
        calcDisplay.textContent += " * ";
    }
});

divideButton.addEventListener("click", () => {
    pressEqualsButton();
    if(calcDisplay.textContent != "ERROR" && calcDisplay.textContent.length < MAX_LENGTH - 2) {
        calcDisplay.textContent += " / ";
    }
});

// Add equals button logic
equalButton.addEventListener("click", pressEqualsButton);

function pressEqualsButton() {
    const arr = calcDisplay.textContent.split(" ");

    // If the array is less than three, that means it's an
    // incomplete operation, such as "2 +" or just "3"
    if(arr.length == 3) {
        const firstNum = Number(arr[0]);
        const operator = arr[1];
        const secondNum = Number(arr[2]);
        calcDisplay.textContent = operate(firstNum, operator, secondNum);
    }
}

deleteButton.addEventListener("click", () => {

    if(calcDisplay.textContent == "ERROR") 
        calcDisplay.textContent = "0";

    const arr = calcDisplay.textContent.split("");

    // If arr is 1 element, its a single digit number, so clear
    if(arr.length == 1) {
        calcDisplay.textContent = "0";
    }

    // If arr's final element is a space, that means it's of
    // the form "9 + " or "3 * " etc, so remove last 3 elements
    else if(arr.at(-1) == " ") {
        calcDisplay.textContent = arr.slice(0, -3).join("");
    }

    // Else, it's just a number, so remove the last element
    else {
        calcDisplay.textContent = arr.slice(0, -1).join("");
    }
});

decimalButton.addEventListener("click", () => {
    const arr = calcDisplay.textContent.trim().split(" ");
    if(calcDisplay.textContent != "ERROR") {

        // If only first number exists and it doesn't already
        // have a decimal
        if(arr.length == 1 && !arr[0].includes(".")) {
            calcDisplay.textContent += ".";
        }

        // If there's a second number and it doesn't already
        // have a decimal
        else if(arr.length == 3 && !arr[2].includes(".")) {
            calcDisplay.textContent += ".";
        }

        // If string is at the operator part, and decimal
        // button is pressed, it should add a zero
        else if(arr.length == 2) {
            calcDisplay.textContent += "0.";
        }
    }
});
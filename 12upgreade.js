

const display = document.querySelector("#input");

let expression = [];
let current = "";

const operators = ["+", "-", "*", "/", "%"];

function getnumber(num) {
    current += num;
    display.value = [...expression, current].join(" ");
}

function getop(op) {
    
    if (current === "") {
        return;
    }

    expression.push(Number(current));
    expression.push(op);

    current = "";

    display.value = expression.join(" ");
}
function handleinput() {
    if (current === "" && expression.length === 0) {
        display.value = "Empty expression";
        return false;
    }

    if (current === "") {
        display.value = "Enter a number";
        return false;
    }

    const testExpression = [...expression, Number(current)];

    for (let i = 0; i < testExpression.length; i++) {

        if (i % 2 === 0 && typeof testExpression[i] !== "number") {
            display.value = "Invalid expression";
            return false;
        }

        if (i % 2 !== 0 && !operators.includes(testExpression[i])) {
            display.value = "Invalid expression";
            return false;
        }
    }

    return true;
}

function calculate() {
    if (!handleinput()) {
        return;
    }

    expression.push(Number(current));

    let resultArray = [...expression];
    for (let i = 1; i < resultArray.length; i += 2) {
        const operator = resultArray[i];

        if (operator === "*" || operator === "/" || operator === "%") {
            const a = resultArray[i - 1];
            const b = resultArray[i + 1];

            let result;

            if (operator === "*") {
                result = a * b;
            }

            else if (operator === "/") {
                if (b === 0) {
                    display.value = "Cannot divide by zero";
                    return;
                }

                result = a / b;
            }

            else if (operator === "%") {
                result = a * (b / 100);
            }

            resultArray.splice(i - 1, 3, result);

            i = -1;
        }
    }

  
    let result = resultArray[0];

    for (let i = 1; i < resultArray.length; i += 2) {
        const operator = resultArray[i];
        const number = resultArray[i + 1];

        if (operator === "+") {
            result += number;
        }

        else if (operator === "-") {
            result -= number;
        }
    }

    display.value = result;
    expression = [];
    current = String(result);
}


function clearresult() {
    expression = [];
    current = "";
    display.value = "";
}

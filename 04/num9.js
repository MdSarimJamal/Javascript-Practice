//Use switch to build a mini calculator.

let num1 = 44;
let num2 = 25;
let operator = "*"; // Try "+", "-", "*", "/", "%"

let result;

switch (operator) {
  case "+":
    result = num1 + num2;
    break;
  case "-":
    result = num1 - num2;
    break;
  case "*":
    result = num1 * num2;
    break;
  case "/":
    result = num1 / num2;
    break;
  case "%":
    result = num1 % num2;
    break;
  default:
    result = "Invalid operator";
}

console.log("Result:", result);

//Output => 1100

/*
Set two numbers and an operator.
The switch checks which operation to perform.
default handles any invalid operator.
*/
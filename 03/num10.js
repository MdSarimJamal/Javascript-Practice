//Create a calculator using 2 numbers and a given operator: +, -, *, /, %.

let num1 = 12;
let num2 = 4;
let operator = "*"; // Change this to "+", "-", "*", "/", or "%"

let result;

if (operator === "+") {
  result = num1 + num2;
} else if (operator === "-") {
  result = num1 - num2;
} else if (operator === "*") {
  result = num1 * num2;
} else if (operator === "/") {
  result = num1 / num2;
} else if (operator === "%") {
  result = num1 % num2;
} else {
  result = "Invalid operator";
}

console.log("Result:", result); //48

//we can choose other operators like '+','-','/','%', according to our choice.

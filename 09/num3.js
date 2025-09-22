//Write a function calculate(a, b, operation) where operation is a function.

function calculate(a, b, operation) {
    return operation(a, b);
}

// Example usage
const add = (x, y) => x + y;
const multiply = (x, y) => x * y;

console.log(calculate(5, 3, add));      // 8
console.log(calculate(5, 3, multiply)); // 15

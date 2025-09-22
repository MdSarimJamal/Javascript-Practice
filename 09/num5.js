//Create a function applyTwice(fn, value) that applies a function twice to a value.

function applyTwice(fn, value) {
    return fn(fn(value));
}

// Example usage
const double = x => x * 2;
const square = x => x * x;

console.log(applyTwice(double, 5)); // double(double(5)) = 20
console.log(applyTwice(square, 3)); // square(square(3)) = 81

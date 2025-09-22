//Find factorial of a number using loop.

let number = 5; // You can change this to any positive integer
let factorial = 1;

for (let i = 1; i <= number; i++) {
  factorial *= i;
}

console.log(`The factorial of ${number} is: ${factorial}`);

/*
factorial starts at 1
The loop multiplies factorial by each number from 1 to number
For number = 5, it calculates: 1 × 2 × 3 × 4 × 5 = 120
*/
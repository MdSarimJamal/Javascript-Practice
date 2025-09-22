//Create an arrow function that takes multiple parameters and returns the largest.

const largest = (...nums) => Math.max(...nums);

// Example calls
console.log(largest(5, 10, 3));     // 10
console.log(largest(12, 7, 25, 9)); // 25

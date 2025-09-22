//Create an arrow function sumArray that takes an array and returns its sum.

const sumArray = arr => arr.reduce((sum, num) => sum + num, 0);

// Example calls
console.log(sumArray([1, 2, 3, 4, 5])); // 15
console.log(sumArray([10, -2, 8]));     // 16
;
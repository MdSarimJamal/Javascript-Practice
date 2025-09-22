//Write a program to swap two numbers using variables.

let a = 5;
let b = 10;

console.log("Before swap:");
console.log("a =", a);   //5
console.log("b =", b);   //10

// Swapping using a temporary variable
let temp = a;   //temp=>temporary variable
a = b;
b = temp;

console.log("After swap:");
console.log("a =", a);   //10
console.log("b =", b);   //5
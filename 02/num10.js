//Demonstrate hoisting using var.

console.log(x); // undefined (not an error!)
var x = 5;
console.log(x); // 5

/*When you use var, JavaScript moves the variable declaration to the top of the code
 before it runs — but not the value. That is why we dont get an error.
 */
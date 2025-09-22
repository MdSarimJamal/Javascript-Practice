//Write a function that accepts another function as a parameter and calls it.

function callFunction(fn) {
    fn(); // just call the function passed in
}

// Example usage
function sayHello() {
    console.log("Hello, Sarim!");
}

callFunction(sayHello); // Hello, Sarim!

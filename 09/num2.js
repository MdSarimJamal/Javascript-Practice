//Create a higher-order function repeat(fn, n) that calls a function fn n times.

function repeat(fn, n) {
    for (let i = 0; i < n; i++) {
        fn();
    }
}

// Example usage
function sayHi() {
    console.log("Hi, Sarim!");
}

repeat(sayHi, 3);
// Output:
// Hi, Sarim!
// Hi, Sarim!
// Hi, Sarim!

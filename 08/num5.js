//Use an arrow function with a default parameter.

const greet = (name = "Guest") => {
    console.log(`Hello, ${name}!`);
};

// Example calls
greet("Sarim"); // Hello, Sarim!
greet();        // Hello, Guest!
greet("Shiza chomu")
//Write a function that returns another function that greets a specific person.

function createGreeter(name) {
    return function () {
        console.log(`Hello, ${name}!`);
    };
}

// Example usage
const greetSarim = createGreeter("Sarim");
greetSarim(); // Hello, Sarim!

const greetAlice = createGreeter("Shiza");
greetAlice(); // Hello, Shiza!

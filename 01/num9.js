//Use template literals to print: "My name is Sarim and I love coding."

let name = "Sarim";
let message = `My name is ${name} and I love coding.`;
console.log(message);

//The output is ==My name is Sarim and I love coding.

/* Template literals make the strings more flexible.
In JavaScript, backticks (`` ` ``) are used to create template literals, which let you embed variables using `${}`. For example, `` `Hello, ${name}` `` will insert the value of `name` into the string.
the main advantage of using backticks and `${}` is that they make string building easier and cleaner, especially when combining variables or writing multi-line strings. They replace messy string concatenation like `"Hello, " + name + "!"` with a simpler and more readable format: `` `Hello, ${name}!` ``.
*/
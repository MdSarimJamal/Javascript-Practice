//Declare a variable inside a function. Can you access it outside?

function greet() {
  let message = "Hello!";
  console.log(message); // Works here
}

greet();

console.log(message); // Error: message is not defined

//A variable declared inside a function can’t be accessed outside because it’s function-scoped — it only exists while the function runs. To use it outside, you’d need to return it or assign it to a variable outside the function.

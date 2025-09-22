//Add a number and a string. What happens?

let result = 5 + "hello";
console.log(result); // "5hello"

/*
When we add a number and a string in JavaScript, the number is converted to a string,
 and the result is string concatenation. The + operator sees a string and decides to treat everything as a string.
 So it joins them instead of adding numerically.
 */
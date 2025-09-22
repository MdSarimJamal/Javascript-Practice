//Create a function with a default parameter: multiply(a, b = 2).

function multiply(a, b = 2) {
    console.log(a * b);
}

multiply(5);    // 10  (b defaults to 2)
multiply(5, 3); // 15  (b is overridden to 3)

/*If you don’t pass b, it automatically becomes 2.

If you pass b, it uses the given value instead. */
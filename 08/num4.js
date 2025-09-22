//Create an arrow function that prints whether a number is positive or negative.

const checkNumber = (n) => {
    if (n > 0) {
        console.log(`${n} is positive`);
    } else if (n < 0) {
        console.log(`${n} is negative`);
    } else {
        console.log(`${n} is zero`);
    }
};

// Example calls
checkNumber(5);   // 5 is positive
checkNumber(-3);  // -3 is negative
checkNumber(0);   // 0 is zero

//Write a function that checks if a number is even or odd.

function checkEvenOdd(num) {
    if (num % 2 === 0) {
        console.log(`${num} is even`);
    } else {
        console.log(`${num} is odd`);
    }
}

// Example calls
checkEvenOdd(4); // 4 is even
checkEvenOdd(7); // 7 is odd

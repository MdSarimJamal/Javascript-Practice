//Write a function to find the maximum of three numbers.

function maxOfThree(a, b, c) {
    if (a >= b && a >= c) {
        return a;
    } else if (b >= a && b >= c) {
        return b;
    } else {
        return c;
    }
}

// Example calls
console.log(maxOfThree(3, 7, 5)); // 7
console.log(maxOfThree(10, 2, 8)); // 10

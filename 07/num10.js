//Create a function isPrime(n) that checks if a number is prime.

function isPrime(n) {
    if (n <= 1) return false; // 0 and 1 are not prime
    if (n === 2) return true; // 2 is prime
    if (n % 2 === 0) return false; // even numbers > 2 are not prime

    for (let i = 3; i <= Math.sqrt(n); i += 2) {
        if (n % i === 0) return false;
    }

    return true;
}

// Example calls
console.log(isPrime(2));  // true
console.log(isPrime(7));  // true
console.log(isPrime(10)); // false

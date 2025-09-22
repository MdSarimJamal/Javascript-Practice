//10. Nested if: check if a number is 3-digit and divisible by 9.

let number = 162;

if (number >= 100 && number <= 999) {
  if (number % 9 === 0) {
    console.log("The number is a 3-digit number and divisible by 9.");
  } else {
    console.log("The number is a 3-digit number but not divisible by 9.");
  }
} else {
  console.log("The number is not a 3-digit number.");
}

//The number is a 3-digit number and divisible by 9.

/*
First if checks if the number is between 100 and 999 (i.e. 3-digit).
Inside that, another if checks if it’s divisible by 9 using %.
If both are true =>message.
If only the first is true=> not divisible.
If the first is false => not a 3-digit number
*/
//Write a program to check if number is divisible by 3 or 5 but not both.

let number = 15;

if ((number % 3 === 0 || number % 5 === 0) && !(number % 3 === 0 && number % 5 === 0)) {
  console.log("The number is divisible by 3 or 5, but not both.");
} else {
  console.log("The number is either divisible by both or by neither.");
}

/*
number % 3 === 0 || number % 5 === 0 => checks if divisible by 3 or 5
!(number % 3 === 0 && number % 5 === 0) => ensures it’s not divisible by both
Combined with &&, it filters for exactly one of the two.
*/
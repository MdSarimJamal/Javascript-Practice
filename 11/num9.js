//Chain filter and map to get squares of odd numbers

const squaresOfOdd = numbers.filter(num => num % 2 !== 0).map(num => num * num);
console.log(squaresOfOdd); // [9, 49, 81]

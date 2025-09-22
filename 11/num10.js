//Use reduce to find the maximum number

const maxNumber = numbers.reduce((max, num) => num > max ? num : max, numbers[0]);
console.log(maxNumber); // 20

//Check if a number is divisible by both 3 and 5.
let number = 75;
if (number % 3 === 0 && number % 5 === 0){
    console.log('The number is divisible by both 3 and 5.')
}else {
    console.log('The number is not divisible by both 3 and 5.')
}

/*
% checks the remainder.
number % 3 === 0 → divisible by 3
number % 5 === 0 → divisible by 5
&& means both conditions must be true.
*/
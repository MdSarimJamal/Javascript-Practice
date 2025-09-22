//Print all odd numbers between 1 and 50.

for (let i = 1; i <= 50; i++) {
  if (i % 2 !== 0) {
    console.log(i);
  }
}

/*
The loop runs from 1 to 50.
i % 2 !== 0 checks if the number is not divisible by 2 , meaning it's odd.
If true, it prints the number.
*/
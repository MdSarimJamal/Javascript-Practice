//Print even numbers from 1 to 20 using a while loop.

let i = 1;

while (i <= 20) {
  if (i % 2 === 0) {
    console.log(i);
  }
  i++;
}

/*
i % 2 === 0 checks if the number is even.
The loop runs from 1 to 20, printing only the even numbers.
*/
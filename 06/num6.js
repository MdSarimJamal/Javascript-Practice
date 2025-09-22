//Use do...while to print numbers till 5.

let i = 1;

do {
  console.log(i);
  i++;
} while (i <= 5);

/*
The do block runs first — even before checking the condition.
Then while (i <= 5) checks if the loop should continue.
This guarantees the loop runs at least once, even if the condition is false initially.
*/
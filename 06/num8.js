/*8. Print pattern: 
   *
   **
   ***
  */ 

   for (let i = 1; i <= 3; i++) {
  let stars = "";
  for (let j = 1; j <= i; j++) {
    stars += "*";
  }
  console.log(stars);
}

/*
The outer loop (i) controls the number of rows (1 to 3).
The inner loop (j) adds * characters equal to the current row number.
stars += "*" builds the string for each line.
*/
/* Nested loop to print:

    
    1 2 3
    1 2 3
    1 2 3
    */

    for (let i = 1; i <= 3; i++) {
  let row = "";
  for (let j = 1; j <= 3; j++) {
    row += j + " ";
  }
  console.log(row.trim());
}

/*
The outer loop (i) runs 3 times → for 3 rows
The inner loop (j) runs 3 times per row → printing 1 2 3
row.trim() removes the extra space at the end before printing
*/
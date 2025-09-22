/*Declare let a = 10, and inside a block reassign it. 
  Print both inside and outside.*/

  let a = 10;

{
  let a = 20; // This is a new 'a' scoped to the block
  console.log("Inside block:", a); // Output: 20
}

console.log("Outside block:", a); // Output: 10

/*
- The first a = 10 exists outside the block.
- The second a = 20 is a completely new variable that only exists inside the block.
They don’t interfere with each other because each lives in its own scope. That’s what we mean by let being block-scoped — each block can have its own version of the same variable name without conflict
*/


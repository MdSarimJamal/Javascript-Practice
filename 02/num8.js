//Create a program where let is used to store and update a counter.

let counter = 0;

console.log("Initial counter:", counter);

counter += 1;
console.log("After first update:", counter);

counter += 2;
console.log("After second update:", counter);

/*
Initial counter: 0
After first update: 1
After second update: 3
*/

/*
This happens because variables declared with let can be updated. 
So when you do counter += 1, you're just increasing its value —
 and JavaScript remembers the new value each time.
 */
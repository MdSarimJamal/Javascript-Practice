//Use splice to remove 2 elements from an array starting from index 1.

const fruits = ["Mango", "Strawberry", "Banana", "Pineapple", "Watermelon"];

// remove 2 elements starting from index 1
const removed = fruits.splice(1, 2);

console.log("Removed:", removed);
console.log("Updated array:", fruits);

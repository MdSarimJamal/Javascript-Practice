//Create a logic for traffic light (Red: Stop, Yellow: Wait, Green: Go).

let isRed = false;
let isYellow = true;
let isGreen = false;

if (isRed && !isYellow && !isGreen) {
  console.log("Stop 🚫");
} else if (!isRed && isYellow && !isGreen) {
  console.log("Wait ⚠️");
} else if (!isRed && !isYellow && isGreen) {
  console.log("Go ✅");
} else {
  console.log("Invalid signal state.");
}

/*
Each light is represented by a Boolean (true or false)
We use:
&& to make sure only one light is on
! to ensure the others are off
This mimics how real traffic lights work — only one light should be active at a tim
*/
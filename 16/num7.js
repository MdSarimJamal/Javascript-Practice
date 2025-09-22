//Add a click event to increase a counter each time a button is clicked.

let count = 0;
document.querySelector("#countBtn").addEventListener("click", function() {
  count++;
  console.log("Counter:", count);
});

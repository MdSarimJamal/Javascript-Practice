//Remove an event listener after it runs once.

function showAlertOnce() {
  alert("This runs only once!");
  button.removeEventListener("click", showAlertOnce);
}

let button = document.querySelector("#onceBtn");
button.addEventListener("click", showAlertOnce);

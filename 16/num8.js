//Attach a single event listener to multiple buttons that logs their text.

document.querySelectorAll("button").forEach(btn => {
  btn.addEventListener("click", function() {
    console.log("Button text:", this.innerText);
  });
});

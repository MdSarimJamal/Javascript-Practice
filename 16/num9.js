//Create an event that changes background color randomly on each click.

document.body.addEventListener("click", function() {
  let randomColor = `#${Math.floor(Math.random()*16777215).toString(16)}`;
  document.body.style.backgroundColor = randomColor;
});

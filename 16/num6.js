//Add a dblclick event to hide an element.

document.querySelector("#myElement").addEventListener("dblclick", function() {
  this.style.display = "none";
});

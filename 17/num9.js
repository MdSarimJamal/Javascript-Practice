//Create multiple <li> elements dynamically from an array of items.

let items = ["Apple", "Banana", "Cherry"];
let ul = document.querySelector("ul");

items.forEach(item => {
  let li = document.createElement("li");
  li.innerText = item;
  ul.appendChild(li);
});

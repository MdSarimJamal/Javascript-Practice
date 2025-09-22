//Loop through all elements with class item and print their text.

let items = document.getElementsByClassName("item");
for (let i = 0; i < items.length; i++) {
  console.log(items[i].innerText);
}

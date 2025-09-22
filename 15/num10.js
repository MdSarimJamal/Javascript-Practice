//Toggle the visibility of all elements with class hide-me.

let hiddenItems = document.getElementsByClassName("hide-me");
for (let i = 0; i < hiddenItems.length; i++) {
  let el = hiddenItems[i];
  el.style.display = (el.style.display === "none") ? "block" : "none";
}

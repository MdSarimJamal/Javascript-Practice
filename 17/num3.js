//Add a new <li> element to an existing <ul> list.

let li = document.createElement("li");
li.innerText = "New List Item";
document.querySelector("ul").appendChild(li);

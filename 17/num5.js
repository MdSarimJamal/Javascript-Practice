//Add a class new-item to a dynamically created element.

let div = document.createElement("div");
div.innerText = "I have a class!";
div.classList.add("new-item");
document.body.appendChild(div);

//Create a div with text and style properties, then add it to the page.

let box = document.createElement("div");
box.innerText = "Styled Div";
box.style.backgroundColor = "lightblue";
box.style.padding = "10px";
box.style.border = "1px solid black";
document.body.appendChild(box);
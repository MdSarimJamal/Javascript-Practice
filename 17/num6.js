//Insert a new paragraph before an existing one using insertBefore.

let newPara = document.createElement("p");
newPara.innerText = "Inserted Paragraph";
let existingPara = document.querySelector("p");
document.body.insertBefore(newPara, existingPara);

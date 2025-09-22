//Explain the difference between innerText and innerHTML with an example.

/*innerText → Gets or sets text only.

innerHTML → Gets or sets HTML content (can include tags). */
const element = document.querySelector("p");

// Using innerText
element.innerText = "<b>Hello</b>"; // Displays literally: <b>Hello</b>

// Using innerHTML
element.innerHTML = "<b>Hello</b>"; // Displays bold text: Hello

//Add border to all elements with class card.

let cards = document.getElementsByClassName("card");
for (let i = 0; i < cards.length; i++) {
  cards[i].style.border = "2px solid black";
}

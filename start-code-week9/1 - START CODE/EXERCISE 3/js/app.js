const COLORS = ["red", "blue", "green", "yellow", "orange", "purple", "pink", "black", "white", "gray"];

//
// Get a random color among the list of available colors
//
function randomColor() {
  const randomIndex = Math.floor(Math.random() * COLORS.length);
  return COLORS[randomIndex];
}

//
// Create a new card
//
function createCard() {
 
  // 1 - Random color for card
  let card = document.createElement("div");
  card.className = "card";
  card.style.backgroundColor = randomColor();

   
  // 2 - Set card text
  let p = document.createElement("p");
  p.textContent = "Hello";
  // 3 - Set card footer
  
  let footer = document.createElement("div");
  footer.className = "card-footer";

  let btnRemove = document.createElement("button");
  btnRemove.textContent = "Remove Card";

  //  4 - Manage footer button
  btnRemove.addEventListener("click", function() {
    card.remove();
  }); 

  // 5 - Add card to containers
 footer.appendChild(btnRemove);
  card.appendChild(p);
  card.appendChild(footer);
  document.querySelector(".container").appendChild(card);
 
}


//--------------------------------------------------
// Code Start
//--------------------------------------------------

const btnCreate = document.querySelector('#create');
btnCreate.addEventListener('click', createCard);
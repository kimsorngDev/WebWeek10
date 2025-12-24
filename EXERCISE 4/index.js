// SECRET CODE  ---------------------------------------------------------
const SECRET_CODE = 2359;

// DOMS ELEMENTS  ---------------------------------------------------------
const passwordView = document.getElementById("passwordView");
const lostView = document.getElementById("lostView");
const wonView = document.getElementById("wonView");

const checkButton = document.getElementById("checkButton");
checkButton.addEventListener("click", handleCheck);

const tryAgainButton = document.getElementById("tryAgainButton");
tryAgainButton.addEventListener("click", showGame);

const passwordInput = document.getElementById("passwordInput");
passwordInput.addEventListener("keypress", handleEnterPasserord);

const instructionLabel = document.getElementById("instructionLabel");
 
// Hide a given element
function hide(element) {
  element.style.display = "none";
}

// Show a given element
function show(element) {
  element.style.display = "block";
}

function showGame() {
  // You can use this function to dispaly the Game view
  hide(passwordView);
  hide(lostView);
  hide(wonView);
}

function showWin() {
  // You can use this function to dispaly the Win View
  hide(passwordView);
  hide(lostView);
  show(wonView);
}
function showLost() {
    // You can use this function to dispaly the Lost View
  hide(passwordView);
  hide(wonView);
  show(lostView);
}

 
function handleCheck() {
     // Manage your logic when the button is pressed
      const userInput = parseInt(passwordInput.value);
      if (userInput === SECRET_CODE) {
        showWin();
      } else {
        showLost();
      }
}

// MAIN   ---------------------------------------------------------

  hide(passwordView);
  hide(lostView);
  hide(wonView);
  show(passwordView);

function handleEnterPasserord(event) {
  if (event.key === "Enter") {
    handleCheck();
  }
}   
          
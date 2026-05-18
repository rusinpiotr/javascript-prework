{const getMoveName = function(argMoveId) {
  if (argMoveId == 1) {
    return "kamień";
  } else if (argMoveId == 2) {
    return "papier";
  } else if (argMoveId == 3) {
    return "nożyce";
  }
  printMessage("Nie znam ruchu o id " + argMoveId + ".");
  return "nieznany ruch";
}

const displayResult = function(argComputerMove, argPlayerMove) {
  console.log("moves:", argComputerMove, argPlayerMove);
  printMessage("Mój ruch to: " + argComputerMove);
  printMessage("Twój ruch to: " + argPlayerMove);

  if (argComputerMove == "kamień" && argPlayerMove == "papier") {
    printMessage("Ty wygrywasz!");
  } else if (argComputerMove == "papier" && argPlayerMove == "nożyce") {
    printMessage("Ty wygrywasz!");
  } else if (argComputerMove == "nożyce" && argPlayerMove == "kamień") {
    printMessage("Ty wygrywasz!");
  } else if (argComputerMove == argPlayerMove) {
    printMessage("Remis!");
  } else if (argPlayerMove == "nieznany ruch") {
    printMessage("Nie znam Twojego ruchu. Wybierz 1, 2 albo 3.");
  } else {
    printMessage("Komputer wygrywa!");
  }
}

const playGame = function(playerInput) {
  clearMessages();
  const randomNumber = Math.floor(Math.random() * 3 + 1);
  const computerMove = getMoveName(randomNumber);

  console.log("Wylosowana liczba to: " + randomNumber);
  console.log("Gracz wpisał: " + playerInput);

  const playerMove = getMoveName(playerInput);

  displayResult(computerMove, playerMove);
}

// playGame(3);

document.getElementById("play-rock").addEventListener("click", function () {
  playGame(1);
});
document.getElementById("play-paper").addEventListener("click", function () {
  playGame(2);
});
document.getElementById("play-scissors").addEventListener("click", function () {
  playGame(3);
});
}

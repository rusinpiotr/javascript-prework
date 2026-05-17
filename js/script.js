function getMoveName(argMoveId) {
  function displayResult(argComputerMove, argPlayerMove) {
    let randomNumber = Math.floor(Math.random() * 3 + 1);
    let computerMove = getMoveName(randomNumber);
    let playerInput = prompt(
      "Wybierz swój ruch! 1: kamień, 2: papier, 3: nożyce.",
    );
    let playerMove = getMoveName(playerInput);

    displayResult(computerMove, playerMove);

    console.log("Wylosowana liczba to: " + randomNumber);

    /*if(randomNumber == 1){
  computerMove = 'kamień';
}
else if(randomNumber == 2){
  computerMove = 'papier';
}
else if(randomNumber == 3){
    computerMove = 'nożyce';
}*/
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

  /*printMessage('Mój ruch to: ' + computerMove);*/

  console.log("Gracz wpisał: " + playerInput);

  /*if(playerInput == '1'){
  playerMove = 'kamień';
}
else if(playerInput == "2"){
  playerMove = 'papier';
}
else if(playerInput == "3"){
    playerMove = 'nożyce';
}*/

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

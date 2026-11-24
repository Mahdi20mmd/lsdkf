console.log("sldfj".indexOf("j"));

let score = JSON.parse(localStorage.getItem("score")) || {
  wins: 0,
  losses: 0,
  ties: 0,
};

updateScoreElement();

console.log(localStorage.getItem("score"));
console.log(JSON.parse(localStorage.getItem("score")));

function playGame(playerMove) {
  const computerMove = pickComputerMove();

  let result = "";

  if (computerMove === "rock") {
    if (playerMove === "rock") {
      result = "Tie.";
    } else if (playerMove === "paper") {
      result = "You win";
    } else {
      result = "You lose";
    }
  } else if (computerMove === "paper") {
    if (playerMove === "rock") {
      result = "You lose";
    } else if (playerMove === "paper") {
      result = "Tie.";
    } else {
      result = "You win";
    }
  } else if (computerMove === "scissors") {
    if (playerMove === "rock") {
      result = "You win";
    } else if (playerMove === "paper") {
      result = "You lose";
    } else {
      result = "Tie.";
    }
  }

  if (result === "You win") {
    score.wins += 1;
  } else if (result === "You lose") {
    score.losses += 1;
  } else if (result === "Tie.") {
    score.ties += 1;
  }

  localStorage.setItem("score", JSON.stringify(score));

  updateScoreElement();

  document.querySelector(".js-result").innerHTML = `${result}`;

  document.querySelector(".js-moves").innerHTML = `You
        <img src="images/${playerMove}-emoji.png" class="move-icon" alt="">
        <img src="images/${computerMove}-emoji.png" class="move-icon" alt="">
        Computer`;
}

function updateScoreElement() {
  document.querySelector(".js-score").innerHTML =
    `Wins: ${score.wins},Losses: ${score.losses},Ties: ${score.ties}`;
}

function pickComputerMove() {
  const randomNumber = Math.random();

  let computerMove = "";

  if (randomNumber >= 0 && randomNumber <= 1 / 3) {
    computerMove = "rock";
  } else if (randomNumber >= 1 / 3 && randomNumber <= 2 / 3) {
    computerMove = "paper";
  } else {
    computerMove = "scissors";
  }

  return computerMove;
}

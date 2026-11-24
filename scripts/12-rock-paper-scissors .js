console.log("sldfj".indexOf("j"));

let score = JSON.parse(localStorage.getItem("score")) || {
  wins: 0,
  losses: 0,
  ties: 0,
};

updateScoreElement();

// console.log(localStorage.getItem("score"));
// console.log(JSON.parse(localStorage.getItem("score")));

let isAutoPlaying = false;
let intervalId;
function autoPlay() {
  if (!isAutoPlaying) {
    document.querySelector(".js-auto-play-button").innerHTML = "Stop Playing";
    intervalId = setInterval(function () {
      const playerMove = pickComputerMove();
      playGame(playerMove);
    }, 1000);
    isAutoPlaying = true;
  } else {
    document.querySelector(".js-auto-play-button").innerHTML = "Auto Play";
    clearInterval(intervalId);
    isAutoPlaying = false;
  }
}

function resetScores() {
  score.wins = 0;
  score.losses = 0;
  score.ties = 0;
  localStorage.removeItem("score");
  updateScoreElement();
}

document.querySelector(".js-rock-button").addEventListener("click", () => {
  playGame("rock");
});

document.querySelector(".js-paper-button").addEventListener("click", () => {
  playGame("paper");
});

document.querySelector(".js-scissors-button").addEventListener("click", () => {
  playGame("scissors");
});

document
  .querySelector(".js-reset-score-button")
  .addEventListener("click", () => {
    resetScores();
  });

document.querySelector(".js-auto-play-button").addEventListener("click", () => {
  autoPlay();
});

document.body.addEventListener("keydown", (event) => {
  console.log(event.key);
  if (event.key === "r") {
    playGame("rock");
  } else if (event.key === "p") {
    playGame("paper");
  } else if (event.key === "s") {
    playGame("scissors");
  } else if (event.key === "a") {
    autoPlay();
  } else if (event.key === "Backspace") {
    let confirmationMessage = document.querySelector(
      ".js-confirmation-message",
    );
    confirmationMessage.innerHTML = `Are you sure you want to reset teh score? <button class='js-reset-allow'>Yes</button><button class='js-reset-not-allow'>No</button> `;

    document.querySelector(".js-reset-allow").addEventListener("click", () => {
      resetScores();
      confirmationMessage.innerHTML = "";
    });
    document.querySelector(".js-reset-not-allow").addEventListener("click", () => {

      confirmationMessage.innerHTML = "";
    });
  }
});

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

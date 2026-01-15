console.log("Game: Rock, Paper, Scissors");

let userScore = 0;
let comScore = 0;
let hasWinner = false;

const btns = document.querySelector("#btn-container");
const res = document.querySelector("#result");
const winner = document.querySelector("#winner");
const scoreContainer = document.querySelector("#score-container-text");
const userScoreText = document.querySelector("#user-score");
const comScoreText = document.querySelector("#computer-score");

function getRandomNumber(min, max) {
  // return number between min and max inclusive
  return Math.floor(Math.random() * (max - min + 1) + min);
}

function checkWinner() {
  if (userScore >= 5 || comScore >= 5) {
    return true;
  }
  return false;
}

function resetGame() {
  userScore = 0;
  comScore = 0;
  hasWinner = false;
  winner.textContent = "";
}

function getComputerChoice() {
  const randomNumber = getRandomNumber(1, 3);
  let randomChoice;

  switch (randomNumber) {
    case 1:
      randomChoice = "rock";
      break;
    case 2:
      randomChoice = "paper";
      break;
    case 3:
      randomChoice = "scissors";
      break;
  }

  return randomChoice;
}

function playRound(humanChoice, computerChoice) {
  // make user choice case-insensitive
  if (humanChoice === "rock" && computerChoice === "scissors") {
    res.textContent = "You win! Rock beats Scissors";
    userScore++;
  }
  if (humanChoice === "rock" && computerChoice === "paper") {
    res.textContent = "You lose! Paper beats Rock";
    comScore++;
  }
  if (humanChoice === "rock" && computerChoice === "rock") {
    res.textContent = "It's a tie! Rock ties rock";
  }
  if (humanChoice === "paper" && computerChoice === "rock") {
    res.textContent = "You win! Paper beats Rock";
    userScore++;
  }
  if (humanChoice === "paper" && computerChoice === "scissors") {
    res.textContent = "You lose! Scissors beats Paper";
    comScore++;
  }
  if (humanChoice === "paper" && computerChoice === "paper") {
    res.textContent = "It's a tie! Paper ties Paper";
  }
  if (humanChoice === "scissors" && computerChoice === "paper") {
    res.textContent = "You win! Scissors beats Paper";
    userScore++;
  }
  if (humanChoice === "scissors" && computerChoice === "rock") {
    res.textContent = "You lose! Rock beats Scissors";
    comScore++;
  }
  if (humanChoice === "scissors" && computerChoice === "scissors") {
    res.textContent = "It's a tie! Scissors ties Scissors";
  }
}

btns.addEventListener("click", (e) => {
  if (hasWinner) {
    resetGame();
  }
  const computerChoice = getComputerChoice();
  switch (e.target.id) {
    case "rock":
      playRound("rock", computerChoice);
      break;
    case "paper":
      playRound("paper", computerChoice);
      break;
    case "scissors":
      playRound("scissors", computerChoice);
      break;
  }

  scoreContainer.textContent = "Current score";
  userScoreText.textContent = `Your score: ${userScore}`;
  comScoreText.textContent = `Computer score: ${comScore}`;

  hasWinner = checkWinner();
  if (hasWinner) {
    userScore >= 5
      ? (winner.textContent = "You have reached 5 points! You won the game!")
      : (winner.textContent =
          "Computer has reached 5 points! You lost the game...");
  }
});

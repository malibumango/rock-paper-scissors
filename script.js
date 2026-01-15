console.log("Game: Rock, Paper, Scissors");

const btns = document.querySelector("#btn-container");
const res = document.querySelector("#result");

function getRandomNumber(min, max) {
  // return number between min and max inclusive
  return Math.floor(Math.random() * (max - min + 1) + min);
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
  }
  if (humanChoice === "rock" && computerChoice === "paper") {
    res.textContent = "You lose! Paper beats Rock";
  }
  if (humanChoice === "rock" && computerChoice === "rock") {
    res.textContent = "It's a tie! Rock ties rock";
  }
  if (humanChoice === "paper" && computerChoice === "rock") {
    res.textContent = "You win! Paper beats Rock";
  }
  if (humanChoice === "paper" && computerChoice === "scissors") {
    res.textContent = "You lose! Scissors beats Paper";
  }
  if (humanChoice === "paper" && computerChoice === "paper") {
    res.textContent = "It's a tie! Paper ties Paper";
  }
  if (humanChoice === "scissors" && computerChoice === "paper") {
    res.textContent = "You win! Scissors beats Paper";
  }
  if (humanChoice === "scissors" && computerChoice === "rock") {
    res.textContent = "You lose! Rock beats Scissors";
  }
  if (humanChoice === "scissors" && computerChoice === "scissors") {
    res.textContent = "It's a tie! Scissors ties Scissors";
  }
}

btns.addEventListener("click", (e) => {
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
});

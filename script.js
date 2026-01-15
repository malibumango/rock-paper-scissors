console.log("Game: Rock, Paper, Scissors");

function getRandomNumber(min, max) {
    // return number between min and max inclusive
    return Math.floor(Math.random() * (max - min + 1) + min);
}

function getComputerChoice () {
    const randomNumber = getRandomNumber(1, 3);
    let randomChoice; 
    
    switch (randomNumber){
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

function getHumanChoice() {
    let humanChoice = prompt("Enter rock, paper or scissors"); 

    let res = humanChoice.toLowerCase();
    return res;
}

function playRound(humanChoice, computerChoice) {
    // make user choice case-insensitive
    if (humanChoice === "rock" && computerChoice === "scissors") {
        console.log("You win! Rock beats Scissors");
        return 1;
    }
    if (humanChoice === "rock" && computerChoice === "paper") {
        console.log("You lose! Paper beats Rock");
        return -1;
    }
    if (humanChoice === "rock" && computerChoice === "rock") {
        console.log("It's a tie! Rock ties rock");
        return 0;
    }
    if (humanChoice === "paper" && computerChoice === "rock") {
        console.log("You win! Paper beats Rock");
        return 1;
    }
    if (humanChoice === "paper" && computerChoice === "scissors") {
        console.log("You lose! Scissors beats Paper");
        return -1;
    }
    if (humanChoice === "paper" && computerChoice === "paper") {
        console.log("It's a tie! Paper ties Paper");
        return 0;
    }
    if (humanChoice === "scissors" && computerChoice === "paper") {
        console.log("You win! Scissors beats Paper");
        return 1;
    }
    if (humanChoice === "scissors" && computerChoice === "rock") {
        console.log("You lose! Rock beats Scissors");
        return -1;
    }
    if (humanChoice === "scissors" && computerChoice === "scissors") {
        console.log("It's a tie! Scissors ties Scissors");
        return 0;
    }
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;
    
    for (i = 0; i < 5; i ++){    
        const comSelection = getComputerChoice();
        const humanSelection = getHumanChoice();
        const point = playRound(humanSelection, comSelection);
        if (point === -1) {
            computerScore++;
        }
        if (point === 1) {
            humanScore++;
        }
    }

    console.log(`Game finished. Final score: \nUser: ${humanScore} \nComputer: ${computerScore}`);
}

playGame();


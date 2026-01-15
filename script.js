console.log("Hello World");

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
    return prompt("Enter rock, paper or scissors"); 
}

getComputerChoice();
getHumanChoice();

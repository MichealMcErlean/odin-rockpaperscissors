console.log("Hello, World!")

function getHumanChoice () {
    rand = Math.floor(Math.random() * 3) + 1;
    switch(rand) {
        case 1:
            return("rock");
            break;
        case 2:
            return("paper");
            break;
        default:
            return("scissors");
    }
}

function getComputerChoice () {
    playerGuess = prompt("Rock, Paper or Scissors?", "none").toLowerCase();
    while (true) {
        switch(playerGuess) {
            case "rock":
            case "paper":
            case "scissors":
                return playerGuess;
            default:
                break;
        }
        playerGuess = prompt("Rock, Paper or Scissors, dummy?", "none").toLowerCase();
    }
}

let humanScore = 0;
let computerScore = 0;

function playRound (humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        console.log(`You draw, ${humanChoice} to ${computerChoice}. ! No points to either!`);
    } else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "scissors" && computerChoice === "paper") ||
        (humanChoice === "paper" && computerChoice === "rock")
    ) {
        console.log(`You win! Because ${humanChoice} beats ${computerChoice}!`);
        humanScore += 1;
    } else {
        console.log(`You lose! Because ${computerChoice} beats ${humanChoice}!`)
        computerScore += 1;
    }
}

console.log(playRound(getHumanChoice(), getComputerChoice()));
console.log(playRound(getHumanChoice(), getComputerChoice()));
console.log(playRound(getHumanChoice(), getComputerChoice()));
console.log(playRound(getHumanChoice(), getComputerChoice()));
console.log(playRound(getHumanChoice(), getComputerChoice()));

console.log(`Human: ${humanScore} Computer: ${computerScore}`)
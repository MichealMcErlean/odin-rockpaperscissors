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

function playGame(rounds = 5) {

    let cpuScore = 0;
    let humanScore = 0;
    let roundsPlayed = 0;
    
    function playRound (humanChoice, computerChoice) {
        if (humanChoice === computerChoice) {
            console.log(`You draw, ${humanChoice} to ${computerChoice}. ! No points to either!`);
        } else if (
            (humanChoice === "rock" && computerChoice === "scissors") ||
            (humanChoice === "scissors" && computerChoice === "paper") ||
            (humanChoice === "paper" && computerChoice === "rock")
        ) {
            console.log(`You win! Because ${humanChoice} beats ${computerChoice}!`);
            humanScore++;
        } else {
            console.log(`You lose! Because ${computerChoice} beats ${humanChoice}!`);
            cpuScore++;
        }
    }

    while (roundsPlayed < rounds) {
        playRound(getHumanChoice(), getComputerChoice());
        roundsPlayed += 1;
    }
    if (humanScore > cpuScore) {
        console.log(`You win, ${humanScore} to ${cpuScore}!`);
    } else if (cpuScore > humanScore) {
        console.log(`You lose, ${cpuScore} to ${humanScore}!`);
    } else {
        console.log(`You tie, ${humanScore}-${cpuScore}!`)
    }
}

playGame();
playGame(3);
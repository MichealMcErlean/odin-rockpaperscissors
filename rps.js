
function getComputerChoice () {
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

function getHumanChoice () {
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

// function playGame() {

//     let cpuScore = 0;
//     let humanScore = 0;
//     let roundsPlayed = 0;
    
//     function playRound (humanChoice, computerChoice) {
//         if (humanChoice === computerChoice) {
//             console.log(`You draw, ${humanChoice} to ${computerChoice}. ! No points to either!`);
//         } else if (
//             (humanChoice === "rock" && computerChoice === "scissors") ||
//             (humanChoice === "scissors" && computerChoice === "paper") ||
//             (humanChoice === "paper" && computerChoice === "rock")
//         ) {
//             console.log(`You win! Because ${humanChoice} beats ${computerChoice}!`);
//             humanScore++;
//         } else {
//             console.log(`You lose! Because ${computerChoice} beats ${humanChoice}!`);
//             cpuScore++;
//         }
//     }

//     while (humanScore < 5 && cpuScore < 5) {
//         playRound(getHumanChoice(), getComputerChoice());
//         roundsPlayed += 1;
//     }
//     if (humanScore > cpuScore) {
//         console.log(`You win, ${humanScore} to ${cpuScore}!`);
//     } else if (cpuScore > humanScore) {
//         console.log(`You lose, ${cpuScore} to ${humanScore}!`);
//     } else {
//         console.log(`You tie, ${humanScore}-${cpuScore}!`)
//     }
// }

// playGame();
// playGame(3);

let humanScore = 0;
let cpuScore = 0;

const gameOutput = document.querySelector(".gameOutput");
const runningScore = document.querySelector(".runningScore");

const rockButton = document.querySelector(".rockButton");
const paperButton = document.querySelector(".paperButton");
const scissorsButton = document.querySelector(".scissorsButton");

rockButton.addEventListener('click', () => {
    playRound('rock', getComputerChoice());
});
paperButton.addEventListener('click', () => {
    playRound('paper', getComputerChoice());
});
scissorsButton.addEventListener('click', () => {
    playRound('scissors', getComputerChoice());
});

function playRound (humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        gameOutput.textContent = `You draw, ${humanChoice} to ${computerChoice}! No points to either!`;
    } else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "scissors" && computerChoice === "paper") ||
        (humanChoice === "paper" && computerChoice === "rock")
    ) {
        gameOutput.textContent = `You win! Because ${humanChoice} beats ${computerChoice}!`;
        humanScore++;
    } else {
        gameOutput.textContent = `You lose! Because ${computerChoice} beats ${humanChoice}!`;
        cpuScore++;
    }
    runningScore.textContent = `You: ${humanScore} Computer: ${cpuScore}`;
    if (humanScore >= 5 && humanScore > cpuScore) {
        gameOutput.textContent = `You win, ${humanScore} to ${cpuScore}!`;
    } else if (cpuScore >= 5 && cpuScore > humanScore) {
        gameOutput.textContent = `You lose, ${cpuScore} to ${humanScore}!`;
    }
}
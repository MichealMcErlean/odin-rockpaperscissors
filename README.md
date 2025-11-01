# odin-rockpaperscissors
Rock-Paper-Scissors game for Odin Project Fundamentals course.

# Pseudocode

## Computer picking its move
    Generate a random number from 1 to 3 (inclusive)
    CASE random number
        WHERE 1
            return "rock"
        WHERE 2
            return "paper"
        WHERE 3
            return "scissors"
    ENDCASE

## Getting player choice
    Prompt "Rock, Paper, or Scissors?"
    result is the lowercase of player's reply
    WHILE forever
        CASE result
            WHERE "rock"
            WHERE "paper"
            WHERE "scissors
                return result
        ENDCASE
        Ask for input again
    ENDWHILE
        
## Play a round of RPS
    define playerScore, computerScore = 0
    function playRound(playerChoice, computerChoice)
        no need to check lowercase, do that already
        IF playerChoice === computerChoice
            print "You Draw! No points!"
        ELSE IF playerChoice === "rock" AND computerChoice === "scissors"
            OR playerChoice === "scissors" AND computerChoice === "paper"
            OR playerChoice === "paper" AND computerChoice === "rock"
                print "You win! Because {playerChoice} beats {computerChoice}!"
                playerScore += 1
        ELSE
            print "You lose! because {computerChoice} beats {playerChoice}!"
            computerScore += 1
        ENDIF
        return


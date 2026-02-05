let humanScore = 0;
let computerScore = 0;

function getComputerChoice(){
    const choice = (Math.floor((Math.random()) * 10) % 3) + 1;
    return choice === 1 ? "rock" : choice === 2 ? "paper" : "scissors";
}

function getHumanChoice(){
    const input = prompt().trim().toLowerCase();
    return input;
}

function playRound(humanChoice, computerChoice){
    console.log("----------------------------------");
    console.log(`Human choice: ${humanChoice}`);
    console.log(`Computer choice: ${computerChoice}`)
    switch (humanChoice) {
        case "rock":
            if(computerChoice === "rock") console.log("It's a tie!");
            if(computerChoice === "paper"){
                console.log("Computer wins!");
                computerScore++;
            }
            if (computerChoice  === "scissors") {
                console.log("Human wins!")
                humanScore++;
            }
            break;
        case "paper":
            if(computerChoice === "paper") console.log("It's a tie!");
            if(computerChoice === "scissors"){
                console.log("Computer wins!");
                computerScore++;
            }
            if (computerChoice  === "rock") {
                console.log("Human wins!")
                humanScore++;
            }
            break;
        case "scissors":
            if(computerChoice === "scissors") console.log("It's a tie!");
            if(computerChoice === "rock"){
                console.log("Computer wins!");
                computerScore++;
            }
            if (computerChoice  === "paper") {
                console.log("Human wins!")
                humanScore++;
            }
            break;
        default:
            break;
    }
    console.log(`Score: ${humanScore} - ${computerScore}`);
    console.log("----------------------------------");
}

playRound(getHumanChoice(), getComputerChoice());

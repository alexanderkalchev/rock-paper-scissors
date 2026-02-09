let humanScore = 0;
let computerScore = 0;

const score = document.querySelector(".score");
const buttons = document.querySelector(".buttons");
const compChoice = document.querySelector(".computer-choice");

function getComputerChoice(){
    const choice = (Math.floor((Math.random()) * 10) % 3) + 1;
    return choice === 1 ? "r" : choice === 2 ? "p" : "s";
}


function playRound(humanChoice, computerChoice){
    compChoice.innerText = `Computer choice: ${computerChoice}`;
    switch (humanChoice) {
        case "r":
            if(computerChoice === "r") console.log("It's a tie!");
            if(computerChoice === "p"){
                computerScore++;
            }
            if (computerChoice  === "s") {
                humanScore++;
            }
            break;
        case "p":
            if(computerChoice === "p") console.log("It's a tie!");
            if(computerChoice === "s"){
                computerScore++;
            }
            if (computerChoice  === "r") {
                humanScore++;
            }
            break;
        case "s":
            if(computerChoice === "s") console.log("It's a tie!");
            if(computerChoice === "r"){
                computerScore++;
            }
            if (computerChoice  === "p") {
                humanScore++;
            }
            break;
        default:
            break;
    }
    updateScore(score);
}

function updateScore(score){
    score.innerText = `Human ${humanScore} - ${computerScore} Computer`
}


buttons.addEventListener("click", e =>{
    switch(e.target.getAttribute("id")){
        case "r":
            playRound("r", getComputerChoice());
            break;
        case "p":
            playRound("p", getComputerChoice());
            break;
        case "s":
            playRound("s", getComputerChoice());
            break;
    }
})
function getComputerChoice(){
    const choice = (Math.floor((Math.random()) * 10) % 3) + 1;
    return choice === 1 ? "rock" : choice === 2 ? "paper" : "scissors";
}

function getHumanChoice(){
    const input = prompt().trim().toLowerCase();
    return input;
}

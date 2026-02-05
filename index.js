function getComputerChoice(){
    const choice = (Math.floor((Math.random()) * 10) % 3) + 1;
    return choice === 1 ? "rock" : choice === 2 ? "paper" : "scissors";
}

for (let i = 0; i < 20; i++) {
    console.log(getComputerChoice());
}
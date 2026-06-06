let win = 0;
let lose = 0;
let draw = 0;

function resetGame() {
    win = 0;
    lose = 0;
    draw = 0;

    document.getElementById("win").textContent = 0;
    document.getElementById("lose").textContent = 0;
    document.getElementById("draw").textContent = 0;

    document.getElementById("result").textContent = "Choose your move";
    document.getElementById("harsh-choice").textContent = "---";
    document.getElementById("computers-choice").textContent = "---";
}

function getEmoji(choice) {
    if (choice === "rock") return "✊";
    if (choice === "paper") return "✋";
    if (choice === "scissors") return "✌️";
}

function playGame(harshChoice){

    const choices = ["rock", "paper", "scissors"];
    const computerChoice = choices[Math.floor(Math.random() * 3)];

// show rock, papaer, scissors emoji
    document.getElementById("harsh-choice").textContent = getEmoji(harshChoice);
    document.getElementById("computers-choice").textContent = getEmoji(computerChoice);

//add shake animation to rock, paper, scissors emojis
    let playerEl = document.getElementById("harsh-choice");
    let computerEl = document.getElementById("computers-choice");

    playerEl.classList.add("shake");
    computerEl.classList.add("shake");

    setTimeout(() => {
        playerEl.classList.remove("shake");
        computerEl.classList.remove("shake");
    }, 500);    

    let result = "";

    if(harshChoice === computerChoice){
        result = "Its a Draw";
        draw++;
    }else if(
        (harshChoice === "rock" && computerChoice === "scissors") ||
        (harshChoice ==="scissors" && computerChoice ==="paper") ||
        (harshChoice ==="paper" && computerChoice === "rock")
    ){
        result = "You Win!";
        win++;
    }else{
        result = "You Lose";
        lose++;
    }

    document.getElementById("result").textContent = result;

    document.getElementById("win").textContent = win;
    document.getElementById("lose").textContent = lose;
    document.getElementById("draw").textContent = draw;

}


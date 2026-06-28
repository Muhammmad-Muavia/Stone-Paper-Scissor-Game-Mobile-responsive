let userScore = 0;
let compScore = 0;

const msg = document.querySelector("#winner-line")

const userScorePara = document.querySelector("#User-score")
const compScorePara = document.querySelector("#Comp-score")

const genCompChoice = () => {
    const options = ["stone", "paper", "scissors"];
    const randomIndex = Math.floor(Math.random() * 3);
    return options [randomIndex]
}

const playGame = (images) => {
    console.log("user choice =", images);
    const compChoice = genCompChoice();
    console.log("Computer Choice =", compChoice);
    if (images === compChoice) {
        drawGame();
    }
    else {
        let userWin = true;
        if (images === "stone") {
            userWin = compChoice === "paper" ? false : true;
        }
        else if(images === "paper") {
            userWin = compChoice === "scissors" ? false : true;
        }
        else {
            userWin = compChoice === "stone" ? false : true;
        }
        showWinner(userWin, images, compChoice);
    }
}

const showWinner = (userWin, images, compChoice) => {
    if (userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `You Win, Your ${images} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    }
    else {
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = `You Lose, ${compChoice} beats your ${images}`;
        msg.style.backgroundColor = "red";
    }
}

const drawGame = () => {
    msg.innerText = "Game was draw";
    msg.style.backgroundColor = "orange";
}

const images = document.querySelectorAll("#Gameimg");
images.forEach((Gameimg) => {
    Gameimg.addEventListener("click", () => {
        const images = Gameimg.getAttribute("data-choice")
        playGame(images)
    })
})
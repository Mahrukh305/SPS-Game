/* =========================================================
   STONE • PAPER • SCISSORS
   COMPLETE GAME JAVASCRIPT
   ========================================================= */
/* =========================================================
   SOUND EFFECTS
   ========================================================= */

const sounds = {

    click: new Audio("assets/sounds/click.mp3"),

    win: new Audio("assets/sounds/win.mp3"),

    lose: new Audio("assets/sounds/lose.mp3")

};


function playSound(soundName) {

    const sound = sounds[soundName];

    if (!sound) {
        return;
    }

    sound.currentTime = 0;

    sound.play().catch(() => {
        // Browser may block audio until user interaction.
    });

}

/* =========================================================
   1. GAME VARIABLES
   ========================================================= */

let playerScore = 0;
let computerScore = 0;

let currentRound = 1;

let winStreak = 0;

let gamesPlayed = 0;
let totalWins = 0;
let totalLosses = 0;
let totalDraws = 0;

let gameMode = "classic";

let gameLocked = false;

let playerChoice = null;
let computerChoice = null;


/* =========================================================
   2. CHOICES
   ========================================================= */

const choices = [
    "stone",
    "paper",
    "scissors"
];


const choiceNames = {

    stone: "Stone",

    paper: "Paper",

    scissors: "Scissors"

};


/* =========================================================
   3. CHOICE ICONS
   ========================================================= */

const choiceIcons = {

    stone: "fa-hand-back-fist",

    paper: "fa-hand",

    scissors: "fa-hand-scissors"

};


/* =========================================================
   4. DOM ELEMENTS
   ========================================================= */

const choiceButtons =
    document.querySelectorAll(".choice-card");

const modeButtons =
    document.querySelectorAll(".mode-button");

const playerScoreElement =
    document.getElementById("playerScore");

const computerScoreElement =
    document.getElementById("computerScore");

const roundText =
    document.getElementById("roundText");

const streakElement =
    document.getElementById("streak");

const streakMessage =
    document.getElementById("streakMessage");

const playerBattleChoice =
    document.getElementById("playerBattleChoice");

const computerBattleChoice =
    document.getElementById("computerBattleChoice");

const playerChoiceName =
    document.getElementById("playerChoiceName");

const computerChoiceName =
    document.getElementById("computerChoiceName");

const resultText =
    document.getElementById("resultText");

const resultTitle =
    document.getElementById("resultTitle");

const resultMessage =
    document.getElementById("resultMessage");

const resultIcon =
    document.getElementById("resultIcon");

const countdown =
    document.getElementById("countdown");

const newGameButton =
    document.getElementById("newGameButton");

const resetButton =
    document.getElementById("resetButton");

const themeToggle =
    document.getElementById("themeToggle");

const gamesPlayedElement =
    document.getElementById("gamesPlayed");

const totalWinsElement =
    document.getElementById("totalWins");

const totalLossesElement =
    document.getElementById("totalLosses");

const totalDrawsElement =
    document.getElementById("totalDraws");

const winRateElement =
    document.getElementById("winRate");

const winProgress =
    document.getElementById("winProgress");

const gameOverModal =
    document.getElementById("gameOverModal");

const closeModal =
    document.getElementById("closeModal");

const modalIcon =
    document.getElementById("modalIcon");

const modalTitle =
    document.getElementById("modalTitle");

const modalMessage =
    document.getElementById("modalMessage");

const modalPlayerScore =
    document.getElementById("modalPlayerScore");

const modalComputerScore =
    document.getElementById("modalComputerScore");

const modalNewGame =
    document.getElementById("modalNewGame");


/* =========================================================
   5. START GAME
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    loadSavedData();

    updateAllUI();

    setupEventListeners();

});


/* =========================================================
   6. EVENT LISTENERS
   ========================================================= */

function setupEventListeners() {


    /* ---------------------------------------------
       CHOICE BUTTONS
    --------------------------------------------- */

    choiceButtons.forEach(button => {

        button.addEventListener("click", () => {

            const choice =
                button.dataset.choice;

            playRound(choice);

        });

    });


    /* ---------------------------------------------
       GAME MODE BUTTONS
    --------------------------------------------- */

    modeButtons.forEach(button => {

        button.addEventListener("click", () => {

            const selectedMode =
                button.dataset.mode;

            changeGameMode(selectedMode);

        });

    });


    /* ---------------------------------------------
       NEW GAME
    --------------------------------------------- */

    newGameButton.addEventListener(
        "click",
        startNewGame
    );


    /* ---------------------------------------------
       RESET SCORE
    --------------------------------------------- */

    resetButton.addEventListener(
        "click",
        resetEverything
    );


    /* ---------------------------------------------
       THEME
    --------------------------------------------- */

    themeToggle.addEventListener(
        "click",
        toggleTheme
    );


    /* ---------------------------------------------
       MODAL
    --------------------------------------------- */

    closeModal.addEventListener(
        "click",
        closeGameOverModal
    );


    modalNewGame.addEventListener(
        "click",
        () => {

            closeGameOverModal();

            startNewGame();

        }
    );


    /* ---------------------------------------------
       CLICK OUTSIDE MODAL
    --------------------------------------------- */

    gameOverModal.addEventListener(
        "click",
        event => {

            if (
                event.target.classList.contains(
                    "modal-overlay"
                )
            ) {

                closeGameOverModal();

            }

        }
    );


    /* ---------------------------------------------
       KEYBOARD CONTROLS
    --------------------------------------------- */

    document.addEventListener(
        "keydown",
        handleKeyboard
    );

}


/* =========================================================
   7. PLAY ROUND
   ========================================================= */

function playRound(selectedChoice) {


    if (gameLocked) {

        return;

    }


    playerChoice = selectedChoice;


    /* ---------------------------------------------
       LOCK BUTTONS
    --------------------------------------------- */

    gameLocked = true;

    setChoiceButtonsDisabled(true);


    /* ---------------------------------------------
       SELECTED CARD ANIMATION
    --------------------------------------------- */

    highlightSelectedCard(selectedChoice);


    /* ---------------------------------------------
       SHOW COUNTDOWN
    --------------------------------------------- */

    startCountdown(() => {

        computerChoice =
            getComputerChoice();


        showBattleChoices(
            playerChoice,
            computerChoice
        );


        determineWinner();

    });

}


/* =========================================================
   8. COUNTDOWN
   ========================================================= */

function startCountdown(callback) {

    let count = 3;

    countdown.classList.remove("hidden");

    countdown.textContent = count;

    countdown.classList.remove("show");

    void countdown.offsetWidth;

    countdown.classList.add("show");


    const interval = setInterval(() => {

        count--;


        if (count > 0) {

            countdown.textContent = count;

            countdown.classList.remove("show");

            void countdown.offsetWidth;

            countdown.classList.add("show");

        }


        else {

            countdown.textContent = "GO!";

            countdown.classList.remove("show");

            void countdown.offsetWidth;

            countdown.classList.add("show");


            clearInterval(interval);


            setTimeout(() => {

                countdown.classList.add("hidden");

                callback();

            }, 350);

        }

    }, 700);

}


/* =========================================================
   9. COMPUTER CHOICE
   ========================================================= */

function getComputerChoice() {

    const randomIndex =
        Math.floor(
            Math.random() * choices.length
        );

    return choices[randomIndex];

}


/* =========================================================
   10. SHOW BATTLE CHOICES
   ========================================================= */

function showBattleChoices(
    player,
    computer
) {


    /* ---------------------------------------------
       PLAYER
    --------------------------------------------- */

    playerBattleChoice.innerHTML = `

        <div class="question-mark">

            <i class="fa-solid ${choiceIcons[player]}"></i>

        </div>

    `;


    /* ---------------------------------------------
       COMPUTER
    --------------------------------------------- */

    computerBattleChoice.innerHTML = `

        <div class="question-mark">

            <i class="fa-solid ${choiceIcons[computer]}"></i>

        </div>

    `;


    /* ---------------------------------------------
       NAMES
    --------------------------------------------- */

    playerChoiceName.textContent =
        choiceNames[player];

    computerChoiceName.textContent =
        choiceNames[computer];


    /* ---------------------------------------------
       BATTLE STYLES
    --------------------------------------------- */

    playerBattleChoice.classList.add(
        "player-selected"
    );

    computerBattleChoice.classList.add(
        "computer-selected"
    );

}


/* =========================================================
   11. DETERMINE WINNER
   ========================================================= */

function determineWinner() {

    let result;


    if (playerChoice === computerChoice) {

        result = "draw";

    }


    else if (

        (
            playerChoice === "stone" &&
            computerChoice === "scissors"
        )

        ||

        (
            playerChoice === "paper" &&
            computerChoice === "stone"
        )

        ||

        (
            playerChoice === "scissors" &&
            computerChoice === "paper"
        )

    ) {

        result = "win";

    }


    else {

        result = "lose";

    }


    processResult(result);

}


/* =========================================================
   12. PROCESS RESULT
   ========================================================= */

function processResult(result) {


    gamesPlayed++;


    if (result === "win") {

        playerScore++;

        totalWins++;

        winStreak++;

        showWinResult();

    }


    else if (result === "lose") {

        computerScore++;

        totalLosses++;

        winStreak = 0;

        showLoseResult();

    }


    else {

        totalDraws++;

        showDrawResult();

    }


    currentRound++;


    updateAllUI();

    saveData();


    /* ---------------------------------------------
       CHECK BEST OF 5
    --------------------------------------------- */

    if (gameMode === "best5") {

        if (
            playerScore >= 3 ||
            computerScore >= 3
        ) {

            setTimeout(() => {

                showGameOverModal();

            }, 900);


            return;

        }

    }


    /* ---------------------------------------------
       UNLOCK GAME
    --------------------------------------------- */

    setTimeout(() => {

        gameLocked = false;

        setChoiceButtonsDisabled(false);

    }, 900);

}


/* =========================================================
   13. WIN RESULT
   ========================================================= */

function showWinResult() {


    resultTitle.textContent =
        "🎉 You Win!";


    resultMessage.textContent =
        `${choiceNames[playerChoice]} beats ${choiceNames[computerChoice]}!`;


    resultText.textContent =
        "Victory!";


    resultIcon.innerHTML = `
        <i class="fa-solid fa-trophy"></i>
    `;


    resultIcon.style.color =
        "var(--green)";


    resultIcon.style.background =
        "rgba(54, 226, 155, 0.1)";


    streakMessage.textContent =
        getStreakMessage();


    playerBattleChoice.classList.add(
        "win-animation"
    );


    setTimeout(() => {

        playerBattleChoice.classList.remove(
            "win-animation"
        );

    }, 900);

}


/* =========================================================
   14. LOSE RESULT
   ========================================================= */

function showLoseResult() {


    resultTitle.textContent =
        "😢 You Lose!";


    resultMessage.textContent =
        `${choiceNames[computerChoice]} beats ${choiceNames[playerChoice]}.`;


    resultText.textContent =
        "Computer Wins";


    resultIcon.innerHTML = `
        <i class="fa-solid fa-xmark"></i>
    `;


    resultIcon.style.color =
        "var(--red)";


    resultIcon.style.background =
        "rgba(255, 85, 119, 0.1)";


    streakMessage.textContent =
        "Your streak has ended. Try again!";


    computerBattleChoice.classList.add(
        "lose-animation"
    );


    setTimeout(() => {

        computerBattleChoice.classList.remove(
            "lose-animation"
        );

    }, 900);

}


/* =========================================================
   15. DRAW RESULT
   ========================================================= */

function showDrawResult() {


    resultTitle.textContent =
        "🤝 It's a Draw!";


    resultMessage.textContent =
        `Both chose ${choiceNames[playerChoice]}.`;


    resultText.textContent =
        "Draw";


    resultIcon.innerHTML = `
        <i class="fa-solid fa-equals"></i>
    `;


    resultIcon.style.color =
        "var(--yellow)";


    resultIcon.style.background =
        "rgba(255, 200, 87, 0.1)";


    streakMessage.textContent =
        "Nobody wins this round!";


    playerBattleChoice.classList.add(
        "draw-animation"
    );


    computerBattleChoice.classList.add(
        "draw-animation"
    );


    setTimeout(() => {

        playerBattleChoice.classList.remove(
            "draw-animation"
        );

        computerBattleChoice.classList.remove(
            "draw-animation"
        );

    }, 900);

}


/* =========================================================
   16. STREAK MESSAGE
   ========================================================= */

function getStreakMessage() {

    if (winStreak === 1) {

        return "🔥 Great start!";

    }


    if (winStreak === 2) {

        return "🔥 You're warming up!";

    }


    if (winStreak === 3) {

        return "🔥 THREE IN A ROW!";

    }


    if (winStreak >= 4) {

        return "🔥 UNSTOPPABLE!";

    }


    return "Start your winning streak!";

}


/* =========================================================
   17. UPDATE ALL UI
   ========================================================= */

function updateAllUI() {

    updateScores();

    updateRound();

    updateStreak();

    updateStatistics();

    updateWinRate();

}


/* =========================================================
   18. UPDATE SCORES
   ========================================================= */

function updateScores() {

    playerScoreElement.textContent =
        playerScore;

    computerScoreElement.textContent =
        computerScore;


    playerScoreElement.classList.remove(
        "score-pop"
    );

    computerScoreElement.classList.remove(
        "score-pop"
    );


    void playerScoreElement.offsetWidth;
    void computerScoreElement.offsetWidth;


    if (playerScore > 0) {

        playerScoreElement.classList.add(
            "score-pop"
        );

    }


    if (computerScore > 0) {

        computerScoreElement.classList.add(
            "score-pop"
        );

    }

}


/* =========================================================
   19. UPDATE ROUND
   ========================================================= */

function updateRound() {

    if (gameMode === "classic") {

        roundText.textContent =
            `Round ${currentRound}`;

    }


    else {

        roundText.textContent =
            `Best of 5 • Round ${currentRound}`;

    }

}


/* =========================================================
   20. UPDATE STREAK
   ========================================================= */

function updateStreak() {

    streakElement.textContent =
        winStreak;


    const streakIcon =
        document.querySelector(".streak-icon");


    if (winStreak >= 3) {

        streakIcon.classList.add(
            "streak-fire"
        );

    }


    else {

        streakIcon.classList.remove(
            "streak-fire"
        );

    }

}


/* =========================================================
   21. UPDATE STATISTICS
   ========================================================= */

function updateStatistics() {

    gamesPlayedElement.textContent =
        gamesPlayed;

    totalWinsElement.textContent =
        totalWins;

    totalLossesElement.textContent =
        totalLosses;

    totalDrawsElement.textContent =
        totalDraws;

}


/* =========================================================
   22. UPDATE WIN RATE
   ========================================================= */

function updateWinRate() {

    if (gamesPlayed === 0) {

        winRateElement.textContent =
            "0%";

        winProgress.style.width =
            "0%";

        return;

    }


    const rate =
        Math.round(
            (totalWins / gamesPlayed) * 100
        );


    winRateElement.textContent =
        `${rate}%`;


    winProgress.style.width =
        `${rate}%`;

}


/* =========================================================
   23. HIGHLIGHT SELECTED CARD
   ========================================================= */

function highlightSelectedCard(choice) {

    choiceButtons.forEach(button => {

        button.classList.remove(
            "selected"
        );

    });


    const selectedButton =
        document.querySelector(
            `[data-choice="${choice}"]`
        );


    if (selectedButton) {

        selectedButton.classList.add(
            "selected"
        );

    }

}


/* =========================================================
   24. DISABLE CHOICE BUTTONS
   ========================================================= */

function setChoiceButtonsDisabled(disabled) {

    choiceButtons.forEach(button => {

        button.disabled = disabled;


        if (disabled) {

            button.style.pointerEvents =
                "none";

            button.style.opacity =
                "0.65";

        }


        else {

            button.style.pointerEvents =
                "auto";

            button.style.opacity =
                "1";

        }

    });

}


/* =========================================================
   25. CHANGE GAME MODE
   ========================================================= */

function changeGameMode(mode) {


    if (gameLocked) {

        return;

    }


    gameMode = mode;


    modeButtons.forEach(button => {

        button.classList.remove(
            "active"
        );

    });


    const selectedModeButton =
        document.querySelector(
            `[data-mode="${mode}"]`
        );


    if (selectedModeButton) {

        selectedModeButton.classList.add(
            "active"
        );

    }


    startNewGame();

}


/* =========================================================
   26. START NEW GAME
   ========================================================= */

function startNewGame() {


    playerScore = 0;

    computerScore = 0;

    currentRound = 1;

    winStreak = 0;

    playerChoice = null;

    computerChoice = null;

    gameLocked = false;


    setChoiceButtonsDisabled(false);


    /* ---------------------------------------------
       RESET BATTLE
    --------------------------------------------- */

    playerBattleChoice.innerHTML = `

        <div class="question-mark">

            <i class="fa-solid fa-question"></i>

        </div>

    `;


    computerBattleChoice.innerHTML = `

        <div class="question-mark">

            <i class="fa-solid fa-question"></i>

        </div>

    `;


    playerBattleChoice.classList.remove(
        "player-selected"
    );

    computerBattleChoice.classList.remove(
        "computer-selected"
    );


    playerChoiceName.textContent =
        "Waiting...";

    computerChoiceName.textContent =
        "Waiting...";


    /* ---------------------------------------------
       RESET RESULT
    --------------------------------------------- */

    resultTitle.textContent =
        "Make Your Move!";


    resultMessage.textContent =
        "Choose one of the three options below to start the battle.";


    resultText.textContent =
        "Make your move";


    resultIcon.innerHTML = `
        <i class="fa-solid fa-hand-pointer"></i>
    `;


    resultIcon.style.color =
        "var(--purple-light)";


    resultIcon.style.background =
        "rgba(155, 108, 255, 0.1)";


    streakMessage.textContent =
        "Start your winning streak!";


    /* ---------------------------------------------
       RESET CHOICE CARDS
    --------------------------------------------- */

    choiceButtons.forEach(button => {

        button.classList.remove(
            "selected"
        );

    });


    updateAllUI();

}


/* =========================================================
   27. RESET EVERYTHING
   ========================================================= */

function resetEverything() {


    const confirmed =
        confirm(
            "Are you sure you want to reset all scores and statistics?"
        );


    if (!confirmed) {

        return;

    }


    playerScore = 0;

    computerScore = 0;

    currentRound = 1;

    winStreak = 0;

    gamesPlayed = 0;

    totalWins = 0;

    totalLosses = 0;

    totalDraws = 0;

    playerChoice = null;

    computerChoice = null;


    localStorage.removeItem(
        "spsGameData"
    );


    startNewGame();

}


/* =========================================================
   28. GAME OVER MODAL
   ========================================================= */

function showGameOverModal() {


    modalPlayerScore.textContent =
        playerScore;

    modalComputerScore.textContent =
        computerScore;


    if (playerScore > computerScore) {

        modalTitle.textContent =
            "🏆 You Won!";


        modalMessage.textContent =
            "Amazing! You defeated the computer and won the match.";


        modalIcon.innerHTML = `
            <i class="fa-solid fa-trophy"></i>
        `;


        modalIcon.style.color =
            "var(--yellow)";

    }


    else {

        modalTitle.textContent =
            "🤖 Computer Won!";


        modalMessage.textContent =
            "Good game! Take another shot and beat the computer.";


        modalIcon.innerHTML = `
            <i class="fa-solid fa-robot"></i>
        `;


        modalIcon.style.color =
            "var(--red)";

    }


    gameOverModal.classList.remove(
        "hidden"
    );


    gameLocked = true;

}


/* =========================================================
   29. CLOSE MODAL
   ========================================================= */

function closeGameOverModal() {

    gameOverModal.classList.add(
        "hidden"
    );

}


/* =========================================================
   30. THEME TOGGLE
   ========================================================= */

function toggleTheme() {

    document.body.classList.toggle(
        "light-theme"
    );


    const isLight =
        document.body.classList.contains(
            "light-theme"
        );


    if (isLight) {

        themeToggle.innerHTML = `
            <i class="fa-solid fa-sun"></i>
        `;

        localStorage.setItem(
            "spsTheme",
            "light"
        );

    }


    else {

        themeToggle.innerHTML = `
            <i class="fa-solid fa-moon"></i>
        `;

        localStorage.setItem(
            "spsTheme",
            "dark"
        );

    }

}


/* =========================================================
   31. LOAD SAVED THEME
   ========================================================= */

function loadSavedTheme() {

    const savedTheme =
        localStorage.getItem(
            "spsTheme"
        );


    if (savedTheme === "light") {

        document.body.classList.add(
            "light-theme"
        );


        themeToggle.innerHTML = `
            <i class="fa-solid fa-sun"></i>
        `;

    }

}


/* =========================================================
   32. SAVE GAME DATA
   ========================================================= */

function saveData() {

    const gameData = {

        gamesPlayed,

        totalWins,

        totalLosses,

        totalDraws,

        winStreak

    };


    localStorage.setItem(
        "spsGameData",
        JSON.stringify(gameData)
    );

}


/* =========================================================
   33. LOAD SAVED DATA
   ========================================================= */

function loadSavedData() {


    loadSavedTheme();


    const savedData =
        localStorage.getItem(
            "spsGameData"
        );


    if (!savedData) {

        return;

    }


    try {

        const data =
            JSON.parse(savedData);


        gamesPlayed =
            data.gamesPlayed || 0;


        totalWins =
            data.totalWins || 0;


        totalLosses =
            data.totalLosses || 0;


        totalDraws =
            data.totalDraws || 0;


        winStreak =
            data.winStreak || 0;

    }


    catch (error) {

        console.log(
            "Could not load saved game data."
        );

    }

}


/* =========================================================
   34. KEYBOARD CONTROLS
   ========================================================= */

function handleKeyboard(event) {


    if (gameLocked) {

        return;

    }


    switch (event.key) {


        case "1":

            playRound("stone");

            break;


        case "2":

            playRound("paper");

            break;


        case "3":

            playRound("scissors");

            break;


        case "r":
        case "R":

            startNewGame();

            break;


        case "t":
        case "T":

            toggleTheme();

            break;

    }

}


/* =========================================================
   35. INITIAL UI
   ========================================================= */

updateAllUI();
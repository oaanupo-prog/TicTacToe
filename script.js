const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

const gameScreen = document.getElementById("gameScreen");
const resultScreen = document.getElementById("resultScreen");
const resultText = document.getElementById("resultText");

let currentPlayer = "X";
let gameActive = true;

const winPatterns = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
];

cells.forEach((cell, index) => {
    cell.addEventListener("click", () => handleClick(cell, index));
});

function handleClick(cell, index) {
    if (cell.textContent !== "" || !gameActive) return;

    cell.textContent = currentPlayer;

    if (checkWinner()) {
        showResult(`🎉 Player ${currentPlayer} Wins!`);
        return;
    }

    if (isDraw()) {
        showResult("🤝 It's a Draw!");
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `Player ${currentPlayer} Turn`;
}

function checkWinner() {
    return winPatterns.some(pattern =>
        pattern.every(i => cells[i].textContent === currentPlayer)
    );
}

function isDraw() {
    return [...cells].every(cell => cell.textContent !== "");
}

function showResult(message) {
    gameActive = false;
    resultText.textContent = message;
    resultScreen.style.display = "flex";
}

function newGame() {
    cells.forEach(cell => cell.textContent = "");
    currentPlayer = "X";
    gameActive = true;

    statusText.textContent = "Player X Turn";
    resultScreen.style.display = "none";
}

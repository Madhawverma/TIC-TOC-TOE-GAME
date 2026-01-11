const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");

let currentPlayer = "X";
let gameActive = true;
let gameState = ["", "", "", "", "", "", "", "", ""];

const winningConditions = [
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6]
];

function handleCellClick() {
  const index = this.getAttribute("data-index");

  if (gameState[index] !== "" || !gameActive) return;

  gameState[index] = currentPlayer;
  this.textContent = currentPlayer;

  checkWinner();
}

function checkWinner() {
  let roundWon = false;

  for (let condition of winningConditions) {
    const [a, b, c] = condition;
    if (
      gameState[a] &&
      gameState[a] === gameState[b] &&
      gameState[a] === gameState[c]
    ) {
      roundWon = true;
      break;
    }
  }

  if (roundWon) {
    statusText.textContent = `Player ${currentPlayer} Wins 🎉`;
    gameActive = false;
    return;
  }

  if (!gameState.includes("")) {
    statusText.textContent = "It's a Draw 🤝";
    gameActive = false;
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.textContent = `Player ${currentPlayer}'s turn`;
}

function restartGame() {
  currentPlayer = "X";
  gameActive = true;
  gameState = ["", "", "", "", "", "", "", "", ""];
  statusText.textContent = "Player X's turn";
  cells.forEach(cell => cell.textContent = "");
}

cells.forEach(cell => cell.addEventListener("click", handleCellClick));
restartBtn.addEventListener("click", restartGame);
let gamesPlayed = 0;
let xWins = 0;
let oWins = 0;
statusText.textContent = "Player X's turn";
const originalRestartGame = restartGame;
restartGame = function() {
    originalRestartGame();
    
    if (gamesPlayed >= 5) {
        gamesPlayed = 0;
        xWins = 0;
        oWins = 0;
    }
};
gamesPlayed++;
statusText.textContent = `Player ${currentPlayer}'s turn (X: ${xWins} | O: ${oWins})`;
const originalCheckWinner = checkWinner;
checkWinner = function() {
    let roundWon = false;

    for (let condition of winningConditions) {
        const [a, b, c] = condition;
        if (
            gameState[a] &&
            gameState[a] === gameState[b] &&
            gameState[a] === gameState[c]
        ) {
            roundWon = true;
            break;
        }
    }

    if (roundWon) {
        if (currentPlayer === "X") xWins++;
        else oWins++;
        
        statusText.textContent = `Player ${currentPlayer} Wins! (X: ${xWins} | O: ${oWins})`;
        gameActive = false;
        
        if (gamesPlayed >= 5) {
            const winner = xWins > oWins ? "X" : "O";
            alert(`You win the series! Player ${winner} wins 3+ games!`);
            restartSeries();
        }
        return;
    }

function restartSeries() {
    gamesPlayed = 0;
    xWins = 0;
    oWins = 0;
    restartGame();
}

    if (!gameState.includes("")) {
        statusText.textContent = `Draw! (X: ${xWins} | O: ${oWins})`;
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `Game ${gamesPlayed}/5 - Player ${currentPlayer}'s turn`;
};
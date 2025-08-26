document.addEventListener("DOMContentLoaded", () => {
  const board = document.getElementById("game-board");
  const status = document.getElementById("status");
  const resetBtn = document.getElementById("resetBtn");

  let currentPlayer = "X";
  let gameActive = true;
  let cells = ["", "", "", "", "", "", "", "", ""];

  const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8], // rows
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8], // columns
    [0, 4, 8],
    [2, 4, 6]  // diagonals
  ];

  function renderBoard() {
    board.innerHTML = "";
    for (let i = 0; i < 9; i++) {
      const cell = document.createElement("div");
      cell.classList.add("cell");
      cell.dataset.index = i;
      cell.textContent = cells[i];
      board.appendChild(cell);
    }
  }

  function checkWinner() {
    for (let pattern of winPatterns) {
      const [a, b, c] = pattern;
      if (cells[a] && cells[a] === cells[b] && cells[a] === cells[c]) {
        gameActive = false;
        status.textContent = `🎉 Player ${cells[a]} Wins!`;
        highlightCells(pattern);
        return;
      }
    }

    if (!cells.includes("")) {
      gameActive = false;
      status.textContent = "🤝 It's a Draw!";
    }
  }

  function highlightCells(pattern) {
    pattern.forEach(index => {
      board.children[index].style.backgroundColor = "#28a745";
      board.children[index].style.color = "#fff";
    });
  }

  function handleCellClick(e) {
    const index = e.target.dataset.index;
    if (!gameActive || cells[index]) return;

    cells[index] = currentPlayer;
    e.target.textContent = currentPlayer;
    checkWinner();

    if (gameActive) {
      currentPlayer = currentPlayer === "X" ? "O" : "X";
      status.textContent = `Player ${currentPlayer}'s Turn`;
    }
  }

  function resetGame() {
    cells = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameActive = true;
    status.textContent = `Player X's Turn`;
    renderBoard();
  }

  board.addEventListener("click", handleCellClick);
  resetBtn.addEventListener("click", resetGame);

  renderBoard();
});

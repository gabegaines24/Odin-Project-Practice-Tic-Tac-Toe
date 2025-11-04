const gameboard = {
  row1: ['', '', ''],
  row2: ['', '', ''],
  row3: ['', '', ''],
};

function CreatePlayer(name, symbol) {
  return {
    name,
    symbol,
    placeMarker(gameboard, row, column) {
      const rowKey = `row${row}`;
      if (gameboard[rowKey][column] === '') {
        gameboard[rowKey][column] = this.symbol;
        return true;
      } else {
        console.log("That spot is already taken!");
        return false;
      }
    },
  };
}

const player1 = CreatePlayer("Player 1", "X");
const player2 = CreatePlayer("Player 2", "O");
let currentPlayer = player1;

let boardElement;
let messageElement;
let resetBtn;

function renderBoard() {
  boardElement.innerHTML = '';
  Object.values(gameboard).forEach((row, rIndex) => {
    row.forEach((cell, cIndex) => {
      const div = document.createElement('div');
      div.classList.add('cell');
      div.textContent = cell;
      div.addEventListener('click', () => handleCellClick(rIndex, cIndex));
      boardElement.appendChild(div);
    });
  });
}

function handleCellClick(rIndex, cIndex) {
  if (checkWinner(gameboard) || isBoardFull(gameboard)) return;

  if (currentPlayer.placeMarker(gameboard, rIndex + 1, cIndex)) {
    renderBoard();

    if (checkWinner(gameboard)) {
      messageElement.textContent = `${currentPlayer.name} has won!`;
      return;
    }

    if (isBoardFull(gameboard)) {
      messageElement.textContent = "It's a tie!";
      return;
    }

    currentPlayer = currentPlayer === player1 ? player2 : player1;
    messageElement.textContent = `${currentPlayer.name}'s turn`;
  }
}

function ResetBoard() {
  for (let key in gameboard) {
    gameboard[key] = ['', '', ''];
  }
  currentPlayer = player1;
  messageElement.textContent = `${currentPlayer.name}'s turn`;
  renderBoard();
}

function isBoardFull(gameboard) {
  return Object.values(gameboard).every(row => row.every(cell => cell !== ''));
}

function checkWinner(gameboard) {
  const rows = Object.values(gameboard);

  // Check rows
  for (const row of rows) {
    if (row.every(cell => cell === row[0] && row[0] !== '')) return true;
  }

  // Check columns
  for (let i = 0; i < 3; i++) {
    if (
      rows[0][i] !== '' &&
      rows[0][i] === rows[1][i] &&
      rows[1][i] === rows[2][i]
    ) return true;
  }

  // Check diagonals
  if (
    rows[0][0] !== '' &&
    rows[0][0] === rows[1][1] &&
    rows[1][1] === rows[2][2]
  ) return true;

  if (
    rows[0][2] !== '' &&
    rows[0][2] === rows[1][1] &&
    rows[1][1] === rows[2][0]
  ) return true;

  return false;
}

document.addEventListener('DOMContentLoaded', () => {
  boardElement = document.getElementById("board");
  messageElement = document.getElementById("message");
  resetBtn = document.getElementById("resetBtn");

  resetBtn.addEventListener('click', ResetBoard);
  ResetBoard();
});
  
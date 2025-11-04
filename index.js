const gameboard = {
    row1: ['', '', ''],
    row2: ['', '', ''],
    row3: ['', '', ''],
}



function CreatePlayer(name, symbol) {
    return {
        name,
        symbol,
        placeMarker(gameboard, row, column) {
            const rowKey = `row${row}`;
            if (gameboard[rowKey][column - 1] === '') {
                gameboard[rowKey][column - 1] = this.symbol;
                return true;
            } else {
                console.log("That spot is already taken!");
                return false;
            }
        }
    };
}

const player1 = CreatePlayer("player 1", "X");
const player2 = CreatePlayer("player 2", "O");

function PrintGameboard(gameboard){
    console.log("--------------");
    const rows = Object.values(gameboard);
    rows.forEach(row=>{
        console.log(`|${row.map(cell => cell || ' ').join(' | ')}|`);
    })
    console.log("--------------");
}

function isBoardFull(gameboard){
    return Object.values(gameboard).every(row => row.every(cell => cell !== ''));
}

function checkWinner(gameboard) {
    const rows = Object.values(gameboard);

    // Check rows
    for (const row of rows) {
        if (row.every(cell => cell === row[0] && row[0] !== '')) {
            return true;
        }
    }

    // Check columns
    for (let i = 0; i < 3; i++) {
        if (
            rows[0][i] !== '' &&
            rows[0][i] === rows[1][i] &&
            rows[1][i] === rows[2][i]
        ) {
            return true;
        }
    }   

    // Check diagonals
    if (
        rows[0][0] !== '' &&
        rows[0][0] === rows[1][1] &&
        rows[1][1] === rows[2][2]
    ) {
        return true;
    }
    if (
        rows[0][2] !== '' &&
        rows[0][2] === rows[1][1] &&
        rows[1][1] === rows[2][0]
    ) {
        return true;
    }
    return false;
}

function PlayGame() {
    let currentPlayer = player1;

    PrintGameboard(gameboard);

    if (isBoardFull(gameboard)) {
        console.log("It's a tie!");
        return;
    }

    const row = parseInt(prompt(`${currentPlayer.name}, enter the row number (1-3):`));
    const column = parseInt(prompt(`${currentPlayer.name}, enter the column number (1-3):`));

    if (!currentPlayer.placeMarker(gameboard, row, column)) {
        return; // If cell occupied, retry
    }

    if (checkWinner(gameboard)) {
        PrintGameboard(gameboard);
        console.log(`${currentPlayer.name} has won!`);
        return;
    }

    currentPlayer = currentPlayer === player1 ? player2 : player1;
    
}

while (true) {
    for (let key in gameboard) {
        gameboard[key] = ['', '', ''];
    }

    PlayGame();

    const playAgain = prompt("Do you want to play again? (y/n");
    if (playAgain.toLowerCase() !== 'y') {
        break;
    }
}
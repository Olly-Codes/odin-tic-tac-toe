const gameBoard = (() => {
    const rows = 3;
    const columns = 3;
    const board = [];

    for(let i = 0; i < rows; i++) {
        board[i] = [];
        for (let j = 0; j < columns; j++) {
            board[i].push(cell());
        }
    }

    const getBoard = () => board;

    const printBoard = () => {
        const boardCellValues = board.map(
            (row) => row.map((cell) => cell.getValue())
        );
        console.log(boardCellValues);
    };

    const placeMarker = (row, column, playerMarker) => {
        const playerCell = board[row][column];

        if (playerCell.getValue() !== " ") {
            console.log("Marker already present");
            return false;
        }

        playerCell.addMarker(playerMarker);
        return true;
    }

    return { getBoard, printBoard, placeMarker };
})();

function cell() {
    let value = " ";

    const addMarker = (playerMarker) => {
        value = playerMarker;
    }

    const getValue = () => value;

    return { addMarker, getValue };
}

const gameController = (
    (playerOne = "Player One", playerTwo = "Player Two") => {
    const board = gameBoard;
    const players = [
        {
            name: playerOne,
            marker: "X",
        },
        {
            name: playerTwo,
            marker: "O",
        },
    ];

    let activePlayer = players[0];

    const getActivePlayer = () => activePlayer;

    const switchPlayerTurn = () => {
        activePlayer = activePlayer === players[0] ? players[1] : players[0];
    };

    const printNewRound = () => {
        board.printBoard();
        console.log((`${getActivePlayer().name}'s turn to play`));
    };

    const playRound = (row, column) => {
        console.log(
            `Placing ${getActivePlayer().name}'s marker into row ${row} and column ${column}`
        );
        const placeMarker = board.placeMarker(row, column, getActivePlayer().marker);
        
        if(!placeMarker) {
            printNewRound();
            return;
        }

        switchPlayerTurn();
        printNewRound();
    }

    return { getActivePlayer, printNewRound, playRound }

})();

const game = gameController;
game.playRound(1, 2);
game.playRound(1, 1);
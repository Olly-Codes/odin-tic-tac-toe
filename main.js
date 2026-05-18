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

    const resetBoard = () => {
        for(let i = 0; i < rows; i++) {
            for(let j = 0; j < columns; j++) {
                board[i][j].addMarker(" ");
            }
        }
    }

    const printBoard = () => {
        const boardCellValues = board.map(
            (row) => row.map((cell) => cell.getValue())
        );
        console.log(boardCellValues);
    };

    const placeMarker = (row, column, playerMarker) => {
        const playerCell = board[row][column];

        if (playerCell.getValue() !== " ") {
            return false;
        }

        playerCell.addMarker(playerMarker);
        return true;
    }

    return { getBoard, printBoard, placeMarker, resetBoard };
})();

function cell() {
    let value = " ";

    const addMarker = (playerMarker) => {
        value = playerMarker;
    }

    const getValue = () => value;

    return { addMarker, getValue };
}

const playerOneName = prompt("Enter Name for Player 1 (X): ");
const playerTwoName = prompt("Enter Name for Player 2 (O): ");

const gameController = (
    (playerOne, playerTwo) => {
    const board = gameBoard;
    const winningCombos = [
        [[0, 0], [0, 1], [0, 2]],
        [[1, 0], [1, 1], [1, 2]],
        [[2, 0], [2, 1], [2, 2]],

        [[0, 0], [1, 0], [2, 0]],
        [[0, 1], [1, 1], [2, 1]],
        [[0, 2], [1, 2], [2, 2]],

        [[0, 0], [1, 1], [2, 2]],
        [[0, 2], [1, 1], [2, 0]],
    ];
    const players = [
        { name: playerOne || "Player One", marker: "X" },
        { name: playerTwo || "Player Two", marker: "O" },
    ];

    let activePlayer = players[0];
    let isGameOver = false;

    const resetGame = () => {
        board.resetBoard();
        activePlayer = players[0];
        isGameOver = false;
    }

    const getActivePlayer = () => activePlayer;
    const getGameState = () => isGameOver;

    const switchPlayerTurn = () => {
        activePlayer = activePlayer === players[0] ? players[1] : players[0];
    };

    const printNewRound = () => {
        board.printBoard();
        if (!isGameOver) {
            console.log((`${getActivePlayer().name}'s turn to play`));
        }
    };

    const checkForWinner = (playerMarker) => {
            const currentBoard = board.getBoard();

            return winningCombos.some((combo) => {
                return combo.every(([row, column]) => {
                    return currentBoard[row][column].getValue() === playerMarker;
                });
            });
        }

    const playRound = (row, column) => {
        if (isGameOver) {
            console.log("The game is over!");
            return;
        }

        console.log(
            `Placing ${getActivePlayer().name}'s marker into row ${row} and column ${column}`
        );

        const placeMarker = board.placeMarker(
            row, column, getActivePlayer().marker
        );
        
        if(!placeMarker) {
            console.log("Marker already present");
            printNewRound();
            return;
        }

        if(checkForWinner(getActivePlayer().marker)) {
            isGameOver = true;
            board.printBoard();
            console.log(`${getActivePlayer().name} wins!`);
            return
        }
        
        switchPlayerTurn();
        printNewRound();
    }

    return { 
        getActivePlayer, 
        printNewRound, 
        playRound, 
        getBoard: board.getBoard,
        getGameState,
        resetGame
    }

})(playerOneName, playerTwoName);

const ScreenController = (() => {
    const game = gameController;
    const turnDiv = document.querySelector(".turn");
    const boardDiv = document.querySelector(".board");
    const resetBtn = document.querySelector(".reset-btn");

    const updateScreen = () => {
        boardDiv.textContent = "";

        const board = game.getBoard();
        console.log(board)
        const activePlayer = game.getActivePlayer();
        const gameState = game.getGameState();

        console.log(gameState);
        if (gameState) {
            turnDiv.textContent = `${activePlayer.name} wins!`;
        } else {
            turnDiv.textContent = `${activePlayer.name}'s turn...`;
        }

        let rowIndex = 0;
        let count = 0;
        let cellCount = [];

        board.forEach((row) => {
            let columnIndex = 0;
            row.forEach((cell) => {
                const cellBtn = document.createElement("button");
                cellBtn.classList.add("cell");
                cellBtn.dataset.row = rowIndex;
                cellBtn.dataset.column = columnIndex;
                cellBtn.textContent = cell.getValue();
                boardDiv.appendChild(cellBtn);
                cellCount.push(count);
                columnIndex++;
                
            });

            if(cellCount.length === 3) {
                rowIndex = 1;
            } else if (cellCount.length === 6) {
                rowIndex = 2;
            }
        });
    }

    function handleBoardClick(e) {
        const selectedRow = e.target.dataset.row;
        const selectedColumn = e.target.dataset.column;

        if (!selectedRow || !selectedColumn) return;

        game.playRound(selectedRow, selectedColumn);
        updateScreen();
    }

    function handleGameReset() {
        game.resetGame();
        updateScreen();
    }
    boardDiv.addEventListener("click", handleBoardClick);
    resetBtn.addEventListener("click", handleGameReset);

    updateScreen();
})();

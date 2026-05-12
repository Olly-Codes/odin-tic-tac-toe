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

    return { getBoard, printBoard };
})();

function cell() {
    let value = " ";

    const addMarker = (playerMarker) => {
        value = playerMarker;
    }

    const getValue = () => value;

    return { addMarker, getValue };
}

console.log(gameBoard.printBoard());
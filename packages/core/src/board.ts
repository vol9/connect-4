export type Player = "red" | "yellow";
export type Cell = Player | null;
export type Board = Cell[][];

export const COLUMNS = 7;
export const ROWS = 6;

export function createBoard(): Board {
  const board: Board = [];
  for (let col = 0; col < COLUMNS; col++) {
    const column: Cell[] = [];
    for (let row = 0; row < ROWS; row++) {
      column.push(null);
    }
    board.push(column);
  }
  return board;
}

export function legalMoves(board: Board): number[] {
  return [0, 1, 2, 3, 4, 5, 6];
}

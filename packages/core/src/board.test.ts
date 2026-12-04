import { it, expect } from "vitest";
import { createBoard, legalMoves } from "./board.js";

it("an empty board has 7 legal moves", () => {
  const board = createBoard();
  const moves = legalMoves(board);
  expect(moves).toEqual([0, 1, 2, 3, 4, 5, 6]);
});

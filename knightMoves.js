/**
 * @typedef {[number, number]} Position - Chess board position as [x, y] coordinates
 */

/**
 * Shows the shortest possible way to get from one chess board square to another by outputting
 * all squares the knight will stop on along the way. If there is more than one fastest path,
 * it may output any one of these paths.
 * @param {Position} startPos - starting position of the square [x, y]
 * @param {Position} endPos - destination position of the square [x, y]
 * @returns {Position[]} array of positions forming the shortest path, from [startPos, ..., endPos]
 * @throws {Error} if positions are invalid, or if no path is found between startPos and endPos
 */
export function knightMoves(startPos, endPos) {
  if (!isValidPosition(startPos)) {
    throw new Error("Starting position is out of bounds!");
  }
  if (!isValidPosition(endPos)) {
    throw new Error("Destination position is out of bounds!");
  }

  if (positionsEqual(startPos, endPos)) {
    return [startPos];
  }

  const cameFrom = new Map();
  const queue = [];
  cameFrom.set(positionToKey(startPos), null);
  queue.push(startPos);

  let currentPos = startPos;
  while (queue.length > 0) {
    currentPos = queue.shift();
    if (positionsEqual(currentPos, endPos)) {
      break;
    }

    const reachablePositions = getValidKnightMovesFrom(currentPos);
    reachablePositions.forEach((reachablePos) => {
      const reachablePosStr = positionToKey(reachablePos);
      if (!cameFrom.has(reachablePosStr)) {
        cameFrom.set(reachablePosStr, currentPos);
        queue.push(reachablePos);
      }
    });
  }

  if (!cameFrom.has(positionToKey(endPos))) {
    throw new Error("No path found (shouldn't happen with valid input)");
  }

  let path = [];
  let current = endPos;
  while (current !== null) {
    path.push(current);
    current = cameFrom.get(positionToKey(current));
  }
  path.reverse();

  console.log(`You made it in ${path.length} moves! Here's your path:`);
  path.forEach((pos) => console.log(pos));
}

/**
 * Takes a knight's position on the chess board,
 * and returns an array of the knight's valid moves from that position
 * @param {Position} pos - knight's [x, y] position on the chess board
 * @returns {number[][]} valid positions the knight can move to. Array full of [x, y] coordinates
 * @throws {Error} if positions are invalid
 */
function getValidKnightMovesFrom(pos) {
  if (!isValidPosition(pos)) {
    throw new Error("Position is out of bounds!");
  }

  const [x, y] = pos;
  const knightMoveOffsets = [
    [2, 1],
    [2, -1],
    [-2, 1],
    [-2, -1],
    [1, 2],
    [1, -2],
    [-1, 2],
    [-1, -2],
  ];
  const possibleKnightMoves = knightMoveOffsets.map(([dx, dy]) => [
    x + dx,
    y + dy,
  ]);
  const validKnightMoves = possibleKnightMoves.filter((move) =>
    isValidPosition(move)
  );

  return validKnightMoves;
}

/**
 * Checks if the position is a valid position on the chess board
 * @param {Position} pos - board position
 * @returns {boolean} true if position is valid, false otherwise
 */
function isValidPosition(pos) {
  const [x, y] = pos;
  return x >= 0 && x < 8 && y >= 0 && y < 8;
}

/**
 * Converts a chess board position to a string key for Map/Set storage.
 * @param {Position} pos - board position
 * @returns {string} String key in format "x,y"
 */
function positionToKey(pos) {
  const [x, y] = pos;
  return `${x},${y}`;
}

/**
 * Checks if two positions are equal.
 * @param {Position} pos1 - board position
 * @param {Position} pos2 - board position
 * @returns {boolean} true if positions are equal, false otherwise
 */
function positionsEqual(pos1, pos2) {
  const [x1, y1] = pos1;
  const [x2, y2] = pos2;
  return x1 === x2 && y1 === y2;
}

// Checkerboard
// Given an array with two numbers, the first being the number of rows and the second being the number of columns, return a matrix (an array of arrays) filled with "X" and "O" characters of the given size.

// The characters should alternate like a checkerboard.
// The top-left cell must always be "X".
// For example, given [3, 3], return:

// [
//   ["X", "O", "X"],
//   ["O", "X", "O"],
//   ["X", "O", "X"]
// ]
// Tests:
// Waiting:1. createBoard([3, 3]) should return [["X", "O", "X"], ["O", "X", "O"], ["X", "O", "X"]].
// Waiting:2. createBoard([6, 1]) should return [["X"], ["O"], ["X"], ["O"], ["X"], ["O"]].
// Waiting:3. createBoard([2, 10]) should return [["X", "O", "X", "O", "X", "O", "X", "O", "X", "O"], ["O", "X", "O", "X", "O", "X", "O", "X", "O", "X"]].
// Waiting:4. createBoard([5, 4]) should return [["X", "O", "X", "O"], ["O", "X", "O", "X"], ["X", "O", "X", "O"], ["O", "X", "O", "X"], ["X", "O", "X", "O"]].

function createBoard(dimensions = []) {
  const result = [];

  for (let i = 0; i < dimensions[0]; i += 1) {
    const row = [];

    for (let j = 0; j < dimensions[1]; j += 1) {
      row.push((i + j) % 2 ? "O" : "X");
    }

    result.push(row);
  }

  return result;
}

console.log(createBoard([3, 3])); // [["X", "O", "X"], ["O", "X", "O"], ["X", "O", "X"]]
console.log(createBoard([6, 1])); // [["X"], ["O"], ["X"], ["O"], ["X"], ["O"]]
console.log(createBoard([2, 10])); // [["X", "O", "X", "O", "X", "O", "X", "O", "X", "O"], ["O", "X", "O", "X", "O", "X", "O", "X", "O", "X"]]
console.log(createBoard([5, 4])); // [["X", "O", "X", "O"], ["O", "X", "O", "X"], ["X", "O", "X", "O"], ["O", "X", "O", "X"], ["X", "O", "X", "O"]]

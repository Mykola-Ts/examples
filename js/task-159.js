// Capitalize It
// Given a string title, return a new string formatted in title case using the following rules:

// Capitalize the first letter of each word.
// Make all other letters in each word lowercase.
// Words are always separated by a single space.
// Tests:
// Waiting:1. titleCase("hello world") should return "Hello World".
// Waiting:2. titleCase("the quick brown fox") should return "The Quick Brown Fox".
// Waiting:3. titleCase("JAVASCRIPT AND PYTHON") should return "Javascript And Python".
// Waiting:4. titleCase("AvOcAdO tOAst fOr brEAkfAst") should return "Avocado Toast For Breakfast".

function titleCase(title = "") {
  return title
    .toLowerCase()
    .split(" ")
    .map((i) => i.charAt(0).toUpperCase() + i.slice(1))
    .join(" ");
}

console.log(titleCase("hello world")); // "Hello World"
console.log(titleCase("the quick brown fox")); // "The Quick Brown Fox"
console.log(titleCase("JAVASCRIPT AND PYTHON")); // "Javascript And Python"
console.log(titleCase("AvOcAdO tOAst fOr brEAkfAst")); // "Avocado Toast For Breakfast"

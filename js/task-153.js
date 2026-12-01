// Message Validator
// Given a message string and a validation string, determine if the message is valid.

// A message is valid if each word in the message starts with the corresponding letter in the validation string, in order.
// Letters are case-insensitive.
// Words in the message are separated by single spaces.
// Tests:
// Waiting:1. isValidMessage("hello world", "hw") should return true.
// Waiting:2. isValidMessage("ALL CAPITAL LETTERS", "acl") should return true.
// Waiting:3. isValidMessage("Coding challenge are boring.", "cca") should return false.
// Waiting:4. isValidMessage("The quick brown fox jumps over the lazy dog.", "TQBFJOTLD") should return true.
// Waiting:5. isValidMessage("The quick brown fox jumps over the lazy dog.", "TQBFJOTLDT") should return false.

function isValidMessage(message = "", validator = "") {
  return (
    message
      .split(" ")
      .map((word) => word.charAt(0))
      .join("")
      .toLowerCase() === validator.toLowerCase()
  );
}

console.log(isValidMessage("hello world", "hw")); // true
console.log(isValidMessage("ALL CAPITAL LETTERS", "acl")); // true
console.log(isValidMessage("Coding challenge are boring.", "cca")); // false
console.log(
  isValidMessage("The quick brown fox jumps over the lazy dog.", "TQBFJOTLD"),
); // true
console.log(
  isValidMessage("The quick brown fox jumps over the lazy dog.", "TQBFJOTLDT"),
); // false

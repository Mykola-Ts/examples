// Miles to Kilometers
// Given a distance in miles as a number, return the equivalent distance in kilometers.

// The input will always be a non-negative number.
// 1 mile equals 1.60934 kilometers.
// Round the result to two decimal places.
// Remove unnecessary trailing zeros from the rounded result.
// Tests:
// Waiting:1. convertToKm(1) should return 1.61.
// Waiting:2. convertToKm(21) should return 33.8.
// Waiting:3. convertToKm(3.5) should return 5.63.
// Waiting:4. convertToKm(0) should return 0.
// Waiting:5. convertToKm(0.621371) should return 1.

function convertToKm(miles) {
  const MILE_EQUALS_KM = 1.60934;

  return (miles * MILE_EQUALS_KM).toFixed(2);
}

console.log(convertToKm(1)); // 1.61
console.log(convertToKm(21)); // 33.8
console.log(convertToKm(3.5)); // 5.63
console.log(convertToKm(0)); // 0
console.log(convertToKm(0.621371)); // 1

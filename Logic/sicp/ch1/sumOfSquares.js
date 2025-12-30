/*
 * File: sumOfSquares.js
 * ---------------------
 * This program declare a function sumOfSquares that, given
 * any two numbers as arguments, produces the sum of their squares:
 */

function sumOfSquares(x, y) {
    return square(x) + square(y);
}
console.log(sumOfSquares(3, 4))

/* Use sumOfSquares as a building block in constructing further functions */
  
function f(a) {
    return sumOfSquares(a + 1, a * 2);
}

console.log(f(5))


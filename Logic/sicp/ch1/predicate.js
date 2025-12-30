/*
 * File:predicate.js
 * ------------
 * This function demonstrates the conditional expression and predicates
 * by computing the absolute value of a number.
 */

function abs(x) {
    return x >= 0 ? x : -x; /* If x is greater than or equal to zero, return x, otherwise return -x */
}

function abs(x) {
    return x > 0
           ? x
           : x === 0
           ? 0
           : -x;
}
console.log((abs(-4)))
console.log((abs(-8)))
console.log((abs(3)))
console.log((abs(6)))
console.log((abs(0)))
console.log((abs(-2)))
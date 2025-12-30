/*
 * File:recursiveFactorial.js
 * --------------------------
 * This program demonstrates a linear recursive process for computing factorial of a number n. The mathematical 
 * definition of a factorial is n! = n · [(n – 1) · (n – 2) · · · 3 · 2 · 1] = n · (n – 1)!.
 */

function factorial(n) {
    return n === 1
           ? 1
           : n * factorial(n -1);
}
console.log(factorial(6))

/*
 * File:iterativeFactorial.js
 * --------------------------
 * This program demonstrates a linear iterative process for computing factorial of a number n. The mathematical 
 * definition of a factorial is n! = n · [(n – 1) · (n – 2) · · · 3 · 2 · 1] = n · (n – 1)!.
 */

function factorial(n) {
    return fact_iter(1, 1, n);
}
function fact_iter(product, counter, max_count) {
    return counter > max_count
           ? product
           : fact_iter(counter * product, counter + 1, max_count) 
}
console.log(factorial(4))
console.log(factorial(5))
console.log(factorial(6))
console.log(factorial(7))
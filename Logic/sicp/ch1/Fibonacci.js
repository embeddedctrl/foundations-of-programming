/*
 * File:Fibonacci.js
 * -----------------
 * The program iilustrate the  computing the sequence of Fibonacci numbers, in
 * which each number is the sum of the preceding two: 0, 1, 1, 2, 3, 5, 8, 13, 21, . . .
 * 
 * The Fibonacci numbers can be defined by the rule:
 * 
 *          {0                         if n = 0
 * Fib(n) = {1                         if n = 1
 *          {Fib(n - 1) + Fib(n -2)    otherwise 
 * 
 * We can immediately translate this definition into a recursive function
 * for computing Fibonacci numbers:
 */

function fib(n) {
    return n === 0
           ? 0
           : n === 1
           ? 1
           : fib(n - 1)  + fib(n - 2); 
}
console.log((fib(5)))
console.log((fib(4)))
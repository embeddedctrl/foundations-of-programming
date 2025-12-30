/*
 * File:squareNumber.js
 * --------------------
 * The following two functions squaring a number should be indistinguishable. 
 * Each takes a numerical argument and produces the square of that number as the value.
 * 
 */

function square(x) {
    return x * x;
}
console.log(square(9))

function square(x) {
    return math_exp(double(math_log(x)));
}
console.log(square(3))


function double(x) {
    return x + x;
}    
console.log(double(4))

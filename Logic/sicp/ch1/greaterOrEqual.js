/*
 * File: greaterOrEqual.js
 * -----------------------
 * This program declare a predicate to test whether one number
 * is greater than or equal to another.
 */

function greaterOrEqual(x, y) {
    return x > y || x === y ;
}
console.log(greaterOrEqual(3, 3))

/*
 * The function greater_or_equal, when applied to two numbers, behaves 
 * the same as the operator >=.  * Unary operators 
 * have higher precedence than binary operators, which 
 * makes the parentheses in this example necessary.
 */ 

function greater_or_equal(x, y) {
    return ! (x < y);
}    
console.log(greaterOrEqual(3, 7))
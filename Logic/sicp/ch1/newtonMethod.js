/*
 * File:newtonMethod.js
 * --------------------
 * This program illustrates how to compute the square root of a number x, we can perform a simple
 * manipulation to get a better guess (one closer to the actual square root) by averaging y with x/y.
 * This square-root algorithm is actually a special case of Newton's method, which is
 * a general technique for finding roots of equations. The square-root algorithm 
 * itself was developed by Heron of Alexandria in the first century CE.
 */

function sqrt(x) {
    return the y with y >= 0 && square(y) === x;
}

function sqrt_iter(guess, x) {
    return is_good_enough(guess, x)
           ? guess
           : sqrt_iter(improve(guess, x), x);
}     

/*
 * A guess is improved by averaging it with the quotient
 * of the radicand and the old guess:
 */

function improve(guess, x) {
    return average(guess, x / guess);
}

function average(x, y) {
    return (x + y) / 2;
}

/*
 * File:isGoodEnough.js
 * --------------------
 * A guess is improved by averaging it with the quotient
 * of the radicand and the old guess:
 */

function is_good_enough(guess, x) {
    return abs(square(guess) - x) < 0.001;
}

/*
 * Function: sqrt()
 * ----------------
 * The sqrt program also illustrates that the simple functional language 
 * we have introduced so far is sufficient for writing any purely numerical
 * program that one could write.
 * 
 * The function sqrt_iter, on the other hand, demonstrates how iteration 
 * can be accomplished using no special construct other than the ordinary 
 * ability to call a function.
 * 
 */

function sqrt(x) {
    return sqrt_iter(1, x);
}
console.log(sqrt(9))
console.log(sqrt(100 + 37))
console.log(sqrt(sqrt(2)+ sqrt(3)))
console.log(sqrt(sqrt(1000)))




/*
    Create a function that checks if a number (n) is divisible by 2
    numbers (x) AND (y). All inputs are positive, non-zero numbers.

    Examples:
    1) n=3, x=1, y=3 => true
    2) n=12, x=2, y=6 => true
    3) n=100, x=5, y=3 => false
    4) n=12, x=7, y=5 => false
*/


function isDivisible(n, x, y){
    const result1 = n / x;
    const result2 = n / y;

    if (result1%1===0 && result2%1===0){
        return true;
    } else{
        return false;
    }
}
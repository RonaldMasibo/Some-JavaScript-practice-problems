
/*
    You are given a number and have to make it negative.
    But maybe the number is already negative??

    Examples:
    makeNegative(1); // -1
    makeNegative(-5); // -5
    makeNegative(0); // 0
    makeNegative(0.12); // -0.12
*/


function makeNegative(num){
    if (num < 0){
        return num;
    } else {
        return -num;
    }
}


/*
    Given an array of integers your solution should find the smallest integer.

    E.g
        1) [34, 15, 88, 2] => 2
        2) [34, -345, -1, 100] => -345

    For the purpose of this exercise, you can assume the supplied array will not be empty
*/


function findSmallestInteger(arr){
    let smallestNumber; // Initialising the smallest Number

    for (let i=0; i<arr.length; i++){
        // Going through the entire array

        const arrNumber = arr[i]; // Storing a random number in the array

        if (i===0){
            smallestNumber = arrNumber; // Choosing the first integer in the array
        }

        if (arrNumber < smallestNumber){
            smallestNumber = arrNumber; // Comparing with other values in the array
        }
    }

    return smallestNumber;
}
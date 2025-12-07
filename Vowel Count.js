
/*
    Return the number (count) of vowels in the given string.

    We will consider 'a,e,i,o,u' as the vowels.

    The input string will only consist of lowercase letters and/or spaces
*/

function getCount(str){
    let count = 0; // The initial count
    const vowels = ['a','e','i','o','u']; //Assigning vowels to variable array
    const lowerStr = str.toLowerCase(); // Making sure the whole string is in lower case

    for (let i = 0; i < vowels.length; i++){
        // Going through entire array of vowels

        for (let j = 0; j < lowerStr.length; j++){
            // Going through entire string

            if (vowels[i]===lowerStr[j]){
                count++;
                // Counting the number of times a vowel is found
            }
        }
    }

    return count;
}
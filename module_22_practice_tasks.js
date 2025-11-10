// task 1 : Write a function to convert temperature from Celsius to Fahrenheit.

// function temperature(celsius){
//     const celsiusToFahrenheit = celsius * 9/5;
//     const fahrenheit = celsiusToFahrenheit + 32;
//     return fahrenheit;
// }

// const result = temperature(10);
// console.log(result);


// task 2 : You are given an array of numbers. Count how many times the a number is repeated in the array.

// function numbers(number, target){
//     let count = 0;
//     for(let num of number){
//         if(num === target){
//             count ++;
//         }
//     }
//     return count;
// }

// const array = [5, 10, 80, 5, 40, 6, 6];
// const targetNumber = 5;
// const result = numbers(array, targetNumber);
// console.log(result);


// task 3 : Write a function to count the number of vowels in a string.

// function countVowels (sentence, vowel){
//     let count = 0;
//     for (const letter of sentence.toLowerCase()){
//         if (letter === vowel[0] || letter === vowel[1] || letter === vowel[2] || letter === vowel[3] || letter === vowel[4]){
//             count ++;
//         }
//     }
//     return count;
// }

// const self = 'I am a student. You are a Artificial';
// const vowels = ['a', 'e', 'i', 'o', 'u'];
// const result = countVowels(self, vowels);
// console.log(result);


// task 4 : Write a function to find the longest word in a given string.

// function longestWord(finedLongestWord){
//     const words = finedLongestWord.split(' ');
//     let longest = ''; 
//     for(const word of words){
//         if(word.length > longest.length){
//             longest = word;
//         }
//     }
//     return longest;
// }

// const sentence = 'I am learning Programming to become a programmer';
// const result = longestWord(sentence);
// console.log(result);


// task 5 : Generate a random number between 10 to 20.
// task: Generate a random number between 10 to 20

const randomNumber = Math.floor(Math.random() * (20 - 10 + 1)) + 10;
console.log(randomNumber);





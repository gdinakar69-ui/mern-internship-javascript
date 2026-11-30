// Task 1: Reverse a String and Check Palindrome

const word = "madam";

const reversed = word.split("").reverse().join("");

console.log("Original String:", word);
console.log("Reversed String:", reversed);

if (word === reversed) {
    console.log("It is a palindrome");
} else {
    console.log("It is not a palindrome");
}

// Task 2: Count Vowels in a Sentence

const sentence = "JavaScript is interesting";
let count = 0;

for (let char of sentence.toLowerCase()) {
    if ("aeiou".includes(char)) {
        count++;
    }
}

console.log("Sentence:", sentence);
console.log("Number of vowels:", count);

// Task 3: Calculate Age from Date of Birth

const dateOfBirth = new Date("2007-05-15");
const today = new Date();

let age = today.getFullYear() - dateOfBirth.getFullYear();

const monthDifference = today.getMonth() - dateOfBirth.getMonth();

if (
    monthDifference < 0 ||
    (monthDifference === 0 && today.getDate() < dateOfBirth.getDate())
) {
    age--;
}

console.log("Date of Birth:", dateOfBirth.toDateString());
console.log("Age:", age);
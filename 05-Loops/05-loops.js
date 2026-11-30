// Task 1: Multiplication Table of 7

for (let i = 1; i <= 10; i++) {
    console.log("7 x", i, "=", 7 * i);
}

// Task 2: Sum of Numbers from 1 to 100

let sum = 0;

for (let i = 1; i <= 100; i++) {
    sum = sum + i;
}

console.log("Sum of numbers from 1 to 100:", sum);

// Task 3: Centred Pyramid Pattern

for (let row = 1; row <= 5; row++) {
    let pattern = "";

    for (let space = 1; space <= 5 - row; space++) {
        pattern += " ";
    }

    for (let star = 1; star <= (2 * row - 1); star++) {
        pattern += "*";
    }

    console.log(pattern);
}
// Task 1: Largest of Three Numbers

let a = 25;
let b = 40;
let c = 15;

if (a > b && a > c) {
    console.log("Largest number is:", a);
} else if (b > a && b > c) {
    console.log("Largest number is:", b);
} else {
    console.log("Largest number is:", c);
}

// Task 2: Check Leap Year

let year = 2024;

if (year % 400 === 0) {
    console.log(year, "is a Leap Year");
} else if (year % 100 === 0) {
    console.log(year, "is not a Leap Year");
} else if (year % 4 === 0) {
    console.log(year, "is a Leap Year");
} else {
    console.log(year, "is not a Leap Year");
}

// Task 3: Simple Calculator

let num1 = 20;
let num2 = 10;
let operator = "+";

switch (operator) {
    case "+":
        console.log("Result:", num1 + num2);
        break;

    case "-":
        console.log("Result:", num1 - num2);
        break;

    case "*":
        console.log("Result:", num1 * num2);
        break;

    case "/":
        console.log("Result:", num1 / num2);
        break;

    default:
        console.log("Invalid operator");
}
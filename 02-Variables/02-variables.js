// Task 1: Variables and Data Types

const name = "Dinakar";
const age = 19;
const isStudent = true;

console.log("Name:", name, "| Type:", typeof name);
console.log("Age:", age, "| Type:", typeof age);
console.log("Student Status:", isStudent, "| Type:", typeof isStudent);
// Task 2: Swap Two Variables

let a = 10;
let b = 20;

console.log("Before swapping:");
console.log("a =", a);
console.log("b =", b);

// Swapping
let temp = a;
a = b;
b = temp;

console.log("After swapping:");
console.log("a =", a);
console.log("b =", b);
// Task 3: String to Number Conversion

const value = "99.5";

const convertedValue = Number(value);

console.log("Original Value:", value);
console.log("Converted Value:", convertedValue);
console.log("Final Result:", convertedValue + 0.5);
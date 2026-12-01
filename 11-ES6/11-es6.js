// Task 1: Merge Arrays and Remove Duplicates

const array1 = [10, 20, 30, 40];
const array2 = [30, 40, 50, 60];

const mergedArray = [...array1, ...array2];
const uniqueArray = [...new Set(mergedArray)];

console.log("Merged Array:", mergedArray);
console.log("Array Without Duplicates:", uniqueArray);

// Task 2: Student Details Using Map

const students = new Map();

students.set(101, "Arun");
students.set(102, "Divya");
students.set(103, "Kumar");
students.set(104, "Priya");

console.log("Student Details:");

for (const [rollNumber, name] of students) {
    console.log(rollNumber, ":", name);
}